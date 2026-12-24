import { Request, Response, NextFunction } from 'express';
import { inject, injectable } from 'inversify';

import { HttpError } from '@adapters/shared/errors/HttpError';
import CheckLoginTokenUseCase from '@application/token/usecases/CheckLoginTokenUseCase';
import { COOKIE_NAMES } from '@constants/cookie';
import { TYPES } from '@constants/di';
import { ERROR_MESSAGES } from '@constants/errorMessages';
import { PATHS } from '@constants/path';
import { REISSUE_STATE } from '@constants/token';

import type { ICookieHandler } from '@adapters/shared/handlers/ICookieHandler';
import type { IAuthenticationMiddleware } from '@middleware/interfaces/routeMiddleware/IAuthenticationMiddleware';

@injectable()
class AuthenticationMiddleware implements IAuthenticationMiddleware {
  constructor(
    @inject(CheckLoginTokenUseCase) private checkLoginTokenUseCase: CheckLoginTokenUseCase,
    @inject(TYPES.ICookieHandler) private cookieHandler: ICookieHandler,
  ) {}

  handle = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const accessToken = req.cookies[COOKIE_NAMES.AUTH];

      if (!accessToken) {
        return this.handleUnauthenticatedUser(req, res, next);
      }

      return await this.handleTokenReissue(req, res, next, accessToken);
    } catch (error) {
      return next(error);
    }
  };

  private async handleTokenReissue(
    req: Request,
    res: Response,
    next: NextFunction,
    accessToken: string,
  ): Promise<void> {
    const reissueResult = await this.checkLoginTokenUseCase.execute(accessToken);
    switch (reissueResult.state) {
      case REISSUE_STATE.PASS:
        return this.handleTokenPass(req, next, reissueResult.data);

      case REISSUE_STATE.UPDATE:
        return this.handleTokenUpdate(req, res, next, reissueResult.data);

      case REISSUE_STATE.FAIL:
        return this.handleUnauthenticatedUser(req, res, next);
      default:
        throw new HttpError(500, ERROR_MESSAGES.SERVER.ISSUE);
    }
  }

  private handleTokenPass(
    req: Request,
    next: NextFunction,
    data: { accessToken: string; userId: string } | null,
  ) {
    if (!data) {
      throw new HttpError(500, ERROR_MESSAGES.SERVER.ISSUE);
    }

    req.userId = data.userId;
    return next();
  }

  private handleTokenUpdate(
    req: Request,
    res: Response,
    next: NextFunction,
    data: { accessToken: string; userId: string } | null,
  ): void {
    if (!data) {
      throw new HttpError(500, ERROR_MESSAGES.SERVER.ISSUE);
    }

    this.cookieHandler.setCookie(res, {
      name: COOKIE_NAMES.AUTH,
      value: data.accessToken,
    });

    req.userId = data.userId;
    return next();
  }

  private handleUnauthenticatedUser(req: Request, res: Response, next: NextFunction): void {
    req.session.destroy((error) => {
      if (error) {
        return next(error);
      }

      this.clearAuthCookies(res);
      return this.redirectToLogin(req, res);
    });
  }

  private clearAuthCookies(res: Response): void {
    res.clearCookie(COOKIE_NAMES.AUTH);
    res.clearCookie(COOKIE_NAMES.SESSION);
  }

  private redirectToLogin(req: Request, res: Response): void {
    // 채팅 로그인은 앱의 인가 요청이 아니다. 평소의 로그인 화면을 쓰고 이 주소로 돌아온다
    if (req.originalUrl.startsWith(PATHS.OAUTH.CHAT_LOGIN)) {
      return res.redirect(`${PATHS.AUTH.LOGIN}?returnTo=${encodeURIComponent(req.originalUrl)}`);
    }
    const isOAuthRequest = this.isOAuthRequest(req);

    if (isOAuthRequest) {
      return res.render(PATHS.OAUTH.LOGIN, {
        ...req.query,
        // 회원가입 뒤 이 인가 요청(앱 로그인 화면)으로 돌아올 수 있게 지금 주소를 넘긴다
        signupUrl: `/register?returnTo=${encodeURIComponent(req.originalUrl)}`,
        cancelUrl: this.buildCancelUrl(req),
      });
    }

    return res.redirect(PATHS.AUTH.LOGIN);
  }

  /**
   * "취소하고 앱으로 돌아가기" 주소: 앱의 redirect_uri로 error=access_denied와 state를 보낸다
   * (RFC 6749 4.1.2.1, 동의 화면의 "동의안함"과 같은 처리).
   * redirect_uri는 이 요청에서 앱 검증(verifyOauthRequest)을 이미 통과한 값이다(등록한 주소와 정확히 같음).
   */
  private buildCancelUrl(req: Request): string | undefined {
    const { redirect_uri: redirectUri, state } = req.query;
    if (typeof redirectUri !== 'string') {
      return undefined;
    }
    try {
      const url = new URL(redirectUri);
      url.searchParams.set('error', 'access_denied');
      if (typeof state === 'string' && state) {
        url.searchParams.set('state', state);
      }
      return url.toString();
    } catch {
      return undefined;
    }
  }

  private isOAuthRequest(req: Request): boolean {
    return req.originalUrl.startsWith(PATHS.OAUTH.PREFIX) && Object.keys(req.query).length > 0;
  }
}

export default AuthenticationMiddleware;
