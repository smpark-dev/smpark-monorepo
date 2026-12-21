import { Router, Request, Response } from 'express';

import auth from '@adapters/shared/routes/authRoute';
import oauth from '@adapters/shared/routes/oAuthRoute';
import { container } from '@infrastructure/configs/inversify';

import type { IJwksController } from '@adapters/token/interfaces/IJwksController';

const route = Router();
const jwksController = container.get<IJwksController>('IJwksController');

// access 토큰 검증용 공개키(리소스 서버가 가져간다)
route.get('/.well-known/jwks.json', jwksController.getJwks);

route.get('/', (req: Request, res: Response) => {
  if (req.cookies['smpark-auth']) {
    res.redirect('/oauth/register');
  } else {
    res.render('main');
  }
});

route.use('/', auth);
route.use('/oauth', oauth);

export default route;
