import { inject, injectable } from 'inversify';

import { TYPES } from '@constants/di';
import { ERROR_MESSAGES } from '@constants/errorMessages';
import Clients from '@domain/clients/entities/Clients';
import CodeChallenge from '@domain/code/value-objects/CodeChallenge';
import { DomainError } from '@domain/shared/errors/DomainError';

import type { ResponseType } from '@domain/clients/entities/Clients';
import type { IClientsRepository } from '@domain/clients/repository/IClientsRepository';

export type AuthorizationRequestInput = {
  client_id?: string;
  redirect_uri?: string;
  scope?: string;
  state?: string;
  response_type?: ResponseType;
  // PKCE(필수): S256만 허용
  code_challenge?: string;
  code_challenge_method?: string;
};

/**
 * 인가 요청(/oauth/authorize) 검증
 * 등록된 앱인지, redirect_uri가 등록한 값과 정확히 같은지, PKCE(code_challenge, S256)가 있는지
 * 확인하고 앱 홈 주소를 돌려준다.
 * 로그인 전에 실행한다(누가 요청했는지와 상관없이 앱 요청이 올바른지만 본다).
 */
@injectable()
class VerifyAuthorizationRequestUseCase {
  constructor(@inject(TYPES.IClientsRepository) private clientsRepository: IClientsRepository) {}

  async execute(input: AuthorizationRequestInput): Promise<string> {
    const request = Clients.validateAuthorize(
      input.client_id,
      input.redirect_uri,
      input.scope,
      input.state,
      input.response_type,
    );

    const clients = await this.clientsRepository.findByClientId(request.client_id);
    if (!clients) {
      throw new DomainError('INVALID', ERROR_MESSAGES.NOT_FOUND.CLIENT_ID);
    }
    if (request.redirect_uri.getValue() !== clients.redirect_uri.getValue()) {
      throw new DomainError('INVALID', ERROR_MESSAGES.VALIDATION.MISMATCH.REDIRECT_URI);
    }
    // 앱 확인 뒤에 PKCE를 본다(등록되지 않은 앱이면 그 오류를 먼저 알린다)
    CodeChallenge.validate(input.code_challenge, input.code_challenge_method);

    return clients.address_uri.getValue();
  }
}

export default VerifyAuthorizationRequestUseCase;
