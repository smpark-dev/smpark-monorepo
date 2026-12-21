import type { ImageService } from '@services/imageService';
import type Koa from 'koa';

// GET /service/image: 유효한 access 토큰(validateToken 통과)을 가진 사용자에게 갤러리 이미지를 준다
// 토큰 주인이 지금도 있는지는 DB로 확인하지 않는다: 리소스 서버는 DB를 쓰지 않고,
// access 토큰은 수명이 짧아 탈퇴한 사용자의 토큰도 곧 만료된다.
export const createImageHandler = (images: ImageService) => async (ctx: Koa.Context) => {
  ctx.body = await images.listImages();
};
