/**
 * access 토큰 서명 키(RS256).
 * - privateKeyPem: 서명용 개인키. 인증 서버 밖으로 나가지 않는다.
 * - keyId: 토큰 헤더의 kid. 리소스 서버가 JWKS에서 맞는 공개키를 고를 때 쓴다.
 * - publicJwk: /.well-known/jwks.json 으로 공개하는 공개키.
 * - publicKeyPem: 같은 공개키(PEM). 인증 서버가 자기가 발급한 access 토큰을 검증할 때 쓴다(/oauth/userinfo).
 */
export interface IAccessTokenKey {
  privateKeyPem: string;
  keyId: string;
  publicJwk: Record<string, string>;
  publicKeyPem: string;
}

export interface IEnvService {
  getNodeEnv(): string;
  getPort(): string;
  getRedisUrl(): string;
  getLoginCookieExpiresIn(): string;

  getMongoDBUri(): string;
  getMongoDBSessionKey(): string;
  getMongoDBName(): string;
  getMongoDBSessionCollection(): string;

  getOAuthCodeExpiresIn(): string;
  getOAuthAccessKey(): IAccessTokenKey;
  getOAuthAccessTokenExpiresIn(): string;
  getOAuthRefreshSecret(): string;
  getOAuthRefreshTokenExpiresIn(): string;
  getLoginAccessSecret(): string;
  getLoginRefreshSecret(): string;
  getIssuer(): string;
  getChatServerUrl(): string | undefined;
}
