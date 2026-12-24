/**
 * 도메인/유스케이스가 던지는 에러.
 * "무슨 종류의 실패인지"만 담고, HTTP 상태 코드는 모른다.
 * 숫자로 바꾸는 일은 에러 처리 미들웨어(errorHandlerMiddleware)가 한다.
 *
 * 서버 내부 실패(DB 저장 실패 등)는 이 에러가 아니라 일반 Error로 던진다 → 500
 */
export type DomainErrorKind =
  | 'INVALID' // 입력이 규칙에 맞지 않음
  | 'UNAUTHENTICATED' // 누구인지 확인되지 않음(로그인/자격 증명 실패)
  | 'FORBIDDEN' // 누구인지는 알지만 허용되지 않음
  | 'CONFLICT' // 이미 있는 것과 충돌(중복 가입 등)
  | 'TOO_MANY_ATTEMPTS'; // 시도가 너무 많아 잠시 막음(로그인 실패 제한 등)

/**
 * OAuth 토큰 요청 실패 때 응답에 넣는 표준 오류 코드(RFC 6749 5.2).
 * 앱(NextAuth 등)은 사람용 메시지가 아니라 이 값을 보고 실패 이유를 판단한다.
 */
export type OAuthErrorCode =
  | 'invalid_request' // 요청 형식이 잘못됨(필수 값 없음 등)
  | 'invalid_client' // 앱 인증 실패(client_id·secret)
  | 'invalid_grant' // code·refresh 토큰이 잘못됨(없음, 만료, 다른 앱 것, 재사용, PKCE 불일치)
  | 'unsupported_grant_type' // 지원하지 않는 grant_type
  | 'unsupported_token_type' // 폐기할 수 없는 종류의 토큰(RFC 7009 2.2.1)
  | 'server_error';

export class DomainError extends Error {
  public readonly kind: DomainErrorKind;

  public readonly oauthError?: OAuthErrorCode;

  constructor(kind: DomainErrorKind, message: string, oauthError?: OAuthErrorCode) {
    super(message);
    this.name = 'DomainError';
    this.kind = kind;
    this.oauthError = oauthError;
  }
}
