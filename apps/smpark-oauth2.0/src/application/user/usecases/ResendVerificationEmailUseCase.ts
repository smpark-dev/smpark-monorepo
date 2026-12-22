import { inject, injectable } from 'inversify';

import EmailVerificationSender from '@application/user/services/EmailVerificationSender';
import { TYPES } from '@constants/di';
import { MailSendError } from '@domain/shared/errors/MailSendError';
import Email from '@domain/user/value-objects/Email';

import type { IEmailVerificationRepository } from '@domain/user/interfaces/repository/IEmailVerificationRepository';
import type { IUserRepository } from '@domain/user/interfaces/repository/IUserRepository';

/**
 * 인증 메일 다시 보내기
 * 없는 이메일이거나, 이미 인증했거나, 메일 발송이 실패해도 조용히 끝낸다(응답으로 가입 여부가 드러나지 않게).
 * 다시 보내면 이전 링크는 무효가 된다.
 */
@injectable()
class ResendVerificationEmailUseCase {
  constructor(
    @inject(TYPES.IUserRepository) private userRepository: IUserRepository,
    @inject(TYPES.IEmailVerificationRepository)
    private verificationRepository: IEmailVerificationRepository,
    @inject(EmailVerificationSender) private verificationSender: EmailVerificationSender,
  ) {}

  async execute(email?: string): Promise<void> {
    const user = await this.userRepository.findByEmail(Email.validate(email));
    if (!user || user.isEmailVerified) {
      return;
    }

    await this.verificationRepository.deleteByUserId(user.id);
    try {
      await this.verificationSender.send(user);
    } catch (error) {
      // 발송 실패를 알리면 "가입된 이메일일 때만 오류"가 되어 가입 여부가 드러난다.
      // 원인은 메일 서비스가 로그에 남긴다. 다른 오류는 그대로 던진다
      if (!(error instanceof MailSendError)) {
        throw error;
      }
    }
  }
}

export default ResendVerificationEmailUseCase;
