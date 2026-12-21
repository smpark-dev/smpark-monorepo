import { createRemoteJWKSet, jwtVerify } from 'jose';

import type { JWTPayload, JWTVerifyGetKey } from 'jose';

// 이 리소스 서버의 이름. 인증 서버는 access 토큰의 aud에 이 값을 넣는다(RFC 9068).
// 두 서버가 같은 값을 써야 한다(smpark-oauth2.0의 ACCESS_TOKEN_AUDIENCE).
export const ACCESS_TOKEN_AUDIENCE = 'smpark-resource';

export type AccessTokenPayload = JWTPayload & {
  sub: string;
  client_id?: string;
  scope?: Record<string, boolean>;
};

/**
 * access 토큰 검증기를 만든다.
 * - keys: 공개키 목록. 운영에서는 인증 서버의 JWKS 주소에서 받아 온다(createRemoteJWKSet).
 * - 서명 방식은 RS256만 받는다. 토큰 헤더의 alg를 믿지 않는다(HS256·none으로 바꾼 위조 토큰 차단).
 * - 발급자(iss)가 우리 인증 서버인지, 받을 서버(aud)가 이 리소스 서버인지, 만료(exp)·사용자(sub)가 있는지 확인한다.
 */
export const createAccessTokenVerifier =
  (keys: JWTVerifyGetKey, issuer: string) =>
  async (token: string): Promise<AccessTokenPayload> => {
    const { payload } = await jwtVerify(token, keys, {
      algorithms: ['RS256'],
      issuer,
      // 다른 용도·다른 서버용으로 발급된 토큰은 받지 않는다
      audience: ACCESS_TOKEN_AUDIENCE,
      requiredClaims: ['exp', 'sub', 'aud'],
    });
    return payload as AccessTokenPayload;
  };

// 인증 서버의 공개키 주소. 키는 캐시하고, 모르는 kid가 오면 다시 받아 온다(키 교체 대응)
export const remoteJwks = (jwksUri: string): JWTVerifyGetKey =>
  createRemoteJWKSet(new URL(jwksUri));
