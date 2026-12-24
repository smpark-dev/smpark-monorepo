import { Request, Response, NextFunction } from 'express';
import { inject, injectable } from 'inversify';

import CheckLoginTokenUseCase from '@application/token/usecases/CheckLoginTokenUseCase';
import { COOKIE_NAMES } from '@constants/cookie';
import { REISSUE_STATE } from '@constants/token';
import { safeReturnTo } from '@utils/returnTo';

import type { IAuthBlockMiddleware } from '@middleware/interfaces/routeMiddleware/IAuthBlockMiddleware';

@injectable()
class AuthBlockMiddleware implements IAuthBlockMiddleware {
  constructor(
    @inject(CheckLoginTokenUseCase) private checkLoginTokenUseCase: CheckLoginTokenUseCase,
  ) {}

  handle = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const accessToken = req.cookies[COOKIE_NAMES.AUTH];

    if (!accessToken) {
      return next();
    }

    try {
      const reissueResult = await this.checkLoginTokenUseCase.execute(accessToken);
      if (
        reissueResult.state === REISSUE_STATE.PASS ||
        reissueResult.state === REISSUE_STATE.UPDATE
      ) {
        // 다른 탭에서 이미 로그인했어도 가려던 곳으로 보낸다
        const redirect =
          safeReturnTo(req.body?.returnTo ?? req.query.returnTo) ?? '/oauth/register';
        // 화면 스크립트(fetch)의 JSON 요청에 302를 주면 fetch가 리다이렉트를 따라가 HTML을 받고,
        // JSON으로 읽다가 실패한다("Unexpected token '<'"). 그래서 JSON으로 갈 곳을 알려 준다.
        if (req.headers['content-type']?.includes('application/json')) {
          res.status(200).json({ message: '이미 로그인되어 있습니다.', redirect });
          return;
        }
        return res.redirect(redirect);
      }

      res.clearCookie(COOKIE_NAMES.AUTH);
      res.clearCookie(COOKIE_NAMES.SESSION);
      return next();
    } catch {
      res.clearCookie(COOKIE_NAMES.AUTH);
      res.clearCookie(COOKIE_NAMES.SESSION);
      return next();
    }
  };
}

export default AuthBlockMiddleware;
