import { Request, Response, NextFunction } from 'express';

import { ERROR_MESSAGES } from '@constants/errorMessages';
import { CustomError } from '@domain/shared/errors/CustomError';
import { logger } from '@infrastructure/configs/winston';

interface HttpError extends Error {
  status?: number;
}

// 상태 코드 꺼내기: 우리 에러(CustomError)는 code에, Express 내장 에러(body-parser 등)는 status에 담겨 있다
const getStatusCode = (err: HttpError): number => {
  if (err instanceof CustomError) {
    return err.code;
  }
  return err.status || 500;
};

const errorHandlerMiddleware = (
  err: HttpError,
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
