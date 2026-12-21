import { inject, injectable } from 'inversify';

import EmailVerificationSender from '@application/user/services/EmailVerificationSender';
import { TYPES } from '@constants/di';
import Email from '@domain/user/value-objects/Email';

import type { IEmailVerificationRepository } from '@domain/user/interfaces/repository/IEmailVerificationRepository';
import type { IUserRepository } from '@domain/user/interfaces/repository/IUserRepository';

/**
 * 인증 메일 다시 보내기
 * 없는 이메일이거나 이미 인증했으면 조용히 끝낸다(응답으로 가입 여부가 드러나지 않게).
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
    await this.verificationSender.send(user);
  }
}

export default ResendVerificationEmailUseCase;
