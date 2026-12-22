import { inject, injectable } from 'inversify';

import Redis from '@infrastructure/database/Redis';

import type { ILoginAttemptRepository } from '@domain/user/interfaces/repository/ILoginAttemptRepository';

// Redis는 스크립트 하나를 끝까지 혼자 실행한다. 그래서 확인과 세기 사이에 다른 요청이 끼어들지 못한다
const RESERVE_SCRIPT = `
  local count = tonumber(redis.call('GET', KEYS[1]) or '0')
  if count >= tonumber(ARGV[1]) then return 0 end
  count = redis.call('INCR', KEYS[1])
  redis.call('EXPIRE', KEYS[1], ARGV[2])
  return count
`;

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

  async reserveAttempt(
    loginId: string,
    max: number,
    windowSeconds: number,
  ): Promise<number | null> {
    const count = await this.redis.getClient().eval(RESERVE_SCRIPT, {
      keys: [this.key(loginId)],
      arguments: [String(max), String(windowSeconds)],
    });
    return Number(count) || null;
  }

  async clear(loginId: string): Promise<void> {
    await this.redis.getClient().del(this.key(loginId));
  }
}

export default LoginAttemptRedisRepository;
