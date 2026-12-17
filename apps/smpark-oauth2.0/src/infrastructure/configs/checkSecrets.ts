import type { EnvConfig } from '@dotenv/env';

// 비밀키 설정이 빠졌거나 잘못됐으면 서버 시작을 멈춘다(배포 환경에서만).
// 로그인할 때가 돼서야 오류가 나면 늦게 알게 되므로, 시작 단계에서 바로 알린다.
const DEPLOY_ENVS = ['production', 'staging'];

export const checkSecrets = (env: EnvConfig): void => {
  if (!DEPLOY_ENVS.includes(env.nodeEnv)) return;

  const required: Record<string, string | undefined> = {
    OAUTH_ACCESS_SECRET_KEY: env.oauthAccessSecret,
    OAUTH_REFRESH_SECRET_KEY: env.oauthRefreshSecret,
    LOGIN_ACCESS_SECRET_KEY: env.loginAccessSecret,
    LOGIN_REFRESH_SECRET_KEY: env.loginRefreshSecret,
  };
  const missing = Object.keys(required).filter((name) => !required[name]);
  if (missing.length > 0) {
    throw new Error(`[config] ${env.nodeEnv} 환경에 비밀키 설정이 없습니다: ${missing.join(', ')}`);
  }

  // 로그인 키가 OAuth 키와 같으면 키를 나눈 의미가 없다(로그인 토큰이 리소스 서버를 통과함)
  if (
    env.loginAccessSecret === env.oauthAccessSecret ||
    env.loginRefreshSecret === env.oauthRefreshSecret
  ) {
    throw new Error('[config] 로그인 비밀키는 OAuth 비밀키와 달라야 합니다');
  }
};
