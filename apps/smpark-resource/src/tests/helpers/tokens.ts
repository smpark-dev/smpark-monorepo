import { createLocalJWKSet, exportJWK, generateKeyPair, SignJWT } from 'jose';

import { createValidateToken } from '@middleware/validateToken';
import { createAccessTokenVerifier } from '@services/verifyAccessToken';
import { createChatAlertVerifier } from '@services/verifyChatAlert';
import { createChatTicketVerifier } from '@services/verifyChatTicket';

/**
 * 테스트용 "가짜 인증 서버": RSA 키를 만들고, 그 공개키로 JWKS를 흉내 낸다.
 * sign()은 인증 서버가 발급하는 access 토큰과 같은 모양의 토큰을 만든다.
 */
export const ISSUER = 'https://auth.example.test';
export const KID = 'test-kid';

export type SignOptions = {
  key?: CryptoKey;
  kid?: string;
  iss?: string;
  aud?: string;
  sub?: string;
  exp?: string | number;
};

export const createTestIssuer = async () => {
  const pair = await generateKeyPair('RS256');
  const jwk = { ...(await exportJWK(pair.publicKey)), kid: KID, alg: 'RS256', use: 'sig' };
  const validateToken = createValidateToken(
    createAccessTokenVerifier(createLocalJWKSet({ keys: [jwk] }), ISSUER),
  );

  // 기본값은 정상 토큰. 테스트에서 하나씩 바꿔 본다
  const sign = (claims: Record<string, unknown> = {}, options: SignOptions = {}) => {
    const {
      key = pair.privateKey,
      kid = KID,
      iss = ISSUER,
      aud = 'smpark-resource',
      sub = 'user-1',
      exp = '5m',
    } = options;
    const jwt = new SignJWT({ scope: { id: true }, ...claims })
      .setProtectedHeader({ alg: 'RS256', kid })
      .setSubject(sub)
      .setIssuer(iss)
      .setExpirationTime(exp);
    if (aud) jwt.setAudience(aud);
    return jwt.sign(key);
  };

  const verifyTicket = createChatTicketVerifier(createLocalJWKSet({ keys: [jwk] }), ISSUER);

  const verifyAlert = createChatAlertVerifier(createLocalJWKSet({ keys: [jwk] }), ISSUER);

  return { verifyAlert, verifyTicket, publicKey: pair.publicKey, validateToken, sign };
};
