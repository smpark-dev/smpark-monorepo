import { requireUser } from '@services/scopeService';

import type { AppState } from '@app';
import type { IUserRepository } from '@repository/IUserRepository';
import type { ImageService } from '@services/imageService';
import type Koa from 'koa';

// GET /service/image: 로그인한(토큰 주인이 있는) 사용자에게 갤러리 이미지를 준다
export const createImageHandler =
  (users: IUserRepository, images: ImageService) =>
  async (ctx: Koa.ParameterizedContext<AppState>) => {
    await requireUser(ctx.state.tokenPayload, users);
    ctx.body = await images.listImages();
  };
