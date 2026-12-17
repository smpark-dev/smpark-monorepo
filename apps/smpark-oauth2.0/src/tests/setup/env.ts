/**
 * 테스트 전용 환경 변수. jest의 setupFiles로 각 테스트 파일보다 먼저 실행된다.
 *
 * - env.ts는 import되는 순간 process.env를 읽는다. 그래서 여기서 먼저 채워 둔다.
 * - dotenv는 이미 있는 값을 덮어쓰지 않으므로, 로컬의 .env.development가 있어도 아래 값이 우선한다.
 * - 값은 모두 테스트용 가짜 값이다. 실제 비밀 값을 넣지 않는다.
 * - MongoDB 주소는 테스트마다 새로 띄우는 메모리 DB 주소를 testServer에서 직접 넘기므로 여기서는 쓰지 않는다.
 */
Object.assign(process.env, {
  // views/로그 경로가 nodeEnv === 'development'일 때 소스 폴더 기준으로 잡힌다.
  // 세션 쿠키의 secure 옵션도 development에서만 꺼지므로(HTTP 테스트 가능) development로 맞춘다.
  NODE_ENV: 'development',
  APP_PORT: '0',
  REDIS_URL: 'redis://not-used-in-tests',
  LOGIN_COOKIE_EXPIRES_IN: '3600',
  MONGO_DATABASE_URI: 'mongodb://not-used-in-tests',
  MONGO_DATABASE_NAME: 'oauth-test',
  MONGO_DATABASE_SESSION_COLLECTION: 'sessions',
  MONGO_DATABASE_SESSION_KEY: 'test-session-key',
  MONGO_DATABASE_USER: '',
  MONGO_DATABASE_PASSWORD: '',
  OAUTH_CODE_EXPIRES_IN: '600',
  OAUTH_ACCESS_SECRET_KEY: 'test-access-secret',
  OAUTH_ACCESS_TOKEN_EXPIRES_IN: '3600',
  OAUTH_REFRESH_SECRET_KEY: 'test-refresh-secret',
  OAUTH_REFRESH_TOKEN_EXPIRES_IN: '86400',
  LOGIN_ACCESS_SECRET_KEY: 'test-login-access-secret',
  LOGIN_REFRESH_SECRET_KEY: 'test-login-refresh-secret',
  OAUTH_ISSUER: 'http://localhost',
});
