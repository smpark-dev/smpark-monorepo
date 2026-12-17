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
  getOAuthAccessSecret(): string;
  getOAuthAccessTokenExpiresIn(): string;
  getOAuthRefreshSecret(): string;
  getOAuthRefreshTokenExpiresIn(): string;
  getLoginAccessSecret(): string;
  getLoginRefreshSecret(): string;
  getIssuer(): string;
}
