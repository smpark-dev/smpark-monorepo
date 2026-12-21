import request from 'supertest';

import { startTestServer, type TestServer } from '@tests/helpers/testServer';

/**
 * 본문 없는 요청
 * Express 5부터 본문이 없으면 req.body가 undefined다(Express 4는 빈 객체).
 * 컨트롤러가 req.body.id처럼 바로 읽으면 500이 난다 → 입력 검증 오류(400)로 답해야 한다.
 */
describe('본문 없는 요청', () => {
  let server: TestServer;

  beforeAll(async () => {
    server = await startTestServer();
  });

  afterAll(async () => {
    await server?.stop();
  });

  it('POST /login에 본문이 없으면 500이 아니라 400(입력 누락)이다', async () => {
    await request(server.app).post('/login').set('Accept', 'application/json').expect(400);
  });

  it('POST /register에 본문이 없으면 400이다', async () => {
    await request(server.app).post('/register').set('Accept', 'application/json').expect(400);
  });
});
