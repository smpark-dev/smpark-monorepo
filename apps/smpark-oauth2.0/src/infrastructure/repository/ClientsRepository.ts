import crypto from 'crypto';

import { injectable, inject } from 'inversify';
import { ClientSession, Collection } from 'mongodb';

import Clients from '@domain/clients/entities/Clients';
import ClientSecret from '@domain/clients/value-objects/ClientSecret';
import BaseClientId from '@domain/shared/value-objects/BaseClientId';
import BaseId from '@domain/shared/value-objects/BaseId';
import MongoDB from '@infrastructure/database/MongoDB';
import { IClientsCollection } from '@infrastructure/interfaces/collections/IClientsCollection';
import ClientsMapper from '@infrastructure/mapper/ClientsMapper';

import type {
  ClientCredentialUpdates,
  IClientsRepository,
} from '@domain/clients/repository/IClientsRepository';

// client_secret은 충분히 긴 무작위 값(256비트)이라 SHA-256이면 된다(refresh 토큰과 같은 이유).
const hashSecret = (secret: string): string =>
  crypto.createHash('sha256').update(secret).digest('hex');

@injectable()
class ClientsRepository implements IClientsRepository<ClientSession> {
  private collection: Collection<IClientsCollection>;

  constructor(@inject(MongoDB) private database: MongoDB) {
    this.collection = this.database.getCollection('clients');
  }

  async findById(id: BaseId): Promise<Clients | null> {
    const result = await this.collection.findOne({ ownerId: id.getValue() });
    return result ? ClientsMapper.toEntity(result) : null;
  }

  async findByClientId(clientId: BaseClientId): Promise<Clients | null> {
    const result = await this.collection.findOne({ clientId: clientId.getValue() });
    return result ? ClientsMapper.toEntity(result) : null;
  }

  async findByClients(credentials: {
    clientId: BaseClientId;
    clientSecret: ClientSecret;
  }): Promise<Clients | null> {
    const result = await this.collection.findOne({ clientId: credentials.clientId.getValue() });
    if (!result?.clientSecretHash) {
      return null;
    }
    // 해시를 비교할 때 timingSafeEqual을 쓴다: 앞에서부터 다른 글자에서 바로 멈추는 비교(===)는
    // 응답 시간 차이로 값을 한 글자씩 추측하는 공격(타이밍 공격)에 약하다.
    const expected = Buffer.from(result.clientSecretHash, 'hex');
    const actual = Buffer.from(hashSecret(credentials.clientSecret.getValue()), 'hex');
    if (expected.length !== actual.length || !crypto.timingSafeEqual(expected, actual)) {
      return null;
    }
    return ClientsMapper.toEntity(result);
  }

  async update(id: BaseId, updates: ClientCredentialUpdates): Promise<Clients | null> {
    // 도메인의 자격 증명 이름 → DB 필드 이름(camelCase). 값이 있는 것만 바꾼다
    const set: Partial<IClientsCollection> = {};
    if (updates.client_id) {
      set.clientId = updates.client_id;
    }
    if (updates.client_secret) {
      set.clientSecretHash = hashSecret(updates.client_secret.getValue());
    }
    if (updates.api_key) {
      set.apiKey = updates.api_key;
    }
    const result = await this.collection.findOneAndUpdate(
      { ownerId: id.getValue() },
      { $set: set },
      { returnDocument: 'after', upsert: true },
    );
    return result ? ClientsMapper.toEntity(result) : null;
  }

  async save(
    clients: Clients,
    id: BaseId,
    options?: { transactionContext?: ClientSession },
  ): Promise<boolean> {
    const session = options?.transactionContext;
    const result = await this.collection.updateOne(
      { ownerId: id.getValue() },
      { $set: ClientsMapper.toDatabase(clients, id.getValue()) },
      { upsert: true, session },
    );
    return result.acknowledged && result.matchedCount > 0;
  }
}

export default ClientsRepository;
