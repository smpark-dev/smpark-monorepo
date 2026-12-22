import { inject, injectable } from 'inversify';

import LoginTokenIssuer from '@application/token/services/LoginTokenIssuer';
import { TYPES } from '@constants/di';
import { ERROR_MESSAGES } from '@constants/errorMessages';
import { DomainError } from '@domain/shared/errors/DomainError';
import User from '@domain/user/entities/User';

import type { IArgon2PasswordService } from '@domain/shared/interfaces/services/IArgon2PasswordService';
import type {
  ISecurityLogger,
  RequestMeta,
} from '@domain/shared/interfaces/services/ISecurityLogger';
import type { ILoginAttemptRepository } from '@domain/user/interfaces/repository/ILoginAttemptRepository';
import type { IUserRepository } from '@domain/user/interfaces/repository/IUserRepository';

export type LoginUserInput = { id: string; password: string };
export type LoginUserOutput = { accessToken: string; userId: string };

// 같은 아이디로 연속 5번 실패하면 마지막 실패부터 15분 동안 막는다
export const LOGIN_MAX_FAILURES = 5;
export const LOGIN_LOCK_SECONDS = 15 * 60;

/**
 * 로그인
 * 0. 시도를 먼저 세고, 이 아이디로 이미 5번 셌으면 막는다(429). 비밀번호가 맞으면 3번 앞에서 지운다
 *    (비교한 뒤에 세면, 비교하는 동안 동시에 온 요청이 모두 잠금을 지나간다)
 * 1. 아이디로 사용자 찾기 → 비밀번호 비교
 *    (없는 아이디도 같은 메시지, 같은 시간: 계정 열거 방지)
 * 2. 비밀번호가 맞으면 이메일 인증 여부 확인
 * 3. 로그인 토큰 발급
 */
@injectable()
class LoginUserUseCase {
  // 없는 아이디일 때 비교에 쓸 가짜 해시. 처음 필요할 때 한 번만 만든다.
  private dummyHash?: Promise<string>;

  constructor(
    @inject(TYPES.IUserRepository) private userRepository: IUserRepository,
    @inject(TYPES.IArgon2PasswordService) private passwordService: IArgon2PasswordService,
    @inject(LoginTokenIssuer) private loginTokenIssuer: LoginTokenIssuer,
    @inject(TYPES.ILoginAttemptRepository) private loginAttempts: ILoginAttemptRepository,
    @inject(TYPES.ISecurityLogger) private securityLogger: ISecurityLogger,
  ) {}

  async execute(input: LoginUserInput, meta: RequestMeta = {}): Promise<LoginUserOutput> {
    const { id, password } = User.credentialsUser(input.id, input.password);
    const loginId = id.getValue();

    // 없는 아이디도 똑같이 세고 똑같이 막는다(응답만 보고 계정이 있는지 알 수 없게)
    const failures = await this.loginAttempts.reserveAttempt(
      loginId,
      LOGIN_MAX_FAILURES,
      LOGIN_LOCK_SECONDS,
    );
    if (failures === null) {
      throw new DomainError('TOO_MANY_ATTEMPTS', ERROR_MESSAGES.LOGIN.LOCKED);
    }

    const user = await this.userRepository.findById(id);

    // 없는 아이디여도 비밀번호 비교(일부러 느린 계산)를 한 번 해서 응답 시간을 맞춘다
    const hashToCompare = user ? user.password.getValue() : await this.getDummyHash();
    const isMatched = await this.passwordService.comparePassword(
      password.getValue(),
      hashToCompare,
    );

    if (!user || !isMatched) {
      // 아이디가 없는지, 비밀번호가 틀렸는지는 로그에도 나누지 않는다(로그만 봐도 계정 존재를 알 수 없게)
      this.securityLogger.log('login_failed', { loginId, failures, ip: meta.ip });
      if (failures === LOGIN_MAX_FAILURES) {
        this.securityLogger.log('login_locked', {
          loginId,
          lockSeconds: LOGIN_LOCK_SECONDS,
          ip: meta.ip,
        });
      }
      throw new DomainError('UNAUTHENTICATED', ERROR_MESSAGES.VALIDATION.MISMATCH.CREDENTIALS);
    }

    // 비밀번호가 맞았으니 센 횟수를 지운다
    await this.loginAttempts.clear(loginId);

    // 비밀번호가 맞은 경우에만 인증 여부를 알려 준다(틀린 비밀번호로는 계정 상태를 알 수 없게)
    if (!user.isEmailVerified) {
      throw new DomainError('FORBIDDEN', ERROR_MESSAGES.EMAIL_VERIFICATION.REQUIRED);
    }

    const tokens = await this.loginTokenIssuer.issue(user);
    return { accessToken: tokens.accessToken.getValue(), userId: user.id.getValue() };
  }

  private getDummyHash(): Promise<string> {
    if (!this.dummyHash) {
      this.dummyHash = this.passwordService.hashedPassword('dummy-password-for-timing');
    }
    return this.dummyHash;
  }
}

export default LoginUserUseCase;
