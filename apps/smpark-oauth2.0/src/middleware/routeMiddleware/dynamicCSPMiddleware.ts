import { Request, Response, NextFunction } from 'express';
import helmet from 'helmet';

import { HttpError } from '@adapters/shared/errors/HttpError';
import { ERROR_MESSAGES } from '@constants/errorMessages';

const dynamicCSPMiddleware = (req: Request, res: Response, next: NextFunction): void => {
  // 앱 검증(verifyOauthRequest)이 넘겨준 앱 홈 주소
  const { addressUri } = res.locals;

  if (!addressUri) {
    return next(new HttpError(401, ERROR_MESSAGES.VALIDATION.MISSING.ADDRESS_URI));
  }

  const directives = helmet.contentSecurityPolicy.getDefaultDirectives();
  directives['form-action'] = ["'self'", addressUri];
  directives['script-src'] = ["'self'", addressUri];
  directives['connect-src'] = ["'self'", addressUri];
  directives['frame-ancestors'] = ["'none'"];

  helmet.contentSecurityPolicy({
    directives,
  })(req, res, next);
};

export default dynamicCSPMiddleware;
