import { inject, injectable } from 'inversify';
import { Collection } from 'mongodb';

import BaseClientId from '@domain/shared/value-objects/BaseClientId';
import BaseId from '@domain/shared/value-objects/BaseId';
import BaseScope from '@domain/shared/value-objects/BaseScope';
import MongoDB from '@infrastructure/database/MongoDB';

import type { IGrantRepository } from '@domain/grant/interfaces/repository/IGrantRepository';
import type { IGrantCollection } from '@infrastructure/interfaces/collections/IGrantCollection';

@injectable()
class GrantRepository implements IGrantRepository {
  private collection: Collection<IGrantCollection>;

  constructor(@inject(MongoDB) database: MongoDB) {
    this.collection = database.getCollection('grants');
  }

  async findScope(userId: BaseId, clientId: BaseClientId): Promise<BaseScope | null> {
    const result = await this.collection.findOne({
      userId: userId.getValue(),
      clientId: clientId.getValue(),
    });
    return result ? BaseScope.validate(result.scope) : null;
  }

  async saveScope(userId: BaseId, clientId: BaseClientId, scope: BaseScope): Promise<void> {
    // upsert: 처음 동의하면 만들고, 다시 동의하면 범위를 바꾼다(사용자 × 앱마다 하나)
    await this.collection.updateOne(
      { userId: userId.getValue(), clientId: clientId.getValue() },
      { $set: { scope: scope.getValue(), updatedAt: new Date() } },
      { upsert: true },
    );
  }
}

export default GrantRepository;
