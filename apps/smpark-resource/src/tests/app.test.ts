import { createApp } from '@app';
import request from 'supertest';

import { createTestIssuer } from './helpers/tokens';

import type { ChatService } from '@services/chatService';
import type { OwnerNoteService } from '@services/ownerNoteService';
import type { StudyRecordService } from '@services/studyRecordService';
import type Koa from 'koa';

/**
 * 리소스 서버 전체 흐름(라우트 → 토큰 검증 → 핸들러 → 서비스)
 * DB 대신 가짜 공부 기록 서비스를 넣어 조립한다(createApp에 넘기는 값만 다름).
 */
const SPACE = 'space-client';
const ALLOWED_ORIGIN = 'https://smpark.dev';

describe('리소스 서버 API', () => {
  let issuer: Awaited<ReturnType<typeof createTestIssuer>>;
  let app: ReturnType<Koa['callback']>;

  const build = (list: StudyRecordService['list'] = async () => []) =>
    createApp({
      study: {
        records: { list } as StudyRecordService,
        notes: {} as OwnerNoteService,
        clientId: SPACE,
      },
      validateToken: issuer.validateToken,
      allowedOrigins: [ALLOWED_ORIGIN],
    }).callback();

  beforeAll(async () => {
    issuer = await createTestIssuer();
  });

  beforeEach(() => {
    app = build();
  });

  it('유효한 토큰이면 요청한 것을 준다', async () => {
    const res = await request(app)
      .get('/study/records')
      .set('Authorization', `Bearer ${await issuer.sign({ client_id: SPACE })}`)
      .expect(200);
    expect(res.body).toEqual({ records: [] });
  });

  it('토큰이 없으면 401 + 같은 오류 모양', async () => {
    const res = await request(app).get('/study/records').expect(401);
    expect(res.body).toMatchObject({ error: 'invalid_request' });
    expect(res.headers['www-authenticate']).toContain('Bearer');
  });

  it('사용자 정보 주소(/auth/scope)는 없다 — 인증 서버의 /oauth/userinfo로 옮김', async () => {
    await request(app)
      .get('/auth/scope')
      .set('Authorization', `Bearer ${await issuer.sign()}`)
      .expect(404);
  });

  it('예상 못 한 오류는 500으로 감싸고, 내부 메시지를 응답에 넣지 않는다', async () => {
    const spy = jest.spyOn(console, 'error').mockImplementation(() => undefined);
    const broken = build(async () => {
      throw new Error('connect ECONNREFUSED secret-db.internal:27017');
    });
    const res = await request(broken)
      .get('/study/records')
      .set('Authorization', `Bearer ${await issuer.sign({ client_id: SPACE })}`)
      .expect(500);
    expect(res.body).toEqual({ error: 'server_error', error_description: 'Internal server error' });
    expect(JSON.stringify(res.body)).not.toContain('secret-db');
    spy.mockRestore();
  });

  describe('GET /smpChat/v1/chatService.js', () => {
    const scripts = (text: string) => ({
      'chatService.js': Buffer.from(text),
      'chatManager.js': Buffer.from('/* 답하는 화면 */'),
    });
    const withChat = (text?: string) =>
      createApp({
        validateToken: issuer.validateToken,
        allowedOrigins: [ALLOWED_ORIGIN],
        chat: {} as ChatService,
        chatScripts: text ? scripts(text) : undefined,
      }).callback();

    it('어느 사이트에서나 토큰 없이 받고, 바뀌지 않았으면 다시 받지 않는다', async () => {
      const address = '/smpChat/v1/chatService.js';
      const res = await request(withChat('/* 채팅창 */')).get(address).expect(200);
      expect(res.headers['content-type']).toBe('text/javascript; charset=utf-8');
      expect(res.headers['cache-control']).toBe('private, no-cache');
      expect(res.headers['x-content-type-options']).toBe('nosniff');
      expect(res.text).toBe('/* 채팅창 */');

      await request(withChat('/* 채팅창 */'))
        .get(address)
        .set('If-None-Match', res.headers.etag)
        .expect(304);
      await request(withChat('/* 고친 채팅창 */'))
        .get(address)
        .set('If-None-Match', res.headers.etag)
        .expect(200);
    });

    it('답하는 화면은 모르는 사이트에서도 import()로 부를 수 있다', async () => {
      const res = await request(withChat('/* 채팅창 */'))
        .get('/smpChat/v1/chatManager.js?v=1')
        .set('Origin', 'https://shop.example')
        .expect(200);
      expect(res.text).toBe('/* 답하는 화면 */');
      expect(res.headers['access-control-allow-origin']).toBe('*');
    });

    it('채팅이 꺼져 있으면 없다', async () => {
      await request(app).get('/smpChat/v1/chatService.js').expect(404);
      await request(withChat()).get('/smpChat/v1/chatService.js').expect(404);
      await request(withChat()).get('/smpChat/v1/chatManager.js').expect(404);
    });
  });

  describe('CORS', () => {
    it('허용한 출처에는 그 출처를 돌려준다', async () => {
      const res = await request(app)
        .options('/study/records')
        .set('Origin', ALLOWED_ORIGIN)
        .set('Access-Control-Request-Method', 'GET');
      expect(res.headers['access-control-allow-origin']).toBe(ALLOWED_ORIGIN);
    });

    it('모르는 출처에는 허용 헤더를 주지 않는다', async () => {
      const res = await request(app)
        .options('/study/records')
        .set('Origin', 'https://evil.example')
        .set('Access-Control-Request-Method', 'GET');
      expect(res.headers['access-control-allow-origin']).toBeUndefined();
    });
  });
});
