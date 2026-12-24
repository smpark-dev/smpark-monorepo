import { inject, injectable } from 'inversify';

import GetUserInfoUseCase from '@application/user/usecases/GetUserInfoUseCase';

import type { IUserInfoController } from '@adapters/user/interfaces/controllers/IUserInfoController';
import type { Request, Response } from 'express';

/**
 * GET /oauth/userinfo: Authorization: Bearer <access 토큰>
 * 토큰 문제는 401 + WWW-Authenticate로 알린다(RFC 6750 3절). 사용자 정보는 캐시하지 않는다.
 */
@injectable()
class UserInfoController implements IUserInfoController {
  constructor(@inject(GetUserInfoUseCase) private getUserInfoUseCase: GetUserInfoUseCase) {}

  getUserInfo = async (req: Request, res: Response): Promise<void> => {
    res.set('Cache-Control', 'no-store');
    const [scheme, token] = (req.headers.authorization ?? '').split(' ');
    const bearer = scheme?.toLowerCase() === 'bearer' ? token : undefined;
    try {
      res.json(await this.getUserInfoUseCase.execute(bearer));
    } catch {
      const error = bearer ? 'invalid_token' : 'invalid_request';
      const description = bearer ? 'Invalid or expired token' : 'Authorization header is missing';
      res.set('WWW-Authenticate', `Bearer error="${error}", error_description="${description}"`);
      res.status(401).json({ error, error_description: description });
    }
  };
}

export default UserInfoController;
