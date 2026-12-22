import { inject, injectable } from 'inversify';

import BackgroundTasks from '@application/shared/services/BackgroundTasks';
import EmailVerificationSender from '@application/user/services/EmailVerificationSender';
import { TYPES } from '@constants/di';
import Email from '@domain/user/value-objects/Email';

import type { IUserRepository } from '@domain/user/interfaces/repository/IUserRepository';

/**
 * 인증 메일 다시 보내기
 * 없는 이메일이거나, 이미 인증했거나, 메일 발송이 실패해도 조용히 끝낸다(응답으로 가입 여부가 드러나지 않게).
 * 메일은 뒤에서 보낸다. 다 보내고 답하면 "가입된 이메일일 때만 느린 응답"이 되어 시간으로 가입 여부가 드러난다.
 * 새 메일이 나가면 이전 링크는 무효가 된다.
 */
@injectable()
class ResendVerificationEmailUseCase {
  constructor(
    @inject(TYPES.IUserRepository) private userRepository: IUserRepository,
    @inject(EmailVerificationSender) private verificationSender: EmailVerificationSender,
    @inject(BackgroundTasks) private backgroundTasks: BackgroundTasks,
  ) {}

  async execute(email?: string): Promise<void> {
    const user = await this.userRepository.findByEmail(Email.validate(email));
    if (!user || user.isEmailVerified) {
      return;
    }

    this.backgroundTasks.run('인증 메일 재발송', () => this.verificationSender.send(user));
  }
}

export default ResendVerificationEmailUseCase;
