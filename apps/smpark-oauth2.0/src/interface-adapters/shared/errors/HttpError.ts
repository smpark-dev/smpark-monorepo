/**
 * HTTP 계층(DTO, 컨트롤러, 미들웨어)이 던지는 에러.
 * 이 계층은 원래 HTTP를 아는 곳이므로 상태 코드를 직접 정한다.
 * 도메인/유스케이스에서는 쓰지 않는다(DomainError 사용).
 */
import type { OAuthErrorCode } from '@domain/shared/errors/DomainError';

export class HttpError extends Error {
  public readonly status: number;

  public readonly oauthError?: OAuthErrorCode;

  constructor(status: number, message: string, oauthError?: OAuthErrorCode) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
    this.oauthError = oauthError;
  }
}
