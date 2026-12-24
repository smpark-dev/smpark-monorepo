import type { IAccessTokenKey } from '@domain/shared/interfaces/services/IEnvService';

export type EnvConfig = {
  nodeEnv: string;
  port: string;
  redisURL: string;
  loginCookieExpiresIn: string;
  mongoDBUri: string;
  mongoDBName: string;
  mongoDBSessionCollection: string;
  mongoDBSessionKey: string;
  oauthCodeExpiresIn: string;
  // access 토큰 서명 키(RS256). 리소스 서버는 JWKS로 받은 공개키로 검증한다
  oauthAccessKey: IAccessTokenKey;
  oauthRefreshSecret: string;
  // 로그인 토큰(smpark-auth 쿠키) 전용 비밀키. OAuth 토큰과 다른 키를 써서 서로 검증되지 않게 한다
  loginAccessSecret: string;
  loginRefreshSecret: string;
  oauthAccessTokenExpiresIn: string;
  oauthRefreshTokenExpiresIn: string;
  issuer: string;
  // 채팅 서버(리소스 서버)의 주소. 없으면 채팅 메일 알림을 끈다
  chatServerUrl?: string;
  // 메일 발송(SMTP). 없으면 개발 환경에서는 인증 링크를 로그로만 남긴다.
  smtpHost?: string;
  smtpPort?: string;
  smtpUser?: string;
  smtpPass?: string;
  mailFrom?: string;
};
