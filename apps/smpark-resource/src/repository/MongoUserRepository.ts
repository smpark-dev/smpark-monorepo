import type { IUserRepository, UserProfile } from '@repository/IUserRepository';
import type { Collection } from 'mongodb';

// OAuth 서버와 같은 DB의 users 컬렉션(읽기만 한다)
type UserDocument = UserProfile & { password: string };

class MongoUserRepository implements IUserRepository {
  // 연결이 끝난 컬렉션을 받는다. 예전처럼 파일을 읽는 순간 DB에 붙지 않아서 시작 순서에 기대지 않는다
  constructor(private readonly users: Collection<UserDocument>) {}

  async findById(id: string): Promise<UserProfile | null> {
    // 비밀번호 해시는 꺼내지 않는다
    return this.users.findOne<UserProfile>(
      { id },
      { projection: { _id: 0, id: 1, name: 1, email: 1 } },
    );
  }
}

export default MongoUserRepository;
