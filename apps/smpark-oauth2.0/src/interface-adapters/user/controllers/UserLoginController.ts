import { Request, Response, NextFunction } from 'express';
import { injectable, inject } from 'inversify';

import { UserLoginRequestDTO } from '@adapters/user/dtos/UserLoginRequestDTO';
import LoginUserUseCase from '@application/user/usecases/LoginUserUseCase';
import { TYPES } from '@constants/di';
import { safeReturnTo } from '@utils/returnTo';
import { authSerialize } from '@utils/serialize';

import type { ICookieHandler } from '@adapters/shared/handlers/ICookieHandler';
import type { IUserLoginController } from '@adapters/user/interfaces/controllers/IUserLoginController';

@injectable()
class LoginController implements IUserLoginController {
  constructor(
    @inject(TYPES.ICookieHandler) private cookieHandler: ICookieHandler,
    @inject(LoginUserUseCase) private loginUserUseCase: LoginUserUseCase,
  ) {}

  renderLoginPage = (req: Request, res: Response): void => {
    if (req.userId) {
      res.redirect('/oauth/register');
    } else {
      res.render('auth/login', { returnTo: safeReturnTo(req.query.returnTo) });
    }
  };

  userLogin = async (req: Request, res: Response, next: NextFunction): Promise<void | Response> => {
    try {
      const { returnTo } = req.body;
      const loginRequest = new UserLoginRequestDTO(req.body);
      const { accessToken, userId } = await this.loginUserUseCase.execute(loginRequest, {
        ip: req.ip,
      });

      this.cookieHandler.setCookie(res, {
        name: 'smpark-auth',
        value: accessToken,
      });

      req.body = authSerialize(req.body, ['password']);

      req.userId = userId;

      return res.status(200).send({
        message: '로그인 성공',
        redirect: safeReturnTo(returnTo) ?? '/oauth/register',
      });
    } catch (error) {
      return next(error);
    }
  };

  authorizeUserLogin = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void | Response> => {
    const {
      id,
      password,
      client_id,
      redirect_uri,
      state,
      scope,
      response_type,
      code_challenge,
      code_challenge_method,
    } = req.body;

    try {
      const loginRequest = new UserLoginRequestDTO({ id, password, client_id, redirect_uri });
      const { accessToken, userId } = await this.loginUserUseCase.execute(loginRequest, {
        ip: req.ip,
      });

      this.cookieHandler.setCookie(res, {
        name: 'smpark-auth',
        value: accessToken,
      });

      req.body = authSerialize(req.body, ['password']);

      req.userId = userId;

      // 로그인 후 같은 인가 요청을 다시 보낸다. PKCE 값도 그대로 넘겨야 code에 묶인다.
      // URLSearchParams로 만들어 값에 &, ?, 공백이 있어도 주소가 깨지지 않게 한다.
      const query = new URLSearchParams({
        client_id,
        redirect_uri,
        state,
        scope,
        response_type,
        code_challenge,
        code_challenge_method,
      });
      return res.status(200).send({
        message: '로그인 성공',
        redirect: `/oauth/authorize?${query}`,
      });
    } catch (error) {
      return next(error);
    }
  };
}

export default LoginController;
