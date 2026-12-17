import { inject, injectable } from 'inversify';

import { ERROR_MESSAGES } from '@constants/errorMessages';
import { DEFAULT_SCOPE } from '@constants/scopes';
import Clients from '@domain/clients/entities/Clients';
import { DomainError } from '@domain/shared/errors/DomainError';
import User from '@domain/user/entities/User';

import type { IClientsRepository } from '@domain/clients/repository/IClientsRepository';
import type { IScope } from '@domain/shared/value-objects/BaseScope';
import type { IUserRepository } from '@domain/user/interfaces/repository/IUserRepository';

export type CompareScopeInput = { id: string; client_id: string; scope?: string };
export type CompareScopeOutput = {
  scope: Partial<IScope>; // 이번에 요청한 범위(동의 화면에 보여 줄 것)
  isUpdated: boolean; // true면 동의 화면을 보여 줘야 한다
};

/**
 * 동의 범위 비교: 이번 요청에 동의 화면이 필요한가?
 * 이미 동의한 범위가 요청 범위를 모두 포함하면(BaseScope.covers) 동의 화면 없이 통과한다.
 */
@injectable()
class CompareScopeUseCase {
  constructor(
    @inject('IClientsRepository') private clientsRepository: IClientsRepository,
    @inject('IUserRepository') private userRepository: IUserRepository,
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
      throw new Error(ERROR_MESSAGES.LOGIN.REQUIRED);
    }

    const allowed = clients.clientAllowedScopes?.getValue();
    if (!allowed) {
      throw new DomainError('INVALID', ERROR_MESSAGES.NOT_FOUND.SCOPE);
    }

    const agreed = user.agreedScope?.getValue();
    const agreedScope = agreed ? Clients.createScope(agreed) : null;
    const needsConsent = (requested: IScope): boolean =>
      !agreedScope || !agreedScope.covers(requested);

    if (!input.scope) {
      return { scope: { ...DEFAULT_SCOPE }, isUpdated: needsConsent(DEFAULT_SCOPE) };
    }

    const requested = Clients.createAllowedScope(allowed).validateRequestedScope(input.scope);
    return { scope: requested, isUpdated: needsConsent(requested) };
  }
}

export default CompareScopeUseCase;
