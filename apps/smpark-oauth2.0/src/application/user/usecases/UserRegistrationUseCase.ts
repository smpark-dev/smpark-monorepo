import { injectable, inject } from 'inversify';

import type {
  IUserRegisterRequest,
  IUserRegistrationUseCase,
} from '@application/user/interfaces/usecases/IUserRegistrationUseCase';
import type { IEmailVerificationService } from '@domain/user/interfaces/services/IEmailVerificationService';
import type { IUserRegistrationService } from '@domain/user/interfaces/services/IUserRegistrationService';

@injectable()
class RegistrationUseCase implements IUserRegistrationUseCase {
  constructor(
    @inject('IUserRegistrationService')
    private userRegistrationService: IUserRegistrationService,
    @inject('IEmailVerificationService')
    private emailVerificationService: IEmailVerificationService,
  ) {}

  async execute(userRegisterRequest: IUserRegisterRequest): Promise<void> {
    const user = await this.userRegistrationService.registerUser(userRegisterRequest);

    // 메일 발송이 실패해도 가입은 유지된다(사용자는 인증 메일을 다시 받을 수 있다)
    await this.emailVerificationService.sendVerification(user);
  }
}

export default RegistrationUseCase;
