import { inject, injectable } from 'inversify';

import { hashVerificationToken } from '@application/user/services/EmailVerificationSender';
import { TYPES } from '@constants/di';
import { ERROR_MESSAGES } from '@constants/errorMessages';
import { DomainError } from '@domain/shared/errors/DomainError';

import type { IEmailVerificationRepository } from '@domain/user/interfaces/repository/IEmailVerificationRepository';
import type { IUserRepository } from '@domain/user/interfaces/repository/IUserRepository';

/**
 * 이메일 인증 완료 (메일 속 링크를 눌렀을 때)
 * 토큰은 꺼내면서 지워지므로(원자적) 한 번만 쓸 수 있다.
 */
@injectable()
class VerifyEmailUseCase {
  constructor(
    @inject(TYPES.IEmailVerificationRepository)
    private verificationRepository: IEmailVerificationRepository,
    @inject(TYPES.IUserRepository) private userRepository: IUserRepository,
  ) {}

  async execute(token?: string): Promise<void> {
    if (!token) {
      throw new DomainError('INVALID', ERROR_MESSAGES.EMAIL_VERIFICATION.INVALID_LINK);
    }

    const userId = await this.verificationRepository.consume(hashVerificationToken(token));
    if (!userId || !(await this.userRepository.markEmailVerified(userId))) {
      throw new DomainError('INVALID', ERROR_MESSAGES.EMAIL_VERIFICATION.INVALID_LINK);
    }
  }
}

export default VerifyEmailUseCase;
