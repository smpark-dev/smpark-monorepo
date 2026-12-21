import dotenv from 'dotenv';

import { loadAccessTokenKey } from '@infrastructure/configs/accessTokenKey';

import type { EnvConfig } from '@dotenv/env';

if (process.env.NODE_ENV === 'production') {
  dotenv.config({ path: 'apps/smpark-oauth2.0/.env.production' });
} else if (process.env.NODE_ENV === 'staging') {
  dotenv.config({ path: 'apps/smpark-oauth2.0/.env.staging' });
} else {
  dotenv.config({ path: 'apps/smpark-oauth2.0/.env.development' });
}

const env: EnvConfig = {
  nodeEnv: process.env.NODE_ENV as string,
  port: process.env.APP_PORT as string,
  redisURL: process.env.REDIS_URL as string,
  loginCookieExpiresIn: process.env.LOGIN_COOKIE_EXPIRES_IN as string,
  mongoDBUri: process.env.MONGO_DATABASE_URI as string,
  mongoDBSessionKey: process.env.MONGO_DATABASE_SESSION_KEY as string,
  mongoDBName: process.env.MONGO_DATABASE_NAME as string,
  mongoDBSessionCollection: process.env.MONGO_DATABASE_SESSION_COLLECTION as string,
  oauthCodeExpiresIn: process.env.OAUTH_CODE_EXPIRES_IN as string,
  oauthAccessKey: loadAccessTokenKey(
    process.env.OAUTH_ACCESS_PRIVATE_KEY,
    process.env.NODE_ENV as string,
  ),
  oauthAccessTokenExpiresIn: process.env.OAUTH_ACCESS_TOKEN_EXPIRES_IN as string,
  oauthRefreshSecret: process.env.OAUTH_REFRESH_SECRET_KEY as string,
  loginAccessSecret: process.env.LOGIN_ACCESS_SECRET_KEY as string,
  loginRefreshSecret: process.env.LOGIN_REFRESH_SECRET_KEY as string,
  oauthRefreshTokenExpiresIn: process.env.OAUTH_REFRESH_TOKEN_EXPIRES_IN as string,
  issuer: process.env.OAUTH_ISSUER as string,
  smtpHost: process.env.SMTP_HOST,
  smtpPort: process.env.SMTP_PORT,
  smtpUser: process.env.SMTP_USER,
  smtpPass: process.env.SMTP_PASS,
  mailFrom: process.env.MAIL_FROM,
};
export default env;
