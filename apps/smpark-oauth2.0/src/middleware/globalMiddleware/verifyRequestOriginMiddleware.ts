import { Request, Response, NextFunction } from 'express';

import { HttpError } from '@adapters/shared/errors/HttpError';
import { ERROR_MESSAGES } from '@constants/errorMessages';

// 데이터를 바꾸지 않는 요청. 링크로 들어오는 화면 이동(인가 요청 등)이 여기에 든다
const SAFE_METHODS = ['GET', 'HEAD', 'OPTIONS'];

// 쿠키가 아니라 client_secret으로 앱을 확인하는 주소. 브라우저가 저절로 붙이는 인증이 없어 CSRF 대상이 아니다
const COOKIELESS_PATHS = ['/oauth/token', '/oauth/revoke'];

const isSameHost = (origin: string, host?: string): boolean => {
  // 'null'(출처를 감춘 요청)처럼 주소가 아닌 값은 false
  if (!URL.canParse(origin)) {
    return false;
  }
  return new URL(origin).host === host;
};

const isFromOwnPage = (req: Request): boolean => {
  // 1. 요즘 브라우저: 어디서 시작된 요청인지 브라우저가 직접 적어 준다(스크립트로 못 고침).
  //    same-site(다른 하위 도메인)도 거절한다. SameSite 쿠키가 막지 못하는 틈이 바로 여기다.
  //    none은 다른 페이지가 시킨 것이 아니라 사용자가 직접 연 요청이다.
  const fetchSite = req.get('Sec-Fetch-Site');
  if (fetchSite) {
    return fetchSite === 'same-origin' || fetchSite === 'none';
  }

  // 2. 이 헤더가 없는 옛 브라우저나 http 주소: Origin의 호스트를 지금 서버의 호스트와 견준다.
  //    앞단(터널)에서 https가 풀려 들어오므로 스킴은 견주지 않는다.
  const origin = req.get('Origin');
  if (origin) {
    return isSameHost(origin, req.get('Host'));
  }

  // 3. 둘 다 없으면 브라우저가 아니다(서버끼리의 호출, curl). 남의 쿠키가 저절로 붙을 일이 없다.
  return true;
};

/**
 * CSRF 방어: 데이터를 바꾸는 요청은 이 서버의 화면에서 시작된 것만 받는다.
 * 쿠키의 SameSite=Lax와 함께 쓰는 두 번째 방어선이다.
 */
const verifyRequestOriginMiddleware = (req: Request, _res: Response, next: NextFunction): void => {
  if (
    SAFE_METHODS.includes(req.method) ||
    COOKIELESS_PATHS.includes(req.path) ||
    isFromOwnPage(req)
  ) {
    return next();
  }

  return next(new HttpError(403, ERROR_MESSAGES.REQUEST_ORIGIN.FORBIDDEN));
};

export default verifyRequestOriginMiddleware;
