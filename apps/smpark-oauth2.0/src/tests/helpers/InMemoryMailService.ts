import { injectable } from 'inversify';

import { MailSendError } from '@domain/shared/errors/MailSendError';

import type {
  ChatAlertMail,
  ChatReplyMail,
  IMailService,
} from '@domain/shared/interfaces/services/IMailService';

export type SentMail = { to: string; verifyUrl: string };

/**
 * 테스트용 메일 발송기. 실제로 보내지 않고 "보낸 메일함"에 쌓아 둔다.
 * 테스트는 여기서 인증 링크를 꺼내 실제 사용자처럼 클릭(GET)한다.
 */
@injectable()
class InMemoryMailService implements IMailService {
  readonly sent: SentMail[] = [];

  readonly chatAlerts: Array<ChatAlertMail & { to: string }> = [];

  readonly chatReplies: Array<ChatReplyMail & { to: string }> = [];

  private shouldFailNext = false;

  private hold?: Promise<void>;

  // 다음 발송 한 번을 실패하게 한다(메일 서버가 멈춘 상황)
  failNextSend(): void {
    this.shouldFailNext = true;
  }

  // 다음 발송 한 번을 붙잡아 둔다(느린 메일 서버). 돌려준 함수를 부르면 보낸다
  holdNextSend(): () => void {
    const { promise, resolve } = Promise.withResolvers<void>();
    this.hold = promise;
    return resolve;
  }

  async sendChatAlert(to: string, alert: ChatAlertMail): Promise<void> {
    this.failIfAsked();
    this.chatAlerts.push({ to, ...alert });
  }

  async sendChatReply(to: string, reply: ChatReplyMail): Promise<void> {
    this.failIfAsked();
    this.chatReplies.push({ to, ...reply });
  }

  async sendEmailVerification(to: string, verifyUrl: string): Promise<void> {
    this.failIfAsked();
    const held = this.hold;
    this.hold = undefined;
    await held;
    this.sent.push({ to, verifyUrl });
  }

  private failIfAsked(): void {
    if (!this.shouldFailNext) return;
    this.shouldFailNext = false;
    throw new MailSendError('SMTP 연결 실패');
  }

  // 해당 주소로 마지막에 보낸 인증 링크
  lastVerifyUrlTo(email: string): string | undefined {
    return [...this.sent].reverse().find((mail) => mail.to === email.toLowerCase())?.verifyUrl;
  }
}

export default InMemoryMailService;
