import Clients from '@domain/clients/entities/Clients';
import ClientSecret from '@domain/clients/value-objects/ClientSecret';
import BaseClientId from '@domain/shared/value-objects/BaseClientId';
import BaseId from '@domain/shared/value-objects/BaseId';

// 자격 증명 갱신: 값이 있는 것만 바꾼다
export type ClientCredentialUpdates = {
  client_id?: string;
  client_secret?: ClientSecret; // 원문을 넘기면 저장소가 해시로 저장한다
  api_key?: string;
};

export interface IClientsRepository<ClientSession = void> {
  findById(id: BaseId): Promise<Clients | null>;
  findByClientId(clientId: BaseClientId): Promise<Clients | null>;
  // client_id로 앱을 찾고 secret이 맞는지 확인한다(저장된 해시와 비교). 틀리면 null
  findByClients(credentials: {
    clientId: BaseClientId;
    clientSecret: ClientSecret;
  }): Promise<Clients | null>;
  update(id: BaseId, updates: ClientCredentialUpdates): Promise<Clients | null>;
  save(
    clients: Clients,
    id: BaseId,
    options?: { transactionContext?: ClientSession },
  ): Promise<boolean>;
}
