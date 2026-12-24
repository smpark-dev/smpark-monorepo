import { Request, Response, NextFunction } from 'express';
import { injectable, inject } from 'inversify';

import ResendVerificationEmailUseCase from '@application/user/usecases/ResendVerificationEmailUseCase';
import VerifyEmailUseCase from '@application/user/usecases/VerifyEmailUseCase';
import { ERROR_MESSAGES } from '@constants/errorMessages';
import { SIGNED_UP_WITHOUT_MAIL } from '@constants/messages';
import { DomainError } from '@domain/shared/errors/DomainError';
import { safeReturnTo } from '@utils/returnTo';

import type { IUserEmailVerificationController } from '@adapters/user/interfaces/controllers/IUserEmailVerificationController';

// 재발송 응답은 가입 여부나 발송 성공과 상관없이 항상 같다(계정 열거 방지).
// 발송이 실패했을 수도 있으므로 "보냈다"고 단정하지 않는다
const RESEND_MESSAGE =
  '가입된 이메일이고 아직 인증하지 않았다면 인증 메일이 도착합니다. 몇 분이 지나도 오지 않으면 다시 시도해 주세요.';

@injectable()
class UserEmailVerificationController implements IUserEmailVerificationController {
  constructor(
    @inject(VerifyEmailUseCase) private verifyEmailUseCase: VerifyEmailUseCase,
    @inject(ResendVerificationEmailUseCase)
    private resendVerificationEmailUseCase: ResendVerificationEmailUseCase,
  ) {}

  // GET /verify-email?token=... : 메일의 링크를 누르면 오는 곳
  verifyEmail = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const token = typeof req.query.token === 'string' ? req.query.token : undefined;
      await this.verifyEmailUseCase.execute(token);

      return res.render('auth/verify-email', {
        success: true,
        message: '이메일 인증이 완료되었습니다. 이제 로그인할 수 있습니다.',
      });
    } catch (error) {
      if (error instanceof DomainError && error.kind === 'INVALID') {
        // 잘못되거나 만료된 링크: 재발송 양식과 함께 안내한다
        return res.status(400).render('auth/verify-email', {
          success: false,
          message: ERROR_MESSAGES.EMAIL_VERIFICATION.INVALID_LINK,
        });
      }
      return next(error);
    }
  };

  // GET /verify-email/resend : 인증 메일 다시 받기 화면
  renderResendPage = (req: Request, res: Response): void => {
    // 주소에 적힌 글을 그대로 보여 주지 않고, 정해 둔 문구 가운데 고른다
    const message =
      req.query.reason === 'signup'
        ? SIGNED_UP_WITHOUT_MAIL
        : '가입한 이메일을 입력하면 인증 메일을 다시 보내 드립니다.';
    // 앱 로그인 화면에서 가입했으면 인증 뒤 그 화면으로 돌아갈 수 있게 한다(검사를 통과한 주소만)
    const returnTo = safeReturnTo(req.query.returnTo);
    res.render('auth/verify-email', { success: false, message, returnTo });
  };

  // POST /verify-email/resend : 인증 메일 다시 받기 (form 또는 JSON)
  resendEmail = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void | Response> => {
    try {
      await this.resendVerificationEmailUseCase.execute(req.body?.email);

      if (req.headers['content-type']?.includes('application/json')) {
        return res.status(200).json({ message: RESEND_MESSAGE });
      }
      return res.render('auth/verify-email', {
        success: false,
        message: RESEND_MESSAGE,
        returnTo: safeReturnTo(req.body?.returnTo),
      });
    } catch (error) {
      return next(error);
    }
  };
}

export default UserEmailVerificationController;
