import crypto from 'crypto';

/**
 * 테스트용 PKCE 값(RFC 7636). 인가 요청에는 challenge를, 토큰 요청에는 verifier를 보낸다.
 * 실제 앱은 로그인할 때마다 새 verifier를 만든다. 테스트는 같은 값을 써도 결과가 같다.
 */
export const PKCE_VERIFIER = 'test-code-verifier-0123456789-abcdefghijklmnopqrstuvwxyz';

export const PKCE_PARAMS = {
  code_challenge: crypto.createHash('sha256').update(PKCE_VERIFIER).digest('base64url'),
  code_challenge_method: 'S256',
};
