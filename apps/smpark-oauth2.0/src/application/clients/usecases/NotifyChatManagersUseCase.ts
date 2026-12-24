import { inject, injectable } from 'inversify';

import { TYPES } from '@constants/di';
import Clients from '@domain/clients/entities/Clients';
import BaseId from '@domain/shared/value-objects/BaseId';

import type { IClientsRepository } from '@domain/clients/repository/IClientsRepository';
import type {
  ChatAlert,
  IChatAlertService,
  WaitingRoom,
} from '@domain/shared/interfaces/services/IChatAlertService';
import type { IMailService } from '@domain/shared/interfaces/services/IMailService';
import type { IUserRepository } from '@domain/user/interfaces/repository/IUserRepository';

// 여러 방문자가 잇달아 물어도 한 사이트에 메일은 이 사이에 한 번만 보낸다. 나머지는 다음 메일에 모인다
export const MAIL_INTERVAL_MS = 10 * 60 * 1000;

// 채팅의 관리자 화면(smpark-chat의 visitorName.ts)과 같은 이름으로 부른다
const visitorName = ({ login, number }: WaitingRoom) => {
  if (login?.provider === 'smpark') return login.id;
  if (login) return `${login.provider === 'google' ? '구글' : '깃허브'} 사용자 ${number}`;
  return `방문자 ${number}`;
};

/**
 * 답을 기다리는 대화가 있으면 채팅 관리자에게 메일로 알린다. index.ts가 1분마다 부른다.
 * 메일이 나간 뒤에 "알렸다"고 적는다. 그사이 서버가 꺼지면 같은 메일이 한 번 더 갈 수 있지만,
 * 거꾸로 하면 알림이 사라지고 아무도 모른다.
 */
@injectable()
class NotifyChatManagersUseCase {
  // 서버를 다시 켜면 잊는다. 메일이 조금 일찍 한 번 더 갈 뿐이다
  private lastMailedAt = new Map<string, number>();

  constructor(
    @inject(TYPES.IChatAlertService) private chatAlertService: IChatAlertService,
    @inject(TYPES.IClientsRepository) private clientsRepository: IClientsRepository,
    @inject(TYPES.IUserRepository) private userRepository: IUserRepository,
    @inject(TYPES.IMailService) private mailService: IMailService,
  ) {}

  async execute(now = Date.now()): Promise<void> {
    if (!this.chatAlertService.isEnabled()) return;
    const alerts = await this.chatAlertService.findUnanswered();
    // 한 사이트에서 실패해도 다른 사이트의 알림은 보낸다
    const results = await Promise.allSettled(alerts.map((alert) => this.notify(alert, now)));
    const failed = results.filter((result) => result.status === 'rejected');
    if (failed.length > 0) {
      throw new AggregateError(
        failed.map(({ reason }) => reason),
        '보내지 못한 채팅 알림이 있습니다',
      );
    }
  }

  private async notify({ clientId, managers, rooms }: ChatAlert, now: number): Promise<void> {
    if (now - (this.lastMailedAt.get(clientId) ?? -Infinity) < MAIL_INTERVAL_MS) return;

    const clients = await this.clientsRepository.findByClientId(
      Clients.validateClientsId(clientId),
    );
    const ids = new Set([...(clients?.manager_list?.getValue() ?? []), ...managers]);
    const users = await Promise.all(
      [...ids].map((id) => this.userRepository.findById(new BaseId(id))),
    );
    // 인증하지 않은 주소는 남의 것일 수 있다
    const emails = users.flatMap((user) => (user?.isEmailVerified ? [user.email.getValue()] : []));
    const address = clients?.address_uri.getValue() ?? '';

    if (clients && emails.length > 0 && URL.canParse(address)) {
      const chatUrl = new URL(address);
      // 로그인하지 않았으면 채팅이 smpark 로그인으로 보낸다
      chatUrl.searchParams.set('smpchat', 'login');
      const alert = {
        siteName: clients.application_name.getValue(),
        chatUrl: chatUrl.toString(),
        visitors: rooms.map(visitorName),
      };
      const sent = await Promise.allSettled(
        emails.map((email) => this.mailService.sendChatAlert(email, alert)),
      );
      // 한 사람이라도 받았으면 알린 것이다. 모두 실패하면 적지 않고 다음에 다시 보낸다
      const failure = sent.find((result) => result.status === 'rejected');
      if (failure && sent.every(({ status }) => status === 'rejected')) throw failure.reason;
      this.lastMailedAt.set(clientId, now);
    }
    // 받을 사람이 없으면 다시 물어도 같으므로 그대로 적는다
    await this.chatAlertService.markSent(rooms);
  }
}

export default NotifyChatManagersUseCase;
