import { inject, injectable } from 'inversify';

import { ERROR_MESSAGES } from '@constants/errorMessages';
import { CustomError } from '@domain/shared/errors/CustomError';
import { IScope } from '@domain/shared/value-objects/BaseScope';
import User from '@domain/user/entities/User';

import type { IUserRepository } from '@domain/user/interfaces/repository/IUserRepository';

export type SaveAgreedScopeInput = {
  id: string;
  agreedScope: IScope;
  // true면 동의 화면을 거쳐 새로 동의한 것(저장 필요)
  isUpdated: boolean;
};

/**
 * 동의 범위 저장
 * 동의 화면에서 "동의함"을 누른 뒤 호출된다.
 */
@injectable()
class SaveAgreedScopeUseCase {
  constructor(@inject('IUserRepository') private userRepository: IUserRepository) {}

  async execute(input: SaveAgreedScopeInput): Promise<void> {
    const userId = User.validateUserId(input.id);
    const agreedScope = User.createScope(input.agreedScope);

    if (!input.isUpdated) {
      return;
    }

    // 성공 판정은 "사용자를 찾았는가"(matchedCount). 같은 값을 다시 저장해도 성공이다.
    const isSaved = await this.userRepository.updateAgreedScope(userId, agreedScope);
    if (!isSaved) {
      throw new CustomError(500, ERROR_MESSAGES.SERVER.ISSUE);
    }
  }
}

export default SaveAgreedScopeUseCase;
