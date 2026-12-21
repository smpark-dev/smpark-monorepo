import type { Request, Response } from 'express';

export interface IJwksController {
  getJwks(req: Request, res: Response): void;
}
