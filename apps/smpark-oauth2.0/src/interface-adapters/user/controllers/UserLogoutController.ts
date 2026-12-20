import { Request, Response, NextFunction } from 'express';
import { inject, injectable } from 'inversify';

import LogoutUserUseCase from '@application/user/usecases/LogoutUserUseCase';
import { COOKIE_NAMES } from '@constants/cookie';

import type { IUserLogoutController } from '@adapters/user/interfaces/controllers/IUserLogoutController';

@injectable()
class LogoutController implements IUserLogoutController {
  constructor(@inject(LogoutUserUseCase) private logoutUserUseCase: LogoutUserUseCase) {}

  userLogout = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      // 서버에 남은 로그인 refresh 토큰부터 지운다(쿠키만 지우면 복사된 쿠키로 다시 로그인될 수 있음)
      await this.logoutUserUseCase.execute(req.cookies?.[COOKIE_NAMES.AUTH]);
    } catch (error) {
      next(error);
      return;
    }

    req.session.destroy((error) => {
      if (error) {
        next(error);
        return;
      }

      res.clearCookie(COOKIE_NAMES.AUTH);
      res.clearCookie(COOKIE_NAMES.SESSION);

      res.redirect('/');
    });
  };
}

export default LogoutController;
