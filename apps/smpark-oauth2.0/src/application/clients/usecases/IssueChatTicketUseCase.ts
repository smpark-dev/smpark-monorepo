import { inject, injectable } from 'inversify';

import GetChatSiteUseCase from '@application/clients/usecases/GetChatSiteUseCase';
import { TYPES } from '@constants/di';
import { ERROR_MESSAGES } from '@constants/errorMessages';
import { CHAT_TICKET_AUDIENCE, CHAT_TICKET_SECONDS } from '@constants/token';
import Clients from '@domain/clients/entities/Clients';
import CodeChallenge from '@domain/code/value-objects/CodeChallenge';
import { DomainError } from '@domain/shared/errors/DomainError';

import type { IClientsRepository } from '@domain/clients/repository/IClientsRepository';
import type { IEnvService } from '@domain/shared/interfaces/services/IEnvService';
import type { IJsonWebTokenService } from '@domain/shared/interfaces/services/IJsonWebTokenService';

export type ChatLoginRequest = { clientId?: string; returnUrl?: string; codeChallenge?: string };
export type VerifiedChatLogin = Required<ChatLoginRequest> & { version: string };

/**
 * 서버가 없는 사이트의 채팅 관리자가 smpark로 로그인하는 길.
 * 1. verify: 채팅을 쓰는 사이트인지, 돌아갈 주소가 그 사이트인지 본다(로그인 화면을 보여 주기 전에)
 * 2. issue: 로그인한 사람이 관리자면 표(ticket)를 만들어 붙인 주소를 준다
 *
 * 표는 1분만 쓰고, 로그인을 시작한 브라우저만 쓸 수 있다(PKCE). 주소에 담겨 기록에 남아도 쓸모가 없다.
 * access 토큰을 주지 않는 이유는, 사이트의 화면 코드가 사용자 정보까지 읽을 수 있게 되기 때문이다.
 */
@injectable()
class IssueChatTicketUseCase {
  constructor(
    @inject(GetChatSiteUseCase) private getChatSiteUseCase: GetChatSiteUseCase,
    @inject(TYPES.IClientsRepository) private clientsRepository: IClientsRepository,
    @inject(TYPES.IEnvService) private envService: IEnvService,
    @inject(TYPES.IJsonWebTokenService) private jsonWebTokenService: IJsonWebTokenService,
  ) {}

  async verify({
    clientId,
    returnUrl = '',
    codeChallenge,
  }: ChatLoginRequest): Promise<VerifiedChatLogin> {
    const site = await this.getChatSiteUseCase.execute(clientId);
    if (!site) {
      throw new DomainError('INVALID', ERROR_MESSAGES.NOT_FOUND.CHAT_SITE);
    }
    // 등록한 사이트로만 돌려보낸다. 아무 주소나 받으면 표가 남에게 간다
    if (!URL.canParse(returnUrl) || new URL(returnUrl).origin !== site.origin) {
      throw new DomainError('INVALID', ERROR_MESSAGES.VALIDATION.MISMATCH.CHAT_RETURN_URL);
    }
    const challenge = CodeChallenge.validate(codeChallenge, 'S256');
    return {
      clientId: site.client_id,
      returnUrl,
      codeChallenge: challenge.getValue(),
      version: site.version,
    };
  }

  async issue(
    { clientId, returnUrl, codeChallenge, version }: VerifiedChatLogin,
    userId = '',
  ): Promise<string> {
    const clients = await this.clientsRepository.findByClientId(
      Clients.validateClientsId(clientId),
    );
    if (!clients?.manager_list?.has(userId)) {
      throw new DomainError('FORBIDDEN', ERROR_MESSAGES.VALIDATION.MISMATCH.CHAT_MANAGER);
    }
    const { privateKeyPem, keyId } = this.envService.getOAuthAccessKey();
    const ticket = this.jsonWebTokenService.generateToken(
      {
        iss: this.envService.getIssuer(),
        sub: userId,
        aud: CHAT_TICKET_AUDIENCE,
        client_id: clientId,
        code_challenge: codeChallenge,
        // 등록이 바뀌면 채팅 서버가 이 로그인을 거둔다
        version,
      },
      privateKeyPem,
      CHAT_TICKET_SECONDS,
      { algorithm: 'RS256', keyId },
    );
    const url = new URL(returnUrl);
    url.searchParams.set('smpchat_ticket', ticket);
    return url.toString();
  }
}

export default IssueChatTicketUseCase;
