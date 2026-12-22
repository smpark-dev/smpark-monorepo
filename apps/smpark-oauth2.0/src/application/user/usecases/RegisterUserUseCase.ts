import { inject, injectable } from 'inversify';

import EmailVerificationSender from '@application/user/services/EmailVerificationSender';
import { TYPES } from '@constants/di';
import { ERROR_MESSAGES } from '@constants/errorMessages';
import { DomainError } from '@domain/shared/errors/DomainError';
import { MailSendError } from '@domain/shared/errors/MailSendError';
import User from '@domain/user/entities/User';
import PasswordPolicy from '@domain/user/value-objects/PasswordPolicy';

import type { IArgon2PasswordService } from '@domain/shared/interfaces/services/IArgon2PasswordService';
import type { IUserRepository } from '@domain/user/interfaces/repository/IUserRepository';

export type RegisterUserInput = {
  id?: string;
  password?: string;
  name?: string;
  email?: string;
};

export type RegisterUserResult = {
  // 인증 메일이 나갔는지. false여도 가입은 끝난 것이다
  verificationEmailSent: boolean;
};

/**
 * 회원가입
 * 1. 입력으로 사용자 엔티티를 만든다(형식 규칙은 엔티티/값 객체가 검사, 비밀번호 규칙은 PasswordPolicy)
 * 2. 아이디·이메일 중복 확인 (동시 요청의 최종 보장은 DB unique 인덱스)
 * 3. 비밀번호 해시 → 저장
 * 4. 인증 메일 발송
 */
@injectable()
class RegisterUserUseCase {
  constructor(
    @inject(TYPES.IUserRepository) private userRepository: IUserRepository,
    @inject(TYPES.IArgon2PasswordService) private passwordService: IArgon2PasswordService,
    @inject(EmailVerificationSender) private verificationSender: EmailVerificationSender,
  ) {}

  async execute(input: RegisterUserInput): Promise<RegisterUserResult> {
    // 새로 가입한 사용자는 이메일 인증 전 상태로 시작한다
    const user = User.create({ ...input, emailVerified: false });
    PasswordPolicy.check(input.password, user.id.getValue());

    if (await this.userRepository.findById(user.id)) {
      throw new DomainError('CONFLICT', ERROR_MESSAGES.VALIDATION.DUPLICATE.ID);
    }
    // 이메일은 Email 값 객체에서 소문자로 통일된 값으로 찾는다
    if (await this.userRepository.findByEmail(user.email)) {
      throw new DomainError('CONFLICT', ERROR_MESSAGES.VALIDATION.DUPLICATE.EMAIL);
    }

    user.changePassword(await this.passwordService.hashedPassword(user.password.getValue()));

    const isSaved = await this.userRepository.save(user);
    if (!isSaved) {
      throw new Error(ERROR_MESSAGES.SERVER.ISSUE);
    }

    // 계정은 이미 저장됐으므로, 메일만 실패했으면 오류로 끝내지 않고 결과로 알린다.
    // 다른 오류는 그대로 던진다(원인은 메일 서비스와 에러 미들웨어가 로그에 남긴다)
    try {
      await this.verificationSender.send(user);
      return { verificationEmailSent: true };
    } catch (error) {
      if (error instanceof MailSendError) {
        return { verificationEmailSent: false };
      }
      throw error;
    }
  }
}

export default RegisterUserUseCase;
