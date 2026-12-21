import Router from '@koa/router';

import { createImageHandler } from '@handlers/imageHandler';
import { createProfileHandler } from '@handlers/profileHandler';

import type { AppDeps } from '@app';

// 주소와 핸들러를 잇기만 한다. 두 주소 모두 access 토큰이 필요하다
export const createRouter = ({ users, images, validateToken }: AppDeps) => {
  const router = new Router();
  router.get('/auth/scope', validateToken, createProfileHandler(users));
  router.get('/service/image', validateToken, createImageHandler(users, images));
  return router;
};
