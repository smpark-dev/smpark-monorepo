// authorization_codes 컬렉션: code 하나당 문서 하나(사용자 기준으로 덮어쓰지 않는다)
export interface ICodeCollection {
  code: string;
  userId: string;
  clientId: string;
  redirectUri: string;
  codeChallenge: string; // PKCE S256 challenge
  expiresAt: Date; // TTL 인덱스가 이 시각에 문서를 지운다(쓰지 않은 code 청소)
}
