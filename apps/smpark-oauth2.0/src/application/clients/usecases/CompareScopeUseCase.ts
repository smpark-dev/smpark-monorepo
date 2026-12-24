import { inject, injectable } from 'inversify';

import { TYPES } from '@constants/di';
import { ERROR_MESSAGES } from '@constants/errorMessages';
import { DEFAULT_SCOPE } from '@constants/scopes';
import Clients from '@domain/clients/entities/Clients';
import { DomainError } from '@domain/shared/errors/DomainError';
import User from '@domain/user/entities/User';

import type { IClientsRepository } from '@domain/clients/repository/IClientsRepository';
import type { IGrantRepository } from '@domain/grant/interfaces/repository/IGrantRepository';
import type { IScope } from '@domain/shared/value-objects/BaseScope';
import type { IUserRepository } from '@domain/user/interfaces/repository/IUserRepository';

export type CompareScopeInput = { id: string; client_id: string; scope?: string };
export type CompareScopeOutput = {
  appName: string; // 어느 앱에 동의하는지
  scope: Partial<IScope>; // 이번에 요청한 범위(동의 화면에 보여 줄 것)
  isUpdated: boolean; // true면 동의 화면을 보여 줘야 한다
};

/**
 * 동의 범위 비교: 이번 요청에 동의 화면이 필요한가?
 * 이 앱에 이미 동의한 범위가 요청 범위를 모두 포함하면(BaseScope.covers) 동의 화면 없이 통과한다.
 */
@injectable()
class CompareScopeUseCase {
  constructor(
    @inject(TYPES.IClientsRepository) private clientsRepository: IClientsRepository,
    @inject(TYPES.IUserRepository) private userRepository: IUserRepository,
    @inject(TYPES.IGrantRepository) private grantRepository: IGrantRepository,
  ) {}

  async execute(input: CompareScopeInput): Promise<CompareScopeOutput> {
    const clients = await this.clientsRepository.findByClientId(
      Clients.validateClientsId(input.client_id),
    );
    if (!clients) {
      throw new DomainError('INVALID', ERROR_MESSAGES.VALIDATION.MISSING.CLIENT_ID);
    }
    const user = await this.userRepository.findById(User.validateUserId(input.id));
    if (!user) {
      // 로그인은 됐는데 사용자 문서가 없음(탈퇴 등) → 서버 오류가 아니라 다시 로그인이 필요하다
      throw new DomainError('UNAUTHENTICATED', ERROR_MESSAGES.LOGIN.REQUIRED);
    }

    const allowed = clients.clientAllowedScopes?.getValue();
    if (!allowed) {
      throw new DomainError('INVALID', ERROR_MESSAGES.NOT_FOUND.SCOPE);
    }

    // 이 앱에 동의한 범위(사용자 × 앱). 다른 앱에 동의한 범위는 보지 않는다
    const agreedScope = await this.grantRepository.findByUserAndClient(user.id, clients.client_id);
    const needsConsent = (requested: IScope): boolean =>
      !agreedScope || !agreedScope.covers(requested);

    const appName = clients.application_name.getValue();
    if (!input.scope) {
      return { appName, scope: { ...DEFAULT_SCOPE }, isUpdated: needsConsent(DEFAULT_SCOPE) };
    }

    const requested = Clients.createAllowedScope(allowed).validateRequestedScope(input.scope);
    return { appName, scope: requested, isUpdated: needsConsent(requested) };
  }
}

export default CompareScopeUseCase;
