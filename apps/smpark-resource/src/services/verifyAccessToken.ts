import { createRemoteJWKSet, jwtVerify } from 'jose';

import type { JWTPayload, JWTVerifyGetKey } from 'jose';

export type AccessTokenPayload = JWTPayload & {
  sub: string;
  scope?: Record<string, boolean>;
};

/**
 * access 토큰 검증기를 만든다.
 * - keys: 공개키 목록. 운영에서는 인증 서버의 JWKS 주소에서 받아 온다(createRemoteJWKSet).
 * - 서명 방식은 RS256만 받는다. 토큰 헤더의 alg를 믿지 않는다(HS256·none으로 바꾼 위조 토큰 차단).
 * - 발급자(iss)가 우리 인증 서버인지, 만료(exp)·사용자(sub)·앱(aud)이 있는지 확인한다.
 */
export const createAccessTokenVerifier =
  (keys: JWTVerifyGetKey, issuer: string) =>
  async (token: string): Promise<AccessTokenPayload> => {
    const { payload } = await jwtVerify(token, keys, {
      algorithms: ['RS256'],
      issuer,
      requiredClaims: ['exp', 'sub', 'aud'],
    });
    return payload as AccessTokenPayload;
  };

// 인증 서버의 공개키 주소. 키는 캐시하고, 모르는 kid가 오면 다시 받아 온다(키 교체 대응)
export const remoteJwks = (jwksUri: string): JWTVerifyGetKey =>
  createRemoteJWKSet(new URL(jwksUri));
