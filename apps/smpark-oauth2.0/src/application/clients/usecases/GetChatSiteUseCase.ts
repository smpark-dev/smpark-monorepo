import { inject, injectable } from 'inversify';

import { TYPES } from '@constants/di';
import Clients from '@domain/clients/entities/Clients';

import type { IClientsRepository } from '@domain/clients/repository/IClientsRepository';

export type ChatSiteView = {
  client_id: string;
  origin: string;
  // 앱 정보를 저장할 때마다 바뀐다. 채팅 서버는 이 값이 달라지면 답하는 사람을 다시 확인한다
  version: string;
};

/**
 * 채팅을 쓰는 사이트인지와 그 사이트의 주소. 답하는 사람을 정하지 않았으면 null(채팅을 쓰지 않는다).
 * 누구나 부를 수 있으므로 답하는 사람의 아이디는 담지 않는다(아이디는 로그인에 쓰는 값이다).
 */
@injectable()
class GetChatSiteUseCase {
  constructor(@inject(TYPES.IClientsRepository) private clientsRepository: IClientsRepository) {}

  async execute(clientId?: string): Promise<ChatSiteView | null> {
    const id = Clients.validateClientsId(clientId);
    const clients = await this.clientsRepository.findByClientId(id);
    const address = clients?.address_uri.getValue() ?? '';
    if (!clients?.manager_list?.getValue().length || !URL.canParse(address)) {
      return null;
    }

    return {
      client_id: clients.client_id.getValue(),
      // 브라우저의 Origin 헤더와 견줄 값이라 경로를 뗀다
      origin: new URL(address).origin,
      version: clients.updated_at?.toISOString() ?? '',
    };
  }
}

export default GetChatSiteUseCase;
