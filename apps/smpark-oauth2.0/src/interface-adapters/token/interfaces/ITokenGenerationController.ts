import { Request, Response, NextFunction } from 'express';

export interface ITokenGenerationController {
  issueToken(req: Request, res: Response, next: NextFunction): Promise<void | Response>;
  revokeToken(req: Request, res: Response, next: NextFunction): Promise<void>;
}
