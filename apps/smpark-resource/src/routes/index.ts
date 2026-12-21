import { createImageHandler } from '@handlers/imageHandler';
import Router from '@koa/router';

import type { AppDeps } from '@app';

// 주소와 핸들러를 잇기만 한다. access 토큰이 필요하다
// (사용자 정보는 인증 서버의 /oauth/userinfo가 준다. 예전의 /auth/scope는 없앴다)
export const createRouter = ({ images, validateToken }: AppDeps) => {
  const router = new Router();
  router.get('/service/image', validateToken, createImageHandler(images));
  return router;
};
