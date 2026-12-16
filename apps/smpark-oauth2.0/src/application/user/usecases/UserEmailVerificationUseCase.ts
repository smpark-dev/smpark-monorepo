import { injectable, inject } from 'inversify';

import type { IUserEmailVerificationUseCase } from '@application/user/interfaces/usecases/IUserEmailVerificationUseCase';
import type { IEmailVerificationService } from '@domain/user/interfaces/services/IEmailVerificationService';

@injectable()
class UserEmailVerificationUseCase implements IUserEmailVerificationUseCase {
  constructor(
    @inject('IEmailVerificationService')
    private emailVerificationService: IEmailVerificationService,
  ) {}

  async verify(token?: string): Promise<void> {
    await this.emailVerificationService.verify(token);
  }

  async resend(email?: string): Promise<void> {
    await this.emailVerificationService.resend(email);
  }
}

export default UserEmailVerificationUseCase;
