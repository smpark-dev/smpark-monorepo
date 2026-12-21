import crypto from 'crypto';

import { inject, injectable } from 'inversify';

import { TYPES } from '@constants/di';
import User from '@domain/user/entities/User';

import type { IEnvService } from '@domain/shared/interfaces/services/IEnvService';
import type { IMailService } from '@domain/shared/interfaces/services/IMailService';
import type { IEmailVerificationRepository } from '@domain/user/interfaces/repository/IEmailVerificationRepository';

// 인증 링크 유효 시간: 24시간
const VERIFICATION_TTL_MS = 24 * 60 * 60 * 1000;

// 토큰은 32바이트 무작위 값이라 추측이 불가능하므로, 저장용 해시는 빠른 SHA-256으로 충분하다
export const hashVerificationToken = (token: string): string =>
  crypto.createHash('sha256').update(token).digest('hex');

/**
 * 인증 메일 보내기. 가입(RegisterUserUseCase)과 재발송(ResendVerificationEmailUseCase)이 함께 쓴다.
 * 유스케이스끼리 서로 부르지 않도록, 공통 단계만 이 클래스로 뺐다.
 */
@injectable()
class EmailVerificationSender {
  constructor(
    @inject(TYPES.IEmailVerificationRepository)
    private verificationRepository: IEmailVerificationRepository,
    @inject(TYPES.IMailService) private mailService: IMailService,
    @inject(TYPES.IEnvService) private envService: IEnvService,
  ) {}

  async send(user: User): Promise<void> {
    const token = crypto.randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + VERIFICATION_TTL_MS);

    await this.verificationRepository.save(user.id, hashVerificationToken(token), expiresAt);

    const verifyUrl = new URL('/verify-email', this.envService.getIssuer());
    verifyUrl.searchParams.set('token', token);

    await this.mailService.sendEmailVerification(user.email.getValue(), verifyUrl.toString());
  }
}

export default EmailVerificationSender;
