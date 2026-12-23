import type { NextFunction, Request, Response } from 'express';

export interface IChatSiteController {
  getSite(req: Request, res: Response, next: NextFunction): Promise<void>;
  checkManager(req: Request, res: Response, next: NextFunction): Promise<void>;
}
