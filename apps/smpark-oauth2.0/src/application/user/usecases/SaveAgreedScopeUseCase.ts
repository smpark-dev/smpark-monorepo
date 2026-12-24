import { inject, injectable } from 'inversify';

import { TYPES } from '@constants/di';
import { ERROR_MESSAGES } from '@constants/errorMessages';
import Clients from '@domain/clients/entities/Clients';
import { DomainError } from '@domain/shared/errors/DomainError';
import { IScope } from '@domain/shared/value-objects/BaseScope';
import User from '@domain/user/entities/User';

import type { IGrantRepository } from '@domain/grant/interfaces/repository/IGrantRepository';
import type { IUserRepository } from '@domain/user/interfaces/repository/IUserRepository';

export type SaveAgreedScopeInput = {
  id: string;
  // 동의를 받은 앱. 동의는 사용자 × 앱 단위로 저장한다
  clientId: string;
  agreedScope: IScope;
  // true면 동의 화면을 거쳐 새로 동의한 것(저장 필요)
  isUpdated: boolean;
};

/**
 * 동의 범위 저장
 * 동의 화면에서 "동의함"을 누른 뒤 호출된다.
 * 이 앱에 이미 동의한 범위가 있으면 새 범위를 더한다(기존 동의를 줄이지 않는다, IGrantRepository.mergeScope).
 */
@injectable()
class SaveAgreedScopeUseCase {
  constructor(
    @inject(TYPES.IUserRepository) private userRepository: IUserRepository,
    @inject(TYPES.IGrantRepository) private grantRepository: IGrantRepository,
  ) {}

  async execute(input: SaveAgreedScopeInput): Promise<void> {
    const userId = User.validateUserId(input.id);
    const clientId = Clients.validateClientsId(input.clientId);
    const agreedScope = User.createScope(input.agreedScope);

    if (!input.isUpdated) {
      return;
    }

    // 없는 사용자의 동의는 만들지 않는다
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new DomainError('UNAUTHENTICATED', ERROR_MESSAGES.LOGIN.REQUIRED);
    }

    await this.grantRepository.mergeScope(userId, clientId, agreedScope);
  }
}

export default SaveAgreedScopeUseCase;
