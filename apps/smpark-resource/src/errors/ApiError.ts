/**
 * API 오류: 상태 코드 + 표준 오류 코드(error) + 설명
 * 서비스·핸들러는 이 오류를 던지기만 하고, 응답 모양은 errorHandler 한 곳에서 만든다.
 */
export type ApiErrorCode =
  | 'invalid_request'
  | 'invalid_token'
  | 'insufficient_scope'
  | 'not_found'
  | 'server_error';

export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: ApiErrorCode,
    message: string,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}
