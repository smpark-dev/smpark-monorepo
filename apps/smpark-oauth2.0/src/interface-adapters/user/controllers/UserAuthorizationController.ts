import { inject, injectable } from 'inversify';

import { UserAgreeScopeUpdaterRequestDTO } from '@adapters/user/dtos/UserAgreeScopeUpdaterRequestDTO';
import { CONSENT } from '@constants/consent';
import { ERROR_MESSAGES } from '@constants/errorMessages';
import { CustomError } from '@domain/shared/errors/CustomError';

import type { IUserAuthorizationController } from '@adapters/user/interfaces/controllers/IUserAuthorizationController';
import type { IUserAgreedScopeUpdaterUseCase } from '@application/user/interfaces/usecases/IUserAgreedScopeUpdaterUseCase';
import type { Request, Response, NextFunction } from 'express';

@injectable()
class UserAuthorizationController implements IUserAuthorizationController {
  constructor(
    @inject('IUserAgreedScopeUpdaterUseCase')
    public userAgreedScopeUpdaterUseCase: IUserAgreedScopeUpdaterUseCase,
  ) {}

  updateUserAgreedScope = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void | Response> => {
    try {
      const { scope: agreedScope, isUpdated } = req.session;

      const { consent } = req.body;

      // 명시적으로 '동의함'일 때만 진행한다. 그 외(거절, 빈 값)는 모두 거절로 처리한다.
      if (consent !== CONSENT.AGREE) {
        return this.denyConsent(req, res);
      }

      const id = req.userId;
      const scopeRequestDTO = new UserAgreeScopeUpdaterRequestDTO({ agreedScope, isUpdated, id });
      await this.userAgreedScopeUpdaterUseCase.execute(scopeRequestDTO);

      next();
    } catch (error) {
      next(error);
    }
  };

  /**
   * 동의 거절: OAuth 표준(RFC 6749 4.1.2.1)대로 앱의 redirect_uri로
   * error=access_denied와 state를 보낸다. 동의 범위 저장과 code 발급은 하지 않는다.
   */
  private denyConsent(req: Request, res: Response): void {
    const { redirect_uri: redirectUri, state } = req.session;

    if (!redirectUri) {
      throw new CustomError(400, ERROR_MESSAGES.VALIDATION.MISSING.REDIRECT_URI);
    }

    const denyUrl = new URL(redirectUri);
    denyUrl.searchParams.set('error', 'access_denied');
    if (state) {
      denyUrl.searchParams.set('state', state);
    }

    return res.redirect(denyUrl.toString());
  }
}

export default UserAuthorizationController;
