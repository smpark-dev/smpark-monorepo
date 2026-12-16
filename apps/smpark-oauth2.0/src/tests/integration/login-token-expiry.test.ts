import jwt from 'jsonwebtoken';
import request from 'supertest';

import { LOGIN_TOKEN_AUDIENCE } from '@constants/token';
import { startTestServer, type TestServer } from '@tests/helpers/testServer';

/**
 * 결함 #4: 로그인 토큰의 만료 판정이 거꾸로 되어 있었다.
 * - 만료된 토큰 → 그냥 통과 (훔친 토큰을 영원히 쓸 수 있음)
 * - 유효한 토큰 → 매번 refresh 토큰을 확인하고 새로 발급 (refresh가 없으면 로그아웃됨)
 *
 * 로그인 확인이 필요한 GET /oauth/register로 확인한다.
 * 로그인 상태면 200(앱 등록 화면), 아니면 302(/login으로 이동).
 */
describe('결함 #4: 로그인 토큰 만료 판정', () => {
  let server: TestServer;
  const nowSec = () => Math.floor(Date.now() / 1000);

  // 테스트용 비밀 키(tests/setup/env.ts)로 로그인 토큰을 직접 만든다
  const signLoginToken = (userId: string, expSec: number) =>
    jwt.sign(
      {
        iss: process.env.OAUTH_ISSUER,
        sub: userId,
        name: userId,
        aud: LOGIN_TOKEN_AUDIENCE,
        iat: expSec - 3600,
        exp: expSec,
      },
      process.env.OAUTH_ACCESS_SECRET_KEY as string,
    );

  const register = (id: string) =>
    request(server.app)
      .post('/register')
      .send({ id, password: 'Demo1234!', name: id, email: `${id}@example.com` })
      .expect(200);

  beforeAll(async () => {
    server = await startTestServer();
  });

  afterAll(async () => {
    await server?.stop();
  });

  it('만료된 토큰이고 refresh 토큰도 없으면 로그인 화면으로 보낸다', async () => {
    await register('expired1');
    const expired = signLoginToken('expired1', nowSec() - 3600); // 1시간 전 만료

    const res = await request(server.app)
      .get('/oauth/register')
      .set('Cookie', `smpark-auth=${expired}`);

    expect(res.status).toBe(302);
    expect(res.headers.location).toBe('/login');
  });

  it('유효한 토큰이면 refresh 토큰이 없어도 그대로 통과한다', async () => {
    await register('valid1');
    const valid = signLoginToken('valid1', nowSec() + 3600); // 1시간 뒤 만료

    const res = await request(server.app)
      .get('/oauth/register')
      .set('Cookie', `smpark-auth=${valid}`);

    expect(res.status).toBe(200);
  });

  it('만료된 토큰이라도 refresh 토큰이 유효하면 새 토큰을 발급하고 통과한다', async () => {
    await register('refresh1');
    // 정상 로그인으로 refresh 토큰을 저장해 둔다
    await request(server.app)
      .post('/login')
      .send({ id: 'refresh1', password: 'Demo1234!' })
      .expect(200);
    const expired = signLoginToken('refresh1', nowSec() - 3600);

    const res = await request(server.app)
      .get('/oauth/register')
      .set('Cookie', `smpark-auth=${expired}`);

    expect(res.status).toBe(200);
    expect(String(res.headers['set-cookie'])).toContain('smpark-auth=');
  });
});
