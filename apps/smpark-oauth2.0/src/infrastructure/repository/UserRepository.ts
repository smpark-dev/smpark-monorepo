import { injectable, inject } from 'inversify';
import { Collection, ClientSession, MongoServerError } from 'mongodb';

import { ERROR_MESSAGES } from '@constants/errorMessages';
import { DomainError } from '@domain/shared/errors/DomainError';
import BaseId from '@domain/shared/value-objects/BaseId';
import User from '@domain/user/entities/User';
import Email from '@domain/user/value-objects/Email';
import MongoDB from '@infrastructure/database/MongoDB';
import UserMapper from '@infrastructure/mapper/UserMapper';

import type { IUserRepository } from '@domain/user/interfaces/repository/IUserRepository';
import type { IUserCollection } from '@infrastructure/interfaces/collections/IUserCollection';

// MongoDB 중복 키 에러 코드
const DUPLICATE_KEY_ERROR = 11000;

@injectable()
class UserRepository implements IUserRepository<ClientSession> {
  private collection: Collection<IUserCollection>;

  constructor(@inject(MongoDB) private database: MongoDB) {
    this.collection = this.database.getCollection('users');
  }

  async findById(id: BaseId): Promise<User | null> {
    const result = await this.collection.findOne({ id: id.getValue() });
    return result ? UserMapper.toEntity(result) : null;
  }

  async findByEmail(email: Email): Promise<User | null> {
    // 값 객체(Email)가 아니라 문자열로 찾아야 한다(객체로 찾으면 아무것도 일치하지 않는다)
    const result = await this.collection.findOne({ email: email.getValue() });
    return result ? UserMapper.toEntity(result) : null;
  }

  async save(user: User, options?: { transactionContext?: ClientSession }): Promise<boolean> {
    const session = options?.transactionContext;
    try {
      const result = await this.collection.insertOne(UserMapper.toDatabase(user), { session });
      return result.acknowledged;
    } catch (error) {
      // unique 인덱스 위반(E11000): 동시에 들어온 가입 요청 중 늦은 쪽
      if (error instanceof MongoServerError && error.code === DUPLICATE_KEY_ERROR) {
        const isEmail = Boolean(error.keyPattern?.email);
        throw new DomainError(
          'CONFLICT',
          isEmail
            ? ERROR_MESSAGES.VALIDATION.DUPLICATE.EMAIL
            : ERROR_MESSAGES.VALIDATION.DUPLICATE.ID,
        );
      }
      throw error;
    }
  }

  async markEmailVerified(id: BaseId): Promise<boolean> {
    const result = await this.collection.updateOne(
      { id: id.getValue() },
      { $set: { emailVerified: true } },
    );
    // 이미 인증된 경우에도 사용자를 찾았으면 성공(matchedCount)
    return result.matchedCount > 0;
  }
}

export default UserRepository;
