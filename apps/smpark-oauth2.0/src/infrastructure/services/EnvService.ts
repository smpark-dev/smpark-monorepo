import { inject, injectable } from 'inversify';

import { TYPES } from '@constants/di';

import type { IAccessTokenKey, IEnvService } from '@domain/shared/interfaces/services/IEnvService';
import type { EnvConfig } from '@dotenv/env';

@injectable()
class EnvService implements IEnvService {
  constructor(@inject(TYPES.env) private env: EnvConfig) {}

  getNodeEnv(): string {
    return this.env.nodeEnv;
  }

  getPort(): string {
    return this.env.port;
  }

  getRedisUrl(): string {
    return this.env.redisURL;
  }

  getLoginCookieExpiresIn(): string {
    return this.env.loginCookieExpiresIn;
  }

  getMongoDBUri(): string {
    return this.env.mongoDBUri;
  }

  getMongoDBSessionKey(): string {
    return this.env.mongoDBSessionKey;
  }

  getMongoDBName(): string {
    return this.env.mongoDBName;
  }

  getMongoDBSessionCollection(): string {
    return this.env.mongoDBSessionCollection;
  }

  getOAuthCodeExpiresIn(): string {
    return this.env.oauthCodeExpiresIn;
  }

  getOAuthAccessKey(): IAccessTokenKey {
    return this.env.oauthAccessKey;
  }

  getOAuthAccessTokenExpiresIn(): string {
    return this.env.oauthAccessTokenExpiresIn;
  }

  getOAuthRefreshSecret(): string {
    return this.env.oauthRefreshSecret;
  }

  getOAuthRefreshTokenExpiresIn(): string {
    return this.env.oauthRefreshTokenExpiresIn;
  }

  getLoginAccessSecret(): string {
    return this.env.loginAccessSecret;
  }

  getLoginRefreshSecret(): string {
    return this.env.loginRefreshSecret;
  }

  getIssuer(): string {
    return this.env.issuer;
  }

  getChatServerUrl(): string | undefined {
    return this.env.chatServerUrl;
  }
}

export default EnvService;
