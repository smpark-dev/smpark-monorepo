import { createApp } from '@app';
import request from 'supertest';

import { createTestIssuer } from './helpers/tokens';

import type { GalleryImage, ImageService } from '@services/imageService';
import type Koa from 'koa';

/**
 * 리소스 서버 전체 흐름(라우트 → 토큰 검증 → 핸들러 → 서비스)
 * 이미지 폴더 대신 가짜 이미지 서비스를 넣어 조립한다(createApp에 넘기는 값만 다름).
 * DB는 쓰지 않는다: 사용자 정보는 인증 서버의 /oauth/userinfo가 준다.
 */
const IMAGES: GalleryImage[] = [{ name: 'a.webp', data: 'data:...', blurDataUrl: 'data:...' }];
const ALLOWED_ORIGIN = 'https://smpark.dev';

describe('리소스 서버 API', () => {
  let issuer: Awaited<ReturnType<typeof createTestIssuer>>;
  let app: ReturnType<Koa['callback']>;

  const build = (images: ImageService = { listImages: async () => IMAGES }) =>
    createApp({
      images,
      validateToken: issuer.validateToken,
      allowedOrigins: [ALLOWED_ORIGIN],
    }).callback();

  beforeAll(async () => {
    issuer = await createTestIssuer();
  });

  beforeEach(() => {
    app = build();
  });

  describe('GET /service/image', () => {
    it('유효한 토큰이면 이미지 목록을 준다', async () => {
      const res = await request(app)
        .get('/service/image')
        .set('Authorization', `Bearer ${await issuer.sign()}`)
        .expect(200);
      expect(res.body).toEqual(IMAGES);
    });

    it('토큰이 없으면 401 + 같은 오류 모양', async () => {
      const res = await request(app).get('/service/image').expect(401);
      expect(res.body).toMatchObject({ error: 'invalid_request' });
      expect(res.headers['www-authenticate']).toContain('Bearer');
    });
  });

  it('사용자 정보 주소(/auth/scope)는 없다 — 인증 서버의 /oauth/userinfo로 옮김', async () => {
    await request(app)
      .get('/auth/scope')
      .set('Authorization', `Bearer ${await issuer.sign()}`)
      .expect(404);
  });

  it('예상 못 한 오류는 500으로 감싸고, 내부 메시지를 응답에 넣지 않는다', async () => {
    const spy = jest.spyOn(console, 'error').mockImplementation(() => undefined);
    const broken = build({
      listImages: async () => {
        throw new Error('EACCES: /srv/secret/images');
      },
    });
    const res = await request(broken)
      .get('/service/image')
      .set('Authorization', `Bearer ${await issuer.sign()}`)
      .expect(500);
    expect(res.body).toEqual({ error: 'server_error', error_description: 'Internal server error' });
    expect(JSON.stringify(res.body)).not.toContain('/srv/secret');
    spy.mockRestore();
  });

  describe('CORS', () => {
    it('허용한 출처에는 그 출처를 돌려준다', async () => {
      const res = await request(app)
        .options('/service/image')
        .set('Origin', ALLOWED_ORIGIN)
        .set('Access-Control-Request-Method', 'GET');
      expect(res.headers['access-control-allow-origin']).toBe(ALLOWED_ORIGIN);
    });

    it('모르는 출처에는 허용 헤더를 주지 않는다', async () => {
      const res = await request(app)
        .options('/service/image')
        .set('Origin', 'https://evil.example')
        .set('Access-Control-Request-Method', 'GET');
      expect(res.headers['access-control-allow-origin']).toBeUndefined();
    });
  });
});
