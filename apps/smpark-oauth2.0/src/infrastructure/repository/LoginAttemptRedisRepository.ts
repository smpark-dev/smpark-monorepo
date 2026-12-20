import { inject, injectable } from 'inversify';

import Redis from '@infrastructure/database/Redis';

import type { ILoginAttemptRepository } from '@domain/user/interfaces/repository/ILoginAttemptRepository';

/**
 * 로그인 실패 횟수를 Redis에 둔다.
 * 잠깐 쓰고 버리는 숫자라 만료(TTL)가 정확하고 빠른 Redis가 알맞다.
 * 키는 아이디를 소문자로 맞춘다(대소문자를 바꿔 가며 제한을 피하지 못하게).
 */
@injectable()
class LoginAttemptRedisRepository implements ILoginAttemptRepository {
  private readonly KEY_PREFIX = 'login_fail:';

  constructor(@inject(Redis) private redis: Redis) {}

  private key(loginId: string): string {
    return `${this.KEY_PREFIX}${loginId.toLowerCase()}`;
  }

  async countFailures(loginId: string): Promise<number> {
    const value = await this.redis.getClient().get(this.key(loginId));
    return Number(value) || 0;
  }

  async recordFailure(loginId: string, windowSeconds: number): Promise<number> {
    // INCR과 EXPIRE를 한 번에(MULTI) 보낸다: 동시에 여러 번 실패해도 횟수가 빠지지 않는다
    const [count] = await this.redis
      .getClient()
      .multi()
      .incr(this.key(loginId))
      .expire(this.key(loginId), windowSeconds)
      .exec();
    return Number(count);
  }

  async clear(loginId: string): Promise<void> {
    await this.redis.getClient().del(this.key(loginId));
  }
}

export default LoginAttemptRedisRepository;
