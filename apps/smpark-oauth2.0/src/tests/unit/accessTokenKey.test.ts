import { generateKeyPairSync } from 'crypto';

import { loadAccessTokenKey } from '@infrastructure/configs/accessTokenKey';

const pemOf = (bits: number): string =>
  generateKeyPairSync('rsa', { modulusLength: bits })
    .privateKey.export({ format: 'pem', type: 'pkcs8' })
    .toString();

describe('access 토큰 서명 키 읽기', () => {
  const pem = pemOf(2048);
  const base64 = Buffer.from(pem).toString('base64');

  it('base64로 한 줄로 만든 PEM을 읽고, 같은 키면 kid가 항상 같다', () => {
    const a = loadAccessTokenKey(base64, 'staging');
    const b = loadAccessTokenKey(pem, 'staging'); // PEM 원문도 받는다
    expect(a.keyId).toBe(b.keyId);
    expect(a.publicJwk).toMatchObject({ kty: 'RSA', alg: 'RS256', kid: a.keyId });
    expect(a.publicJwk.d).toBeUndefined();
  });

  it('배포 환경에서 키가 없으면 이름을 알려 주며 멈춘다', () => {
    expect(() => loadAccessTokenKey(undefined, 'staging')).toThrow('OAUTH_ACCESS_PRIVATE_KEY');
  });

  it('키 형식이 틀리면 멈춘다', () => {
    expect(() => loadAccessTokenKey('not-a-key', 'staging')).toThrow('읽을 수 없습니다');
  });

  it('2048비트보다 짧은 키는 받지 않는다', () => {
    expect(() => loadAccessTokenKey(pemOf(1024), 'staging')).toThrow('2048');
  });

  it('개발 환경에서 키가 없으면 임시 키를 만든다', () => {
    expect(loadAccessTokenKey(undefined, 'development').keyId).toBeTruthy();
  });
});
