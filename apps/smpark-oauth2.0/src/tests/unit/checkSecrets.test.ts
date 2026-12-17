import { checkSecrets } from '@infrastructure/configs/checkSecrets';

import type { EnvConfig } from '@dotenv/env';

const envWith = (overrides: Partial<EnvConfig>) =>
  ({
    nodeEnv: 'staging',
    oauthAccessSecret: 'oa',
    oauthRefreshSecret: 'or',
    loginAccessSecret: 'la',
    loginRefreshSecret: 'lr',
    ...overrides,
  }) as EnvConfig;

describe('비밀키 설정 확인(배포 환경)', () => {
  it('모두 있고 서로 다르면 통과한다', () => {
    expect(() => checkSecrets(envWith({}))).not.toThrow();
  });

  it('로그인 비밀키가 없으면 이름을 알려 주며 멈춘다', () => {
    expect(() => checkSecrets(envWith({ loginAccessSecret: '' }))).toThrow(
      'LOGIN_ACCESS_SECRET_KEY',
    );
  });

  it('로그인 비밀키가 OAuth 비밀키와 같으면 멈춘다', () => {
    expect(() => checkSecrets(envWith({ loginAccessSecret: 'oa' }))).toThrow('달라야');
  });

  it('개발 환경에서는 확인하지 않는다', () => {
    expect(() =>
      checkSecrets(envWith({ nodeEnv: 'development', loginAccessSecret: '' })),
    ).not.toThrow();
  });
});
