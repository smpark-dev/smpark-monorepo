import BaseId from '@domain/shared/value-objects/BaseId';

export interface IEmailVerificationRepository {
  // 인증 토큰의 해시를 저장한다(원본 토큰은 메일로만 나가고 DB에는 남지 않는다)
  save(userId: BaseId, tokenHash: string, expiresAt: Date): Promise<void>;
  // 유효한(만료 전) 토큰이면 꺼내면서 지우고 사용자 id를 돌려준다. 한 번만 쓸 수 있다.
  consume(tokenHash: string): Promise<BaseId | null>;
  // 메일이 나가지 않은 토큰을 지운다
  deleteByTokenHash(tokenHash: string): Promise<void>;
  // 새 메일이 나간 뒤, 그보다 먼저 만료되는(먼저 만든) 토큰을 모두 무효로 만든다
  deleteOlderThan(userId: BaseId, expiresAt: Date): Promise<void>;
}
