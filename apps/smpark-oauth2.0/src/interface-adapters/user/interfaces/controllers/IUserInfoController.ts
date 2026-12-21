import type { Request, Response } from 'express';

export interface IUserInfoController {
  getUserInfo(req: Request, res: Response): Promise<void>;
}
