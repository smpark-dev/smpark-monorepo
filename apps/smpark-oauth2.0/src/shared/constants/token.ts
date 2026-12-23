export const REISSUE_STATE = {
  FAIL: 'fail',
  PASS: 'pass',
  UPDATE: 'update',
} as const;

// 로그인 토큰(smpark-auth 쿠키)의 용도 표시(aud).
// 외부 앱용 OAuth 토큰과 이 값으로 구분한다.
export const LOGIN_TOKEN_AUDIENCE = 'smpark-oauth2.0:login';

// OAuth access 토큰을 받을 리소스 서버의 이름(aud). RFC 9068 방식:
// aud = "이 토큰을 받을 서버", 어느 앱에 준 토큰인지는 client_id 항목으로 따로 담는다.
// 리소스 서버(smpark-resource)는 aud가 이 값인지 확인한다(두 서버가 같은 값을 써야 함).
// staging·운영은 발급자(iss)로 구분하므로 환경마다 다를 필요가 없다.
export const ACCESS_TOKEN_AUDIENCE = 'smpark-resource';

// refresh 토큰 재사용 유예 시간(초).
// 같은 refresh 토큰이 이 시간 안에 다시 오면 동시 요청(탭 여러 개, 재시도)으로 보고 허용한다.
// 이 시간이 지나 다시 오면 탈취로 보고 같은 로그인 묶음(family)의 토큰을 모두 폐기한다.
export const REFRESH_REUSE_GRACE_SECONDS = 10;

// 채팅 관리자의 로그인 표(ticket)를 받을 곳. access 토큰과 섞어 쓸 수 없게 다른 이름을 쓴다.
// 리소스 서버의 CHAT_TICKET_AUDIENCE와 같은 값이어야 한다
export const CHAT_TICKET_AUDIENCE = 'smpark-chat-login';
export const CHAT_TICKET_SECONDS = 60;

// 이 서버가 채팅 서버에 답을 기다리는 대화를 물을 때 쓴다. 리소스 서버의 CHAT_ALERT_AUDIENCE와 같은 값이어야 한다
export const CHAT_ALERT_AUDIENCE = 'smpark-chat-alerts';
export const CHAT_ALERT_SECONDS = 60;
