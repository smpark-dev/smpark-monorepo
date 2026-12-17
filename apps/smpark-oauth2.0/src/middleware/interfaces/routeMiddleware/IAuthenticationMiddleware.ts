import { Request, Response, NextFunction } from 'express';

export interface IUser {
  id: string;
  name: string;
  email: string;
  password: string;
}

export interface IAuthenticationMiddleware {
  handle(req: Request, res: Response, next: NextFunction): void;
}
