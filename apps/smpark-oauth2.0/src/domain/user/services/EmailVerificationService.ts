import crypto from 'crypto';

import { inject, injectable } from 'inversify';

import { ERROR_MESSAGES } from '@constants/errorMessages';
import { CustomError } from '@domain/shared/errors/CustomError';
import User from '@domain/user/entities/User';
import Email from '@domain/user/value-objects/Email';

import type { IEnvService } from '@domain/shared/interfaces/services/IEnvService';
import type { IMailService } from '@domain/shared/interfaces/services/IMailService';
import type { IEmailVerificationRepository } from '@domain/user/interfaces/repository/IEmailVerificationRepository';
import type { IUserRepository } from '@domain/user/interfaces/repository/IUserRepository';
import type { IEmailVerificationService } from '@domain/user/interfaces/services/IEmailVerificationService';

// 인증 링크 유효 시간: 24시간
const VERIFICATION_TTL_MS = 24 * 60 * 60 * 1000;

// 토큰은 32바이트 무작위 값이라 추측이 불가능하므로, 저장용 해시는 빠른 SHA-256으로 충분하다
const hashToken = (token: string): string =>
  crypto.createHash('sha256').update(token).digest('hex');

@injectable()
class EmailVerificationService implements IEmailVerificationService {
  constructor(
    @inject('IEmailVerificationRepository')
    private verificationRepository: IEmailVerificationRepository,
    @inject('IUserRepository') private userRepository: IUserRepository,
    @inject('IMailService') private mailService: IMailService,
    @inject('IEnvService') private envService: IEnvService,
  ) {}

  async sendVerification(user: User): Promise<void> {
    const token = crypto.randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + VERIFICATION_TTL_MS);

    await this.verificationRepository.save(user.id, hashToken(token), expiresAt);

    const verifyUrl = new URL('/verify-email', this.envService.getIssuer());
    verifyUrl.searchParams.set('token', token);

    await this.mailService.sendEmailVerification(user.email.getValue(), verifyUrl.toString());
  }

  async verify(token?: string): Promise<void> {
    if (!token) {
      throw new CustomError(400, ERROR_MESSAGES.EMAIL_VERIFICATION.INVALID_LINK);
    }

    const userId = await this.verificationRepository.consume(hashToken(token));
    if (!userId) {
      throw new CustomError(400, ERROR_MESSAGES.EMAIL_VERIFICATION.INVALID_LINK);
    }

    const isMarked = await this.userRepository.markEmailVerified(userId);
    if (!isMarked) {
      throw new CustomError(400, ERROR_MESSAGES.EMAIL_VERIFICATION.INVALID_LINK);
    }
  }

  async resend(email?: string): Promise<void> {
    const user = await this.userRepository.findByEmail(Email.validate(email));

    // 없는 이메일이거나 이미 인증했으면 조용히 끝낸다(응답으로 가입 여부가 드러나지 않게)
    if (!user || user.isEmailVerified) {
      return;
    }

    await this.verificationRepository.deleteByUserId(user.id);
    await this.sendVerification(user);
  }
}

export default EmailVerificationService;
