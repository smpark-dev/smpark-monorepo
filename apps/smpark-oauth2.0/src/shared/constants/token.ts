export const REISSUE_STATE = {
  FAIL: 'fail',
  PASS: 'pass',
  UPDATE: 'update',
} as const;

// 로그인 토큰(smpark-auth 쿠키)의 용도 표시(aud).
// 외부 앱용 OAuth access token은 aud가 앱의 client_id라서, 이 값으로 둘을 구분한다.
export const LOGIN_TOKEN_AUDIENCE = 'smpark-oauth2.0:login';
