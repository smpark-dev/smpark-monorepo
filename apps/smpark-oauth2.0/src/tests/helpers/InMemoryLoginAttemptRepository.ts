import { injectable } from 'inversify';

import type { ILoginAttemptRepository } from '@domain/user/interfaces/repository/ILoginAttemptRepository';

/**
 * 테스트용 로그인 실패 횟수 저장소(Redis 대신 Map).
 * 만료 시간은 지키지 않는다(잠금 해제 시간은 검증하지 않음).
 */
@injectable()
class InMemoryLoginAttemptRepository implements ILoginAttemptRepository {
  private counts = new Map<string, number>();

  async countFailures(loginId: string): Promise<number> {
    return this.counts.get(loginId.toLowerCase()) ?? 0;
  }

  async recordFailure(loginId: string): Promise<number> {
    const next = (this.counts.get(loginId.toLowerCase()) ?? 0) + 1;
    this.counts.set(loginId.toLowerCase(), next);
    return next;
  }

  async clear(loginId: string): Promise<void> {
    this.counts.delete(loginId.toLowerCase());
  }
}

export default InMemoryLoginAttemptRepository;
