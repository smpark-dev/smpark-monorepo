import { inject, injectable } from 'inversify';

import { ERROR_MESSAGES } from '@constants/errorMessages';
import Clients from '@domain/clients/entities/Clients';
import { DomainError } from '@domain/shared/errors/DomainError';
import User from '@domain/user/entities/User';

import type { ResponseType } from '@domain/clients/entities/Clients';
import type { IClientsRepository } from '@domain/clients/repository/IClientsRepository';

export type AuthorizationRequestInput = {
  id?: string;
  client_id?: string;
  redirect_uri?: string;
  scope?: string;
  state?: string;
  response_type?: ResponseType;
};

/**
 * 인가 요청(/oauth/authorize) 검증
 * 등록된 앱인지, redirect_uri가 등록한 값과 정확히 같은지 확인하고 앱 홈 주소를 돌려준다.
 */
@injectable()
class VerifyAuthorizationRequestUseCase {
  constructor(@inject('IClientsRepository') private clientsRepository: IClientsRepository) {}

  async execute(input: AuthorizationRequestInput): Promise<string> {
    User.validateUserId(input.id);
    const request = Clients.validateAuthorize(
      input.client_id,
      input.redirect_uri,
      input.scope,
      input.state,
      input.response_type,
    );

    const clients = await this.clientsRepository.findByClientId(request.client_id);
    if (!clients) {
      throw new DomainError('UNAUTHENTICATED', ERROR_MESSAGES.NOT_FOUND.CLIENT_ID);
    }
    if (request.redirect_uri.getValue() !== clients.redirect_uri.getValue()) {
      throw new DomainError('INVALID', ERROR_MESSAGES.VALIDATION.MISMATCH.REDIRECT_URI);
    }

    return clients.address_uri.getValue();
  }
}

export default VerifyAuthorizationRequestUseCase;
