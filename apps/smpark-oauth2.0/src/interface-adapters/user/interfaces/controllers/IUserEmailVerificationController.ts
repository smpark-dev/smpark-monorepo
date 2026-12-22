import { Request, Response, NextFunction } from 'express';

export interface IUserEmailVerificationController {
  verifyEmail(req: Request, res: Response, next: NextFunction): Promise<void>;
  renderResendPage(req: Request, res: Response): void;
  resendEmail(req: Request, res: Response, next: NextFunction): Promise<void | Response>;
}
