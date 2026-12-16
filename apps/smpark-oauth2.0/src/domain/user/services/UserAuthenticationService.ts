import { injectable, inject } from 'inversify';

import { ERROR_MESSAGES } from '@constants/errorMessages';
import { CustomError } from '@domain/shared/errors/CustomError';
import User from '@domain/user/entities/User';
import Password from '@domain/user/value-objects/Password';

import type { IArgon2PasswordService } from '@domain/shared/interfaces/services/IArgon2PasswordService';
import type { IUserRepository } from '@domain/user/interfaces/repository/IUserRepository';
import type {
  IUserAuthenticationService,
  IUserLogin,
} from '@domain/user/interfaces/services/IUserAuthenticationService';

@injectable()
class UserAuthenticationService implements IUserAuthenticationService {
  constructor(
    @inject('IArgon2PasswordService') private argon2PasswordService: IArgon2PasswordService,
    @inject('IUserRepository') private userRepository: IUserRepository,
  ) {}

  // 없는 아이디일 때 비교에 쓸 가짜 해시. 처음 필요할 때 한 번만 만든다.
  private dummyHash?: Promise<string>;

  async authenticateUser(userLogin: IUserLogin): Promise<User> {
    const { id: userId, password } = User.credentialsUser(userLogin.id, userLogin.password);
    const user = await this.userRepository.findById(userId);

    if (!user) {
      // 없는 아이디여도 비밀번호 비교(일부러 느린 계산)를 한 번 해서 응답 시간을 맞추고,
      // 틀린 비밀번호와 같은 메시지로 실패한다(가입 여부가 드러나지 않게)
      await this.argon2PasswordService.comparePassword(
        password.getValue(),
        await this.getDummyHash(),
      );
      throw new CustomError(401, ERROR_MESSAGES.VALIDATION.MISMATCH.CREDENTIALS);
    }

    await this.comparePassword(password, user);

    // 비밀번호가 맞은 경우에만 인증 여부를 알려 준다(틀린 비밀번호로는 계정 상태를 알 수 없게)
    if (!user.isEmailVerified) {
      throw new CustomError(403, ERROR_MESSAGES.EMAIL_VERIFICATION.REQUIRED);
    }

    return user;
  }

  private getDummyHash(): Promise<string> {
    if (!this.dummyHash) {
      this.dummyHash = this.argon2PasswordService.hashedPassword('dummy-password-for-timing');
    }
    return this.dummyHash;
  }

  private async comparePassword(password: Password, user: User): Promise<void> {
    const validatedPW = password.getValue();
    const hashedPW = user.password.getValue();

    const isCompare = await this.argon2PasswordService.comparePassword(validatedPW, hashedPW);

    if (!isCompare) {
      throw new CustomError(401, ERROR_MESSAGES.VALIDATION.MISMATCH.CREDENTIALS);
    }
  }
}

export default UserAuthenticationService;
