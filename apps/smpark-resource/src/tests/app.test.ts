import { createApp } from '@app';
import request from 'supertest';

import { createTestIssuer } from './helpers/tokens';

import type { IUserRepository, UserProfile } from '@repository/IUserRepository';
import type { GalleryImage, ImageService } from '@services/imageService';
import type Koa from 'koa';

/**
 * 리소스 서버 전체 흐름(라우트 → 토큰 검증 → 핸들러 → 서비스 → 저장소)
 * DB·이미지 폴더 대신 가짜 저장소·서비스를 넣어 조립한다(createApp에 넘기는 값만 다름).
 * 예전: 라우트가 DB를 직접 부르고, 오류 응답이 라우트마다 달랐다(무슨 오류든 400, 사용자가 없으면 500).
 */
const ALICE: UserProfile = { id: 'user-1', name: 'Alice', email: 'alice@example.com' };
const IMAGES: GalleryImage[] = [{ name: 'a.webp', data: 'data:...', blurDataUrl: 'data:...' }];
const ALLOWED_ORIGIN = 'https://smpark.dev';

describe('리소스 서버 API', () => {
  let issuer: Awaited<ReturnType<typeof createTestIssuer>>;
  let users: IUserRepository;
  let app: ReturnType<Koa['callback']>;

  const build = (overrides: Partial<{ users: IUserRepository; images: ImageService }> = {}) =>
    createApp({
      users: overrides.users ?? users,
      images: overrides.images ?? { listImages: async () => IMAGES },
      validateToken: issuer.validateToken,
      allowedOrigins: [ALLOWED_ORIGIN],
    }).callback();

  beforeAll(async () => {
    issuer = await createTestIssuer();
  });

  beforeEach(() => {
    users = { findById: async (id) => (id === ALICE.id ? ALICE : null) };
    app = build();
  });

  const bearer = async (claims?: Record<string, unknown>, sub?: string) =>
    `Bearer ${await issuer.sign(claims, sub ? { sub } : {})}`;

  describe('GET /auth/scope', () => {
    it('사용자가 동의한 항목만 돌려준다', async () => {
      const res = await request(app)
        .get('/auth/scope')
        .set('Authorization', await bearer({ scope: { id: true, email: false, name: true } }))
        .expect(200);
      expect(res.body).toEqual({ id: 'user-1', name: 'Alice' });
    });

    it('토큰은 유효하지만 사용자가 지워졌으면 404 (예전: 500)', async () => {
      const res = await request(app)
        .get('/auth/scope')
        .set('Authorization', await bearer({}, 'deleted-user'))
        .expect(404);
      expect(res.body).toEqual({ error: 'not_found', error_description: 'User not found' });
    });

    it('토큰이 없으면 401 + 같은 오류 모양', async () => {
      const res = await request(app).get('/auth/scope').expect(401);
      expect(res.body).toMatchObject({ error: 'invalid_request' });
      expect(res.headers['www-authenticate']).toContain('Bearer');
    });
  });

  describe('GET /service/image', () => {
    it('유효한 토큰이면 이미지 목록을 준다', async () => {
      const res = await request(app)
        .get('/service/image')
        .set('Authorization', await bearer())
        .expect(200);
      expect(res.body).toEqual(IMAGES);
    });

    it('사용자가 없으면 이미지를 주지 않는다(404)', async () => {
      await request(app)
        .get('/service/image')
        .set('Authorization', await bearer({}, 'deleted-user'))
        .expect(404);
    });
  });

  it('예상 못 한 오류는 500으로 감싸고, 내부 메시지를 응답에 넣지 않는다', async () => {
    const spy = jest.spyOn(console, 'error').mockImplementation(() => undefined);
    const broken = build({
      users: {
        findById: async () => {
          throw new Error('mongo: connection refused at 10.0.0.5');
        },
      },
    });
    const res = await request(broken)
      .get('/auth/scope')
      .set('Authorization', await bearer())
      .expect(500);
    expect(res.body).toEqual({ error: 'server_error', error_description: 'Internal server error' });
    expect(JSON.stringify(res.body)).not.toContain('10.0.0.5');
    spy.mockRestore();
  });

  describe('CORS', () => {
    it('허용한 출처에는 그 출처를 돌려준다', async () => {
      const res = await request(app)
        .options('/auth/scope')
        .set('Origin', ALLOWED_ORIGIN)
        .set('Access-Control-Request-Method', 'GET');
      expect(res.headers['access-control-allow-origin']).toBe(ALLOWED_ORIGIN);
    });

    it('모르는 출처에는 허용 헤더를 주지 않는다 (예전: localhost:3000을 돌려줌)', async () => {
      const res = await request(app)
        .options('/auth/scope')
        .set('Origin', 'https://evil.example')
        .set('Access-Control-Request-Method', 'GET');
      expect(res.headers['access-control-allow-origin']).toBeUndefined();
    });
  });
});
