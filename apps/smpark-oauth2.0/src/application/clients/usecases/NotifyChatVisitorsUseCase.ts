import { inject, injectable } from 'inversify';

import { TYPES } from '@constants/di';
import Clients from '@domain/clients/entities/Clients';

import type { IClientsRepository } from '@domain/clients/repository/IClientsRepository';
import type {
  ChatReply,
  IChatAlertService,
} from '@domain/shared/interfaces/services/IChatAlertService';
import type { IMailService } from '@domain/shared/interfaces/services/IMailService';

/**
 * 이메일을 남긴 방문자가 답을 아직 보지 않았으면 메일로 알린다. index.ts가 1분마다 부른다.
 * 관리자의 알림과 같이 메일이 나간 뒤에 "알렸다"고 적는다.
 */
@injectable()
class NotifyChatVisitorsUseCase {
  constructor(
    @inject(TYPES.IChatAlertService) private chatAlertService: IChatAlertService,
    @inject(TYPES.IClientsRepository) private clientsRepository: IClientsRepository,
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

  private async notify({ id, seq, clientId, email, page }: ChatReply): Promise<void> {
    const clients = await this.clientsRepository.findByClientId(
      Clients.validateClientsId(clientId),
    );
    const address = clients?.address_uri.getValue() ?? '';
    if (clients && URL.canParse(address)) {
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
    // 등록이 지워진 사이트는 다시 물어도 같으므로 그대로 적는다
    await this.chatAlertService.markReplySent({ id, seq });
  }
}

export default NotifyChatVisitorsUseCase;
