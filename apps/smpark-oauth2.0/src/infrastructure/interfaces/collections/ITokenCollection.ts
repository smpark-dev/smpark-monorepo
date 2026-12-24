// refresh_tokens 컬렉션: refresh 토큰 하나당 문서 하나
export interface ITokenCollection {
  tokenHash: string; // refresh 토큰의 SHA-256 해시(원문은 저장하지 않는다)
  userId: string;
  clientId: string;
  familyId: string; // 같은 로그인에서 회전으로 이어진 토큰 묶음
  usedAt: Date | null; // 처음 사용한 시각(회전 후에도 재사용 감지를 위해 만료까지 남겨 둔다)
  expiresAt: Date; // TTL 인덱스가 이 시각에 문서를 지운다
  createdAt: Date;
}
