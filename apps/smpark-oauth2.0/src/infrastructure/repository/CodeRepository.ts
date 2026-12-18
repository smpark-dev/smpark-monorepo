import { injectable, inject } from 'inversify';
import { Collection } from 'mongodb';

import AuthorizationCode from '@domain/code/value-objects/AuthorizationCode';
import BaseClientId from '@domain/shared/value-objects/BaseClientId';
import BaseId from '@domain/shared/value-objects/BaseId';
import User from '@domain/user/entities/User';
import MongoDB from '@infrastructure/database/MongoDB';
import CodeMapper from '@infrastructure/mapper/CodeMapper';

import type Code from '@domain/code/entities/Code';
import type { ICodeRepository } from '@domain/code/interfaces/repository/ICodeRepository';
import type { ICodeCollection } from '@infrastructure/interfaces/collections/ICodeCollection';

@injectable()
class CodeRepository implements ICodeRepository {
  private collection: Collection<ICodeCollection>;

  constructor(@inject(MongoDB) database: MongoDB) {
    this.collection = database.getCollection('authorization_codes');
  }

  async consume(
    code: AuthorizationCode,
    clientId: BaseClientId,
  ): Promise<{ code: Code; userId: BaseId } | null> {
    // findOneAndDelete: 찾기와 지우기가 한 번에 일어나서, 같은 code를 두 요청이 동시에 꺼낼 수 없다
    const result = await this.collection.findOneAndDelete({
      code: code.getValue(),
      clientId: clientId.getValue(),
    });
    return result
      ? { code: CodeMapper.toEntity(result), userId: User.validateUserId(result.userId) }
      : null;
  }

  async save(code: Code, userId: BaseId): Promise<void> {
    await this.collection.insertOne(CodeMapper.toDatabase(code, userId));
  }
}

export default CodeRepository;
