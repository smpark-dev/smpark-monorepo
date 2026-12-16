import { injectable } from 'inversify';

import { ERROR_MESSAGES } from '@constants/errorMessages';
import { DEFAULT_SCOPE } from '@constants/scopes';
import Clients from '@domain/clients/entities/Clients';
import {
  IFetchedScopes,
  ScopeResponse,
} from '@domain/clients/interfaces/services/IClientsScopeVerifierService';
import { CustomError } from '@domain/shared/errors/CustomError';
import { IScope } from '@domain/shared/value-objects/BaseScope';

import type { IClientsScopeComparisonService } from '@domain/clients/interfaces/services/IClientsScopeComparisonService';

@injectable()
class ClientsScopeComparisonService implements IClientsScopeComparisonService {
  validateAndCompareScopes(scopes: IFetchedScopes): ScopeResponse {
    const fetchedAllowedScope = scopes.allowedScopes?.getValue();
    const fetchedAgreedScopes = scopes.agreedScopes?.getValue();
    const { requestScopes } = scopes;

    if (!fetchedAllowedScope) {
      throw new CustomError(400, ERROR_MESSAGES.NOT_FOUND.SCOPE);
    }

    // 이미 동의한 범위가 요청 범위를 모두 포함하면 동의 화면 없이 넘어간다.
    // (isUpdated = true는 "동의 화면을 보여 줘야 한다"는 뜻)
    const agreedScope = fetchedAgreedScopes ? Clients.createScope(fetchedAgreedScopes) : null;
    const needsConsent = (requested: IScope): boolean =>
      !agreedScope || !agreedScope.covers(requested);

    if (!requestScopes) {
      return { scope: { ...DEFAULT_SCOPE }, isUpdated: needsConsent(DEFAULT_SCOPE) };
    }

    const allowedScope = Clients.createAllowedScope(fetchedAllowedScope);
    const validatedScope = allowedScope.validateRequestedScope(requestScopes);

    return { scope: validatedScope, isUpdated: needsConsent(validatedScope) };
  }
}
export default ClientsScopeComparisonService;
