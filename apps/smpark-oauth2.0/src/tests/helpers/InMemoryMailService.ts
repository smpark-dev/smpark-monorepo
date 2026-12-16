import { injectable } from 'inversify';

import type { IMailService } from '@domain/shared/interfaces/services/IMailService';

export type SentMail = { to: string; verifyUrl: string };

/**
 * 테스트용 메일 발송기. 실제로 보내지 않고 "보낸 메일함"에 쌓아 둔다.
 * 테스트는 여기서 인증 링크를 꺼내 실제 사용자처럼 클릭(GET)한다.
 */
@injectable()
class InMemoryMailService implements IMailService {
  readonly sent: SentMail[] = [];

  async sendEmailVerification(to: string, verifyUrl: string): Promise<void> {
    this.sent.push({ to, verifyUrl });
  }

  // 해당 주소로 마지막에 보낸 인증 링크
  lastVerifyUrlTo(email: string): string | undefined {
    return [...this.sent].reverse().find((mail) => mail.to === email.toLowerCase())?.verifyUrl;
  }
}

export default InMemoryMailService;
