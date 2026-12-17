import { injectable } from 'inversify';

import User from '@domain/user/entities/User';
import { IUserCollection } from '@infrastructure/interfaces/collections/IUserCollection';

@injectable()
class UserMapper {
  static toDatabase(user: User): IUserCollection {
    return {
      id: user.id.getValue(),
      password: user.password.getValue(),
      name: user.name.getValue(),
      email: user.email.getValue(),
      agreedScope: user.agreedScope?.getValue(),
      emailVerified: user.isEmailVerified,
    };
  }

  static toEntity({
    id,
    password,
    name,
    email,
    agreedScope,
    emailVerified,
  }: IUserCollection): User {
    // 필드가 없는 기존 사용자(undefined)는 인증된 것으로 본다
    return User.create({
      id,
      password,
      name,
      email,
      agreedScope,
      emailVerified: emailVerified ?? true,
    });
  }
}

export default UserMapper;
