export type EnvConfig = {
  nodeEnv: string;
  port: string;
  redisURL: string;
  loginCookieExpiresIn: string;
  mongoDBUri: string;
  mongoDBUser: string;
  mongoDBName: string;
  mongoDBSessionCollection: string;
  mongoDBPassword: string;
  mongoDBSessionKey: string;
  oauthCodeExpiresIn: string;
  oauthAccessSecret: string;
  oauthRefreshSecret: string;
  // 로그인 토큰(smpark-auth 쿠키) 전용 비밀키. OAuth 토큰과 다른 키를 써서 서로 검증되지 않게 한다
  loginAccessSecret: string;
  loginRefreshSecret: string;
  oauthAccessTokenExpiresIn: string;
  oauthRefreshTokenExpiresIn: string;
  issuer: string;
  // 메일 발송(SMTP). 없으면 개발 환경에서는 인증 링크를 로그로만 남긴다.
  smtpHost?: string;
  smtpPort?: string;
  smtpUser?: string;
  smtpPass?: string;
  mailFrom?: string;
};
