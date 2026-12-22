import { createPublicKey } from 'crypto';
import { decodeJwt, jwtVerify } from 'jose';

import { ACCESS_TOKEN_AUDIENCE } from './verifyAccessToken';

import type { AccessTokenPayload } from './verifyAccessToken';

// space 서버가 서명한 증명서의 발급자 이름(smpark-space의 accountToken.ts와 같아야 한다)
export const SPACE_ISSUER = 'smpark-space';
// 인증 서버의 사용자 번호와 섞이지 않게 앞에 로그인한 곳을 붙인다
const EXTERNAL_SUB = /^(google|github):[A-Za-z0-9_-]{1,100}$/;

/**
 * 구글·깃허브로 로그인한 사람의 증명서 검증기.
 * 이 사람들은 우리 인증 서버의 토큰이 없어서, 로그인을 확인한 space 서버가 대신 서명한다.
 * space는 구글·깃허브 사용자만 증명할 수 있다. 인증 서버의 사용자라고 적은 증명서는 받지 않는다.
 * @param publicKey space 서명 키의 짝인 공개키(Ed25519, SPKI DER를 base64로 적은 것)
 */
export const createSpaceTokenVerifier = (publicKey: string) => {
  const key = createPublicKey({
    key: Buffer.from(publicKey, 'base64'),
    format: 'der',
    type: 'spki',
  });
  return async (token: string): Promise<AccessTokenPayload> => {
    const { payload } = await jwtVerify(token, key, {
      algorithms: ['EdDSA'],
      issuer: SPACE_ISSUER,
      audience: ACCESS_TOKEN_AUDIENCE,
      requiredClaims: ['exp', 'iat', 'sub'],
      // 요청마다 새로 만드는 증명서라 오래된 것은 받지 않는다
      maxTokenAge: '2m',
    });
    if (!EXTERNAL_SUB.test(payload.sub ?? '')) throw new Error('Unexpected subject');
    return payload as AccessTokenPayload;
  };
};

// 어느 검증기에 맡길지만 고른다. 아직 믿을 수 없는 값이고, 진짜인지는 검증기가 확인한다
export const claimsSpaceIssuer = (authorization = ''): boolean => {
  try {
    return decodeJwt(authorization.split(' ')[1] ?? '').iss === SPACE_ISSUER;
  } catch {
    return false;
  }
};
