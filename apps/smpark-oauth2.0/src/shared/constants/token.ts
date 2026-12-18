export const REISSUE_STATE = {
  FAIL: 'fail',
  PASS: 'pass',
  UPDATE: 'update',
} as const;

// 로그인 토큰(smpark-auth 쿠키)의 용도 표시(aud).
// 외부 앱용 OAuth access token은 aud가 앱의 client_id라서, 이 값으로 둘을 구분한다.
export const LOGIN_TOKEN_AUDIENCE = 'smpark-oauth2.0:login';

// refresh 토큰 재사용 유예 시간(초).
// 같은 refresh 토큰이 이 시간 안에 다시 오면 동시 요청(탭 여러 개, 재시도)으로 보고 허용한다.
// 이 시간이 지나 다시 오면 탈취로 보고 같은 로그인 묶음(family)의 토큰을 모두 폐기한다.
export const REFRESH_REUSE_GRACE_SECONDS = 10;
