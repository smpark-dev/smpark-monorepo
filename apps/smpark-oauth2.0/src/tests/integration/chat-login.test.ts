import request from 'supertest';

import { oauthFlow } from '@tests/helpers/oauthFlow';
import { PKCE_PARAMS } from '@tests/helpers/pkce';
import { startTestServer, type TestServer } from '@tests/helpers/testServer';

import type { OAuthClient } from '@tests/helpers/oauthFlow';

const RETURN_URL = 'http://127.0.0.1:3402/product?id=7';

/**
 * 서버가 없는 사이트의 채팅 관리자가 smpark로 로그인하고 자기 사이트로 돌아가는 길.
 */
describe('채팅 관리자 로그인', () => {
  let server: TestServer;
  let app: OAuthClient;
  let owner: Awaited<ReturnType<ReturnType<typeof oauthFlow>['loginAs']>>;
  let stranger: typeof owner;

  const path = (params: Record<string, string> = {}) =>
    `/oauth/chat/login?${new URLSearchParams({
      client_id: app.client_id,
      return_url: RETURN_URL,
      code_challenge: PKCE_PARAMS.code_challenge,
      ...params,
    })}`;

  beforeAll(async () => {
    server = await startTestServer();
    const flow = oauthFlow(server);
    app = await flow.registerApp('ticketown', 3402);
    owner = request.agent(server.app);
    await owner.post('/login').send({ id: 'ticketown', password: 'Demo1234!' }).expect(200);
    stranger = await flow.loginAs('stranger');
    await owner
      .put('/oauth/register')
      .send({
        application_name: 'shop',
        redirect_uri: app.redirectUri,
        address_uri: 'http://127.0.0.1:3402',
        manager_list: ['ticketown'],
      })
      .expect(200);
  });
  afterAll(async () => {
    await server?.stop();
  });

  it('로그인한 관리자를 1분짜리 표와 함께 보던 주소로 돌려보낸다', async () => {
    const res = await owner.get(path()).expect(302);

    const url = new URL(res.headers.location);
    const ticket = url.searchParams.get('smpchat_ticket') ?? '';
    url.searchParams.delete('smpchat_ticket');
    expect(url.toString()).toBe(RETURN_URL);
    const claims = JSON.parse(Buffer.from(ticket.split('.')[1], 'base64url').toString());
    expect(claims).toMatchObject({
      sub: 'ticketown',
      aud: 'smpark-chat-login',
      client_id: app.client_id,
      code_challenge: PKCE_PARAMS.code_challenge,
      version: expect.any(String),
    });
    expect(claims.exp - claims.iat).toBe(60);
    // 표를 access 토큰으로 쓸 수 없다
    await request(server.app)
      .get('/oauth/userinfo')
      .set('Authorization', `Bearer ${ticket}`)
      .expect(401);
  });

  it('로그인하지 않았으면 로그인 화면으로 보내고, 로그인하면 이어 간다', async () => {
    const guest = request.agent(server.app);
    const toLogin = await guest.get(path()).expect(302);
    const login = new URL(toLogin.headers.location, 'http://auth.test');
    expect(login.pathname).toBe('/login');
    expect(login.searchParams.get('returnTo')).toBe(path());

    const page = await guest.get(toLogin.headers.location).expect(200);
    expect(page.text).toContain('data-return-to="/oauth/chat/login?');
    const { body } = await guest
      .post('/login')
      .send({ id: 'ticketown', password: 'Demo1234!', returnTo: path() })
      .expect(200);
    expect(body.redirect).toBe(path());
    // 이미 로그인한 채로 로그인 화면에 와도 가려던 곳으로 간다
    const again = await guest.get(toLogin.headers.location).expect(302);
    expect(again.headers.location).toBe(path());
  });

  it('로그인 뒤 다른 사이트로 보내지 않는다', async () => {
    const guest = request.agent(server.app);
    const { body } = await guest
      .post('/login')
      .send({ id: 'ticketown', password: 'Demo1234!', returnTo: 'https://evil.example' })
      .expect(200);
    expect(body.redirect).toBe('/oauth/register');
  });

  it('관리자가 아니면 표를 주지 않는다', async () => {
    const res = await stranger.get(path()).expect(403);
    expect(res.headers.location).toBeUndefined();
    // 주소가 깊은 화면에서도 스크립트를 찾는다("이전 페이지로"가 눌린다)
    expect(res.text).toContain('src="/views/script/shared/navigation.js"');
    expect(res.text).not.toContain('src="../');
  });

  it('다른 주소로 돌려보내 달라거나 PKCE 값이 없으면, 로그인하기 전에 거절한다', async () => {
    const guest = request(server.app);
    await guest.get(path({ return_url: 'https://evil.example/' })).expect(400);
    await guest.get(path({ return_url: 'http://127.0.0.1:3402.evil.example/' })).expect(400);
    await guest.get(path({ return_url: 'javascript:alert(1)' })).expect(400);
    await guest.get(path({ code_challenge: 'short' })).expect(400);
    await guest.get(path({ client_id: 'unknown' })).expect(400);
  });
});
