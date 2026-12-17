import { Request, Response, NextFunction } from 'express';

import { ERROR_MESSAGES } from '@constants/errorMessages';
import { DomainError, type DomainErrorKind } from '@domain/shared/errors/DomainError';
import { logger } from '@infrastructure/configs/winston';

// HTTP 계층 에러(HttpError)와 Express 내장 에러(body-parser 등)는 상태 코드를 status에 담는다
interface ErrorWithStatus extends Error {
  status?: number;
}

// 도메인 에러의 종류 → HTTP 상태 코드. 이 표가 도메인과 HTTP를 잇는 유일한 곳이다
const STATUS_BY_KIND: Record<DomainErrorKind, number> = {
  INVALID: 400,
  UNAUTHENTICATED: 401,
  FORBIDDEN: 403,
  CONFLICT: 409,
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

  if (req.headers['content-type']?.includes('application/json')) {
    return res.json({ message: clientMessage });
  }

  if (statusCode === 404) {
    return res.render('main/error', { code: 404, message: ERROR_MESSAGES.NOT_FOUND.PAGE });
  }

  if (statusCode === 400 || statusCode === 401) {
    return res.render('auth/login', { error: clientMessage, returnTo: req.originalUrl });
  }

  // 그 외 모든 경우(500대, 403, 409 등)도 반드시 응답을 보낸다
  return res.render('main/error', { code: statusCode, message: clientMessage });
};

export default errorHandlerMiddleware;
