import { inject, injectable } from 'inversify';
import { Collection } from 'mongodb';

import BaseId from '@domain/shared/value-objects/BaseId';
import User from '@domain/user/entities/User';
import MongoDB from '@infrastructure/database/MongoDB';

import type { IEmailVerificationRepository } from '@domain/user/interfaces/repository/IEmailVerificationRepository';
import type { IEmailVerificationCollection } from '@infrastructure/interfaces/collections/IEmailVerificationCollection';

@injectable()
class EmailVerificationRepository implements IEmailVerificationRepository {
  private collection: Collection<IEmailVerificationCollection>;

  constructor(@inject(MongoDB) database: MongoDB) {
    this.collection = database.getCollection('email_verifications');
  }

  async save(userId: BaseId, tokenHash: string, expiresAt: Date): Promise<void> {
    await this.collection.insertOne({ userId: userId.getValue(), tokenHash, expiresAt });
  }

  async consume(tokenHash: string): Promise<BaseId | null> {
    // 찾기와 지우기를 한 번에(원자적). 만료된 토큰은 조건에서 걸러진다.
    const result = await this.collection.findOneAndDelete({
      tokenHash,
      expiresAt: { $gt: new Date() },
    });
    return result ? User.validateUserId(result.userId) : null;
  }

  async deleteByTokenHash(tokenHash: string): Promise<void> {
    await this.collection.deleteOne({ tokenHash });
  }

  async deleteOlderThan(userId: BaseId, expiresAt: Date): Promise<void> {
    await this.collection.deleteMany({
      userId: userId.getValue(),
      expiresAt: { $lt: expiresAt },
    });
  }
}

export default EmailVerificationRepository;
