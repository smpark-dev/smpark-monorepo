import { createHash, createPrivateKey, createPublicKey, generateKeyPairSync } from 'crypto';

import type { IAccessTokenKey } from '@domain/shared/interfaces/services/IEnvService';

// 배포 환경에서는 키가 꼭 있어야 한다. 개발·테스트에서는 없으면 임시 키를 만든다.
const DEPLOY_ENVS = ['production', 'staging'];
const MIN_RSA_BITS = 2048;

/**
 * kid(키 이름)를 공개키 내용으로 만든다(RFC 7638 JWK Thumbprint).
 * 같은 키면 언제 만들어도 같은 kid가 나오고, 키를 바꾸면 kid도 바뀐다.
 * 필수 항목(e, kty, n)만 이 순서로 JSON에 넣고 SHA-256을 base64url로 쓴다.
 */
const thumbprint = (jwk: { e: string; kty: string; n: string }): string =>
  createHash('sha256')
    .update(JSON.stringify({ e: jwk.e, kty: jwk.kty, n: jwk.n }))
    .digest('base64url');

// Secret에는 PEM을 base64로 한 줄로 만들어 넣는다(여러 줄이면 .env에서 줄바꿈이 깨지기 쉽다).
// 로컬 .env에 PEM 원문을 넣은 경우도 그대로 받는다.
const decodePem = (value: string): string =>
  value.trim().startsWith('-----BEGIN') ? value : Buffer.from(value, 'base64').toString('utf8');

const fromPem = (privateKeyPem: string): IAccessTokenKey => {
  let privateKey;
  try {
    privateKey = createPrivateKey(privateKeyPem);
  } catch {
    throw new Error('[config] OAUTH_ACCESS_PRIVATE_KEY를 RSA 개인키(PEM)로 읽을 수 없습니다');
  }
  const bits = privateKey.asymmetricKeyDetails?.modulusLength ?? 0;
  if (privateKey.asymmetricKeyType !== 'rsa' || bits < MIN_RSA_BITS) {
    throw new Error(
      `[config] OAUTH_ACCESS_PRIVATE_KEY는 ${MIN_RSA_BITS}비트 이상 RSA 키여야 합니다`,
    );
  }

  const publicKey = createPublicKey(privateKey);
  const { kty, n, e } = publicKey.export({ format: 'jwk' }) as {
    kty: string;
    n: string;
    e: string;
  };
  const keyId = thumbprint({ e, kty, n });
  return {
    privateKeyPem,
    keyId,
    // JWKS로 공개할 내용: 공개키(n, e)와 용도만. 개인키 정보는 넣지 않는다.
    publicJwk: { kty, n, e, kid: keyId, alg: 'RS256', use: 'sig' },
    publicKeyPem: publicKey.export({ format: 'pem', type: 'spki' }).toString(),
  };
};

/**
 * access 토큰 서명 키를 읽는다. 서버가 시작할 때 한 번만 부른다(env.ts).
 * 키 문제는 로그인할 때가 아니라 시작 단계에서 바로 알린다.
 */
export const loadAccessTokenKey = (value: string | undefined, nodeEnv: string): IAccessTokenKey => {
  if (value) {
    return fromPem(decodePem(value));
  }
  if (DEPLOY_ENVS.includes(nodeEnv)) {
    throw new Error(`[config] ${nodeEnv} 환경에 OAUTH_ACCESS_PRIVATE_KEY 설정이 없습니다`);
  }
  // 개발·테스트: 서버를 켤 때마다 새 키를 만든다(재시작하면 이전 access 토큰은 검증되지 않는다)
  const { privateKey } = generateKeyPairSync('rsa', { modulusLength: MIN_RSA_BITS });
  return fromPem(privateKey.export({ format: 'pem', type: 'pkcs8' }).toString());
};
