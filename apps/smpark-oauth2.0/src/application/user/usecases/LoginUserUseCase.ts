import { inject, injectable } from 'inversify';

import { ERROR_MESSAGES } from '@constants/errorMessages';
import { CustomError } from '@domain/shared/errors/CustomError';
import User from '@domain/user/entities/User';

import type { IArgon2PasswordService } from '@domain/shared/interfaces/services/IArgon2PasswordService';
import type { ITokenAuthIssuanceService } from '@domain/token/interfaces/services/ITokenAuthIssuanceService';
import type { IUserRepository } from '@domain/user/interfaces/repository/IUserRepository';

export type LoginUserInput = { id: string; password: string };
export type LoginUserOutput = { accessToken: string; userId: string };

/**
 * 로그인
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
    @inject('IUserRepository') private userRepository: IUserRepository,
    @inject('IArgon2PasswordService') private passwordService: IArgon2PasswordService,
    @inject('ITokenAuthIssuanceService') private tokenIssuanceService: ITokenAuthIssuanceService,
  ) {}

  async execute(input: LoginUserInput): Promise<LoginUserOutput> {
    const { id, password } = User.credentialsUser(input.id, input.password);
    const user = await this.userRepository.findById(id);

    // 없는 아이디여도 비밀번호 비교(일부러 느린 계산)를 한 번 해서 응답 시간을 맞춘다
    const hashToCompare = user ? user.password.getValue() : await this.getDummyHash();
    const isMatched = await this.passwordService.comparePassword(
      password.getValue(),
      hashToCompare,
    );

    if (!user || !isMatched) {
      throw new CustomError(401, ERROR_MESSAGES.VALIDATION.MISMATCH.CREDENTIALS);
    }

    // 비밀번호가 맞은 경우에만 인증 여부를 알려 준다(틀린 비밀번호로는 계정 상태를 알 수 없게)
    if (!user.isEmailVerified) {
      throw new CustomError(403, ERROR_MESSAGES.EMAIL_VERIFICATION.REQUIRED);
    }

    const tokens = await this.tokenIssuanceService.issueAuthToken(user);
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
