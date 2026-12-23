import 'server-only';

import { createPrivateKey } from 'crypto';

import { SignJWT } from 'jose';

import type { JWT } from 'next-auth/jwt';

// 리소스 서버의 verifySpaceToken.ts, verifyAccessToken.ts와 같은 값이어야 한다
const ISSUER = 'smpark-space';
const AUDIENCE = 'smpark-resource';
const LIFETIME_SECONDS = 60;

/**
 * 구글·깃허브로 로그인한 사람임을 space가 증명하는 짧은 토큰.
 * 구글·깃허브의 토큰은 우리 리소스 서버가 확인할 수 없어, 로그인을 확인한 space가 대신 서명한다.
 * 브라우저에는 주지 않는다. 서명 키가 아직 없으면 undefined(그동안은 기기에 저장한다).
 * 이메일은 꼭 필요한 곳(claims)에만 적는다.
 */
export const signAccountToken = async (
  { provider, id }: JWT,
  claims: { email?: string } = {},
): Promise<string | undefined> => {
  const signingKey = process.env.STUDY_SIGNING_KEY;
  if (!signingKey) return undefined;

  // 번호가 빠진 채 서명하면 여러 사람이 같은 칸을 쓰게 된다
  if (!id) throw new Error('로그인 정보에 사용자 번호가 없습니다');

  const key = createPrivateKey({
    key: Buffer.from(signingKey, 'base64'),
    format: 'der',
    type: 'pkcs8',
  });
  // 시각을 두 번 읽으면 그사이 초가 바뀔 때 수명이 61초가 된다
  const now = Math.floor(Date.now() / 1000);
  return new SignJWT(claims)
    .setProtectedHeader({ alg: 'EdDSA' })
    .setIssuer(ISSUER)
    .setAudience(AUDIENCE)
    .setSubject(`${provider}:${id}`)
    .setIssuedAt(now)
    .setExpirationTime(now + LIFETIME_SECONDS)
    .sign(key);
};
