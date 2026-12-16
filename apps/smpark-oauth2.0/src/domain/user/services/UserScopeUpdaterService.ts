import { inject, injectable } from 'inversify';

import { ERROR_MESSAGES } from '@constants/errorMessages';
import { CustomError } from '@domain/shared/errors/CustomError';
import BaseId from '@domain/shared/value-objects/BaseId';
import BaseScope from '@domain/shared/value-objects/BaseScope';
import User from '@domain/user/entities/User';

import type { IUserRepository } from '@domain/user/interfaces/repository/IUserRepository';
import type {
  IAgreedScopeUpdate,
  IUserScopeUpdaterService,
} from '@domain/user/interfaces/services/IUserScopeUpdaterService';

@injectable()
class UserScopeUpdaterService implements IUserScopeUpdaterService {
  constructor(@inject('IUserRepository') private userRepository: IUserRepository) {}

  async updateAgreedScope(agreedScopeRequest: IAgreedScopeUpdate): Promise<void> {
    const { id, agreedScope, isUpdated } = agreedScopeRequest;
    const validatedUserId = User.validateUserId(id);
    const validatedAgreedScope = User.createScope(agreedScope);

    if (isUpdated) {
      // await가 없으면 아래에서 던진 에러를 아무도 잡지 못해(unhandledRejection) 프로세스가 종료된다
      await this.updateAgreeScope(validatedUserId, validatedAgreedScope);
    }
  }

  private async updateAgreeScope(userId: BaseId, AgreedScope: BaseScope) {
    const isUpdatedResult = await this.userRepository.updateAgreedScope(userId, AgreedScope);

    if (!isUpdatedResult) {
      throw new CustomError(500, ERROR_MESSAGES.SERVER.ISSUE);
    }
  }
}

export default UserScopeUpdaterService;
