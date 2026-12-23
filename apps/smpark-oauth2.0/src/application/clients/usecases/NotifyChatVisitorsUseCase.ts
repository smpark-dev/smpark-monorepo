import { inject, injectable } from 'inversify';

import { TYPES } from '@constants/di';
import Clients from '@domain/clients/entities/Clients';
import BaseId from '@domain/shared/value-objects/BaseId';

import type { IClientsRepository } from '@domain/clients/repository/IClientsRepository';
import type {
  ChatReply,
  IChatAlertService,
} from '@domain/shared/interfaces/services/IChatAlertService';
import type { IMailService } from '@domain/shared/interfaces/services/IMailService';
import type { IUserRepository } from '@domain/user/interfaces/repository/IUserRepository';

/**
 * 로그인한 방문자가 답을 아직 보지 않았으면 메일로 알린다. index.ts가 1분마다 부른다.
 * 관리자의 알림과 같이 메일이 나간 뒤에 "알렸다"고 적는다.
 */
@injectable()
class NotifyChatVisitorsUseCase {
  constructor(
    @inject(TYPES.IChatAlertService) private chatAlertService: IChatAlertService,
    @inject(TYPES.IClientsRepository) private clientsRepository: IClientsRepository,
    @inject(TYPES.IUserRepository) private userRepository: IUserRepository,
    @inject(TYPES.IMailService) private mailService: IMailService,
  ) {}

  async execute(): Promise<void> {
    if (!this.chatAlertService.isEnabled()) return;
    const replies = await this.chatAlertService.findUnreadReplies();
    // 한 사람에게 실패해도 다른 사람에게는 보낸다
    const results = await Promise.allSettled(replies.map((reply) => this.notify(reply)));
    const failed = results.filter((result) => result.status === 'rejected');
    if (failed.length > 0) {
      throw new AggregateError(
        failed.map(({ reason }) => reason),
        '보내지 못한 채팅 답 메일이 있습니다',
      );
    }
  }

  /** 구글·깃허브로 로그인한 사람은 그곳에서 확인한 주소가 함께 온다. 없으면 우리 계정이라, 가입하며 인증한 주소를 찾는다 */
  private async addressOf({ email, account }: ChatReply): Promise<string | undefined> {
    if (email) return email;
    const user = await this.userRepository.findById(new BaseId(account));
    return user?.isEmailVerified ? user.email.getValue() : undefined;
  }

  private async notify(reply: ChatReply): Promise<void> {
    const { id, seq, clientId, page } = reply;
    const email = await this.addressOf(reply);
    const clients = await this.clientsRepository.findByClientId(
      Clients.validateClientsId(clientId),
    );
    const address = clients?.address_uri.getValue() ?? '';
    if (email && clients && URL.canParse(address)) {
      const pageUrl = new URL(address);
      // new URL(page, address)로 합치면 "//다른사이트"가 그 사이트로 가는 링크가 된다
      pageUrl.pathname = page;
      // 채팅창이 이것을 보고 스스로 열린다
      pageUrl.searchParams.set('smpchat', 'open');
      await this.mailService.sendChatReply(email, {
        siteName: clients.application_name.getValue(),
        pageUrl: pageUrl.toString(),
      });
    }
    // 받을 주소가 없거나 등록이 지워진 사이트는 다시 물어도 같으므로 그대로 적는다
    await this.chatAlertService.markReplySent({ id, seq });
  }
}

export default NotifyChatVisitorsUseCase;
