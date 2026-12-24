import { Request, Response, NextFunction } from 'express';

import { ERROR_MESSAGES } from '@constants/errorMessages';
import {
  DomainError,
  type DomainErrorKind,
  type OAuthErrorCode,
} from '@domain/shared/errors/DomainError';
import { logger } from '@infrastructure/configs/winston';

// HTTP 계층 에러(HttpError)와 Express 내장 에러(body-parser 등)는 상태 코드를 status에 담는다
interface ErrorWithStatus extends Error {
  status?: number;
  oauthError?: OAuthErrorCode;
}

// 토큰 요청에서 오류 코드를 따로 정하지 않은 오류는 상태 코드로 정한다(RFC 6749 5.2)
const defaultOAuthError = (statusCode: number): OAuthErrorCode => {
  if (statusCode === 401) {
    return 'invalid_client';
  }
  return statusCode >= 500 ? 'server_error' : 'invalid_request';
};

// 도메인 에러의 종류 → HTTP 상태 코드. 이 표가 도메인과 HTTP를 잇는 유일한 곳이다
const STATUS_BY_KIND: Record<DomainErrorKind, number> = {
  INVALID: 400,
  UNAUTHENTICATED: 401,
  FORBIDDEN: 403,
  CONFLICT: 409,
  TOO_MANY_ATTEMPTS: 429,
};

// 상태 코드 정하기: 도메인 에러는 종류로 찾고, 나머지는 status를 읽고, 둘 다 없으면 500
const getStatusCode = (err: ErrorWithStatus): number => {
  if (err instanceof DomainError) {
    return STATUS_BY_KIND[err.kind];
  }
  return err.status || 500;
};

const errorHandlerMiddleware = (
  err: ErrorWithStatus,
  req: Request,
  res: Response,
  _next: NextFunction,
) => {
  const statusCode = getStatusCode(err);
  const isServerError = statusCode >= 500;

  // 서버 로그에는 실제 메시지를 남긴다
  logger.error(
    `[${new Date().toISOString()}] ${req.method} ${req.url} - ${statusCode} ${err.message}`,
  );

  // 응답에는 500대일 때 내부 메시지를 숨긴다(DB 주소 등 내부 정보가 새지 않도록)
  const clientMessage = isServerError
    ? ERROR_MESSAGES.SERVER.ISSUE
    : err.message || ERROR_MESSAGES.SERVER.ISSUE;

  res.status(statusCode);

  // 토큰 요청(/oauth/token)은 표준 오류 코드(error)를 함께 준다. 사람용 문구(message)는 그대로 둔다.
  // 토큰 요청은 폼 형식(NextAuth 등)으로도 오므로 content-type과 상관없이 JSON으로 답한다.
  if (res.locals.oauthTokenEndpoint) {
    const error = err.oauthError ?? defaultOAuthError(statusCode);
    if (error === 'invalid_client') {
      res.set('WWW-Authenticate', 'Basic realm="smpark"');
    }
    return res.json({ error, message: clientMessage });
  }

  if (req.headers['content-type']?.includes('application/json')) {
    return res.json({ message: clientMessage });
  }

  if (statusCode === 404) {
    return res.render('main/error', { code: 404, message: ERROR_MESSAGES.NOT_FOUND.PAGE });
  }

  // 화면 요청의 오류는 이유를 보여 주는 오류 화면으로 응답한다.
  // (예전에는 400/401이면 이유와 상관없이 로그인 화면을 보여 줬다. 등록되지 않은 앱 같은
  //  "로그인해도 해결되지 않는" 오류에서도 로그인 화면이 떠서, 다시 로그인해도 같은 곳을 맴돌았다.
  //  로그인이 필요한 경우는 AuthenticationMiddleware가 직접 로그인 화면으로 보낸다.)
  return res.render('main/error', { code: statusCode, message: clientMessage });
};

export default errorHandlerMiddleware;
