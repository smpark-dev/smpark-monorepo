import jwt from 'jsonwebtoken';
import request from 'supertest';

import { LOGIN_TOKEN_AUDIENCE } from '@constants/token';
import { oauthFlow } from '@tests/helpers/oauthFlow';
import { startTestServer, type TestServer } from '@tests/helpers/testServer';

import type { OAuthClient, OAuthTokens } from '@tests/helpers/oauthFlow';

/**
 * 토큰 폐기
 * 1. 앱용 폐기 엔드포인트 POST /oauth/revoke (RFC 7009)
 *    - refresh 토큰이 속한 로그인 묶음 전체를 폐기. 없는·다른 앱의 토큰이어도 200(존재 여부를 알리지 않음)
 *    - access 토큰은 서명으로 검증하는 토큰이라 폐기할 수 없음 → 400 unsupported_token_type
 * 2. OAuth 서버 로그아웃: Redis의 로그인 refresh 토큰도 지운다
 *    (예전에는 쿠키만 지워서, 미리 복사해 둔 로그인 쿠키가 만료돼도 다시 발급됐다)
 */
describe('토큰 폐기', () => {
  let server: TestServer;
  let flow: ReturnType<typeof oauthFlow>;
  let appA: OAuthClient;
  let appB: OAuthClient;

  const revoke = (app: OAuthClient, body: Record<string, string>) =>
    request(server.app)
      .post('/oauth/revoke')
      .auth(app.client_id, app.client_secret)
      .type('form')
      .send(body);

  beforeAll(async () => {
    server = await startTestServer();
    flow = oauthFlow(server);
    appA = await flow.registerApp('rvowna', 3091);
    appB = await flow.registerApp('rvownb', 3092);
  });

  afterAll(async () => {
    await server?.stop();
  });

  describe('POST /oauth/revoke', () => {
    it('refresh 토큰을 폐기하면 그 토큰과 회전으로 이어진 토큰 모두 쓸 수 없다', async () => {
      const user = await flow.loginAs('rvuser1');
      const first = await flow.getTokens(user, appA);
      const second = (await flow.refreshWith(appA, first.refresh_token).expect(200))
        .body as OAuthTokens;

      await revoke(appA, { token: second.refresh_token, token_type_hint: 'refresh_token' }).expect(
        200,
      );

      const res = await flow.refreshWith(appA, second.refresh_token);
      expect(res.status).toBe(400);
      expect(res.body.error).toBe('invalid_grant');
    });

    it('다른 앱의 토큰은 폐기되지 않지만 응답은 똑같이 200이다', async () => {
      const user = await flow.loginAs('rvuser2');
      const tokens = await flow.getTokens(user, appA);

      await revoke(appB, { token: tokens.refresh_token }).expect(200);

      await flow.refreshWith(appA, tokens.refresh_token).expect(200);
    });

    it('없는 토큰도 200이다(존재 여부를 알리지 않음)', async () => {
      await revoke(appA, { token: 'no-such-token' }).expect(200);
    });

    it('앱 인증이 틀리면 401 invalid_client', async () => {
      const res = await revoke({ ...appA, client_secret: 'wrong' }, { token: 'x' });

      expect(res.status).toBe(401);
      expect(res.body.error).toBe('invalid_client');
    });

    it('token이 없으면 400 invalid_request', async () => {
      const res = await revoke(appA, {});

      expect(res.status).toBe(400);
      expect(res.body.error).toBe('invalid_request');
    });

    it('access 토큰은 폐기할 수 없다: 400 unsupported_token_type', async () => {
      const res = await revoke(appA, { token: 'x', token_type_hint: 'access_token' });

      expect(res.status).toBe(400);
      expect(res.body.error).toBe('unsupported_token_type');
    });
  });

  describe('OAuth 서버 로그아웃', () => {
    // 로그인 쿠키를 복사해 둔 상황: 만료된 로그인 토큰(테스트용 로그인 키로 직접 만듦)
    const expiredLoginCookie = (userId: string) =>
      `smpark-auth=${jwt.sign(
        {
          sub: userId,
          name: userId,
          aud: LOGIN_TOKEN_AUDIENCE,
          exp: Math.floor(Date.now() / 1000) - 60,
        },
        process.env.LOGIN_ACCESS_SECRET_KEY as string,
      )}`;

    it('로그아웃하면 미리 복사해 둔 로그인 쿠키로 다시 로그인되지 않는다', async () => {
      const user = await flow.loginAs('rvlogout');
      const stolen = expiredLoginCookie('rvlogout');

      // 로그아웃 전: 만료된 쿠키여도 서버의 refresh 토큰으로 다시 발급된다(정상 동작)
      await request(server.app).get('/oauth/register').set('Cookie', stolen).expect(200);

      await user.post('/logout').expect(302);

      // 로그아웃 후: 같은 쿠키는 로그인 화면으로
      const res = await request(server.app).get('/oauth/register').set('Cookie', stolen);
      expect(res.status).toBe(302);
      expect(res.headers.location).toBe('/login');
    });

    it('쿠키가 없거나 망가져도 로그아웃은 성공한다', async () => {
      await request(server.app).post('/logout').expect(302);
      await request(server.app).post('/logout').set('Cookie', 'smpark-auth=broken').expect(302);
    });
  });
});
