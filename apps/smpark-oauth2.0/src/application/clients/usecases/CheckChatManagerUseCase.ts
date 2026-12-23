import { inject, injectable } from 'inversify';

import AccessTokenReader from '@application/token/services/AccessTokenReader';
import { TYPES } from '@constants/di';
import Clients from '@domain/clients/entities/Clients';

import type { IClientsRepository } from '@domain/clients/repository/IClientsRepository';

export type ChatManagerView = { client_id: string; sub: string; is_manager: boolean };

/**
 * access 토큰의 주인이, 그 토큰을 받은 앱의 채팅에 답하는 사람인지.
 * 토큰이 가리키는 앱과 사용자만 알려 준다. 남의 앱이나 다른 사람은 물어볼 수 없다.
 */
@injectable()
class CheckChatManagerUseCase {
  constructor(
    @inject(AccessTokenReader) private accessTokenReader: AccessTokenReader,
    @inject(TYPES.IClientsRepository) private clientsRepository: IClientsRepository,
  ) {}

  async execute(accessToken?: string): Promise<ChatManagerView> {
    const { sub = '', client_id: clientId = '' } = this.accessTokenReader.read(accessToken);
    const clients = await this.clientsRepository.findByClientId(
      Clients.validateClientsId(clientId),
    );
    return {
      client_id: clientId,
      sub,
      is_manager: clients?.manager_list?.has(sub) ?? false,
    };
  }
}

export default CheckChatManagerUseCase;
