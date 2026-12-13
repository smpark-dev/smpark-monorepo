import { injectable } from 'inversify';

import BaseId from '@domain/shared/value-objects/BaseId';
import AuthToken from '@domain/token/value-objects/AuthToken';

import type { ITokenRedisRepository } from '@domain/token/interfaces/repository/ITokenRedisRepository';

/**
 * 테스트용 Redis 대체 구현. 같은 인터페이스(ITokenRedisRepository)를 Map으로 구현한다.
 * DI 컨테이너에서 진짜 TokenRedisRepository 대신 이것을 끼워 넣으면,
 * 테스트에 Redis 서버가 필요 없다.
 * (만료 시간 expiresIn은 저장만 하고 실제로 지우지는 않는다. TTL 동작은 검증하지 않는다.)
 */
@injectable()
class InMemoryTokenRedisRepository implements ITokenRedisRepository {
  private store = new Map<string, string>();

  async save(userId: BaseId, token: AuthToken): Promise<boolean> {
    this.store.set(userId.getValue(), token.getValue());
    return true;
  }

  async find(userId: BaseId): Promise<string | null> {
    return this.store.get(userId.getValue()) ?? null;
  }

  async delete(userId: BaseId): Promise<boolean> {
    return this.store.delete(userId.getValue());
  }
}

export default InMemoryTokenRedisRepository;
