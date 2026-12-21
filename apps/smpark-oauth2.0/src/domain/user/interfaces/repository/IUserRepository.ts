import BaseId from '@domain/shared/value-objects/BaseId';
import User from '@domain/user/entities/User';
import Email from '@domain/user/value-objects/Email';

export interface IUserRepository {
  findById(id: BaseId): Promise<User | null>;
  findByEmail(email: Email): Promise<User | null>;
  save(user: User): Promise<boolean>;
  markEmailVerified(id: BaseId): Promise<boolean>;
}
