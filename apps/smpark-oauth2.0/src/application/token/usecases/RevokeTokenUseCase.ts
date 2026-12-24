import { inject, injectable } from 'inversify';

import { TYPES } from '@constants/di';
import { ERROR_MESSAGES } from '@constants/errorMessages';
import Clients from '@domain/clients/entities/Clients';
import { DomainError } from '@domain/shared/errors/DomainError';
import Token from '@domain/token/entities/Token';

import type { IClientsRepository } from '@domain/clients/repository/IClientsRepository';
import type {
  ISecurityLogger,
  RequestMeta,
} from '@domain/shared/interfaces/services/ISecurityLogger';
import type { ITokenRepository } from '@domain/token/interfaces/repository/ITokenRepository';

export type RevokeTokenInput = {
  client_id: string; // Basic 인증 헤더에서 꺼낸 값
  client_secret: string;
  token?: string;
  token_type_hint?: string; // 'refresh_token' | 'access_token'
};

/**
 * 토큰 폐기 (POST /oauth/revoke, RFC 7009)
 * 1. 앱 인증 (client_id + client_secret)
 * 2. refresh 토큰이면 그 토큰이 속한 로그인 묶음 전체를 폐기한다
 *    - 없는 토큰, 이미 폐기된 토큰, 다른 앱의 토큰이어도 성공으로 답한다(RFC 7009 2.2):
 *      응답으로 토큰의 존재 여부를 알 수 없게 하고, 앱은 결과와 상관없이 토큰을 버리면 된다
 * 3. access 토큰은 서명으로 검증하는 토큰(JWT)이라 서버가 무효로 만들 수 없다 → unsupported_token_type
 *    (그래서 access 토큰 유효 시간을 짧게 둔다)
 */
@injectable()
class RevokeTokenUseCase {
  constructor(
    @inject(TYPES.IClientsRepository) private clientsRepository: IClientsRepository,
    @inject(TYPES.ITokenRepository) private tokenRepository: ITokenRepository,
    @inject(TYPES.ISecurityLogger) private securityLogger: ISecurityLogger,
  ) {}

  async execute(input: RevokeTokenInput, meta: RequestMeta = {}): Promise<void> {
    const clients = await this.clientsRepository.findByClients(Clients.validateCredential(input));
    if (!clients) {
      this.securityLogger.log('client_auth_failed', {
        endpoint: 'revoke',
        clientId: input.client_id,
        ip: meta.ip,
      });
      throw new DomainError(
        'UNAUTHENTICATED',
        ERROR_MESSAGES.NOT_FOUND.CREDENTIAL,
        'invalid_client',
      );
    }
    if (!input.token) {
      throw new DomainError('INVALID', ERROR_MESSAGES.VALIDATION.MISSING.TOKEN, 'invalid_request');
    }
    if (input.token_type_hint === 'access_token') {
      throw new DomainError(
        'INVALID',
        ERROR_MESSAGES.REVOKE.UNSUPPORTED_ACCESS_TOKEN,
        'unsupported_token_type',
      );
    }

    await this.tokenRepository.revokeFamilyOf(Token.validateToken(input.token), clients.client_id);
    // 토큰이 실제로 있었는지는 남기지 않는다(응답과 같은 원칙: 존재 여부를 드러내지 않음)
    this.securityLogger.log('token_revoked', {
      clientId: clients.client_id.getValue(),
      ip: meta.ip,
    });
  }
}

export default RevokeTokenUseCase;
