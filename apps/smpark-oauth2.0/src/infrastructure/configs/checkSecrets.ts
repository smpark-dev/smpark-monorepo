import type { EnvConfig } from '@dotenv/env';

// 비밀키 설정이 빠졌거나 잘못됐으면 서버 시작을 멈춘다(배포 환경에서만).
// 로그인할 때가 돼서야 오류가 나면 늦게 알게 되므로, 시작 단계에서 바로 알린다.
// access 토큰 개인키(OAUTH_ACCESS_PRIVATE_KEY)는 env.ts에서 읽을 때 따로 확인한다(accessTokenKey.ts).
const DEPLOY_ENVS = ['production', 'staging'];

export const checkSecrets = (env: EnvConfig): void => {
  if (!DEPLOY_ENVS.includes(env.nodeEnv)) return;

  const required: Record<string, string | undefined> = {
    OAUTH_REFRESH_SECRET_KEY: env.oauthRefreshSecret,
    LOGIN_ACCESS_SECRET_KEY: env.loginAccessSecret,
    LOGIN_REFRESH_SECRET_KEY: env.loginRefreshSecret,
  };
  const missing = Object.keys(required).filter((name) => !required[name]);
  if (missing.length > 0) {
    throw new Error(`[config] ${env.nodeEnv} 환경에 비밀키 설정이 없습니다: ${missing.join(', ')}`);
  }

  // 로그인 refresh 키가 OAuth refresh 키와 같으면 서로의 토큰이 검증된다.
  // (access 토큰은 RS256 개인키로 서명하므로 로그인 access 키와 겹칠 수 없다)
  if (env.loginRefreshSecret === env.oauthRefreshSecret) {
    throw new Error('[config] 로그인 비밀키는 OAuth 비밀키와 달라야 합니다');
  }
};
