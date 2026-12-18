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

  async findByUserAndClient(userId: BaseId, clientId: BaseClientId): Promise<BaseScope | null> {
    const result = await this.collection.findOne({
      userId: userId.getValue(),
      clientId: clientId.getValue(),
    });
    return result ? BaseScope.validate(result.scope) : null;
  }

  async mergeScope(userId: BaseId, clientId: BaseClientId, scope: BaseScope): Promise<void> {
    // true인 항목만 true로 바꾸고($set), false인 항목은 문서를 새로 만들 때만 false로 넣는다($setOnInsert).
    // 이렇게 하면 기존 true가 false로 덮이지 않고, 읽기 없이 DB가 한 번에(원자적으로) 합친다.
    // 예: 기존 { id: true, email: false } + 새 { id: false, email: true } → { id: true, email: true }
    const set: Record<string, unknown> = { updatedAt: new Date() };
    const setOnInsert: Record<string, boolean> = {};
    Object.entries(scope.getValue()).forEach(([key, agreed]) => {
      if (agreed) {
        set[`scope.${key}`] = true;
      } else {
        setOnInsert[`scope.${key}`] = false;
      }
    });

    await this.collection.updateOne(
      { userId: userId.getValue(), clientId: clientId.getValue() },
      { $set: set, $setOnInsert: setOnInsert },
      { upsert: true },
    );
  }
}

export default GrantRepository;
