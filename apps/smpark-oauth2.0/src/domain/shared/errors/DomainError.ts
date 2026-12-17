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
  | 'CONFLICT'; // 이미 있는 것과 충돌(중복 가입 등)

export class DomainError extends Error {
  public readonly kind: DomainErrorKind;

  constructor(kind: DomainErrorKind, message: string) {
    super(message);
    this.name = 'DomainError';
    this.kind = kind;
  }
}
