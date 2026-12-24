import type { NextFunction, Request, Response } from 'express';

export interface IChatSiteController {
  getSite(req: Request, res: Response, next: NextFunction): Promise<void>;
  verifyLogin(req: Request, res: Response, next: NextFunction): Promise<void>;
  login(req: Request, res: Response, next: NextFunction): Promise<void>;
  checkManager(req: Request, res: Response, next: NextFunction): Promise<void>;
}
