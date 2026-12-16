export interface IEmailVerificationCollection {
  userId: string;
  // 토큰 원본이 아니라 SHA-256 해시
  tokenHash: string;
  // 이 시각이 지나면 쓸 수 없고, TTL 인덱스가 문서를 자동으로 지운다
  expiresAt: Date;
}
