import jwt from 'jsonwebtoken';
import request from 'supertest';

import { oauthFlow } from '@tests/helpers/oauthFlow';
import { startTestServer, type TestServer } from '@tests/helpers/testServer';

import type { OAuthClient, OAuthTokens } from '@tests/helpers/oauthFlow';

/**
 * 사용자 정보 (GET /oauth/userinfo)
 * 예전: 리소스 서버가 인증 서버의 users 컬렉션을 직접 읽어 사용자 정보를 줬다(공유 DB 결합).
 * 지금: 사용자를 관리하는 인증 서버가 access 토큰을 검증하고, 동의한 항목만 준다.
 */
describe('사용자 정보 /oauth/userinfo', () => {
  let server: TestServer;
  let app: OAuthClient;
  let tokens: OAuthTokens;
  let loginCookieToken: string;

  beforeAll(async () => {
    server = await startTestServer();
    const flow = oauthFlow(server);
    app = await flow.registerApp('uinfoown', 3301);
    const user = await flow.loginAs('uinfouser');
    tokens = await flow.getTokens(user, app);
    // 로그인 쿠키(smpark-auth) 토큰도 하나 받아 둔다(다른 용도의 토큰이 통과하면 안 된다)
    const res = await request(server.app)
      .post('/login')
      .send({ id: 'uinfouser', password: 'Demo1234!' });
    const cookies = ([] as string[]).concat(res.headers['set-cookie'] ?? []);
    loginCookieToken =
      cookies
        .find((c) => c.startsWith('smpark-auth='))
        ?.split(';')[0]
        .slice('smpark-auth='.length) ?? '';
  });

  afterAll(async () => {
    await server?.stop();
  });

  const userinfo = (token?: string) => {
    const req = request(server.app).get('/oauth/userinfo');
    return token ? req.set('Authorization', `Bearer ${token}`) : req;
  };

  it('access 토큰이면 sub와 "동의한 항목만" 준다', async () => {
    const res = await userinfo(tokens.access_token).expect(200);
    const scope = (jwt.decode(tokens.access_token) as { scope: Record<string, boolean> }).scope;
    expect(res.body.sub).toBe('uinfouser');
    (['id', 'email', 'name'] as const).forEach((field) => {
      if (scope[field]) expect(res.body[field]).toBeTruthy();
      else expect(res.body[field]).toBeUndefined();
    });
    expect(res.headers['cache-control']).toBe('no-store');
  });

  it('토큰이 없으면 401 invalid_request + WWW-Authenticate', async () => {
    const res = await userinfo().expect(401);
    expect(res.body.error).toBe('invalid_request');
    expect(res.headers['www-authenticate']).toContain('Bearer');
  });

  it('가짜 토큰은 401 invalid_token', async () => {
    const res = await userinfo('a.b.c').expect(401);
    expect(res.body.error).toBe('invalid_token');
  });

  it('refresh 토큰(HS256, aud = 앱)은 받지 않는다', async () => {
    await userinfo(tokens.refresh_token).expect(401);
  });

  it('로그인 쿠키 토큰(HS256, 로그인용 aud)은 받지 않는다', async () => {
    expect(loginCookieToken).toBeTruthy();
    await userinfo(loginCookieToken).expect(401);
  });
});
