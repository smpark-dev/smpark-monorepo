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

  /**
   * 메일이 나간 뒤에야 이전 링크를 무효로 만든다. 먼저 지우면 새 메일이 실패했을 때 쓸 수 있는 링크가 하나도 없다.
   * 실패하면 아무도 받지 못한 새 토큰만 지우고 오류를 그대로 던진다.
   */
  async send(user: User): Promise<void> {
    const token = crypto.randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + VERIFICATION_TTL_MS);

    const tokenHash = hashVerificationToken(token);

    await this.verificationRepository.save(user.id, tokenHash, expiresAt);

    const verifyUrl = new URL('/verify-email', this.envService.getIssuer());
    verifyUrl.searchParams.set('token', token);

    try {
      await this.mailService.sendEmailVerification(user.email.getValue(), verifyUrl.toString());
    } catch (error) {
      await this.verificationRepository.deleteByTokenHash(tokenHash);
      throw error;
    }
    await this.verificationRepository.deleteOlderThan(user.id, expiresAt);
  }
}

export default EmailVerificationSender;
