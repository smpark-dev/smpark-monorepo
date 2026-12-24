import jwt from 'jsonwebtoken';
import request from 'supertest';

import { signUpVerified } from '@tests/helpers/accounts';
import { PKCE_PARAMS, PKCE_VERIFIER } from '@tests/helpers/pkce';
import { startTestServer, type TestServer } from '@tests/helpers/testServer';

/**
 * 결함 #7: refresh_token 요청에서 토큰이 "요청한 앱에게 발급된 것인지" 확인하지 않아,
 * 앱 A의 refresh 토큰으로 앱 B가 새 토큰을 받을 수 있었다.
 * RFC 6749 6절: refresh 토큰이 인증된 클라이언트에게 발급된 것인지 확인해야 한다.
 */
describe('결함 #7: refresh 토큰은 발급받은 앱만 쓸 수 있다', () => {
  let server: TestServer;
  type Client = { client_id: string; client_secret: string; redirectUri: string };
  let appA: Client;
  let appB: Client;

  const loginAs = async (id: string) => {
    const account = { id, password: 'Demo1234!', name: id, email: `${id}@example.com` };
    const agent = request.agent(server.app);
    await signUpVerified(server, account);
    await agent.post('/login').send({ id, password: account.password }).expect(200);
    return agent;
  };

  const registerApp = async (owner: string, port: number): Promise<Client> => {
    const agent = await loginAs(owner);
    const redirectUri = `http://127.0.0.1:${port}/callback`;
    const cred = await agent
      .patch('/oauth/credential')
      .send({ client_id: true, client_secret: true, api_key: true })
      .expect(200);
    await agent
      .put('/oauth/register')
      .send({
        application_name: `${owner}-app`,
        redirect_uri: redirectUri,
        address_uri: `http://127.0.0.1:${port}`,
        clientAllowedScopes: { id: true, email: true, name: true },
      })
      .expect(200);
    return { ...cred.body.client, redirectUri };
  };

  // 사용자가 앱에 동의하고, 앱이 code를 토큰으로 바꾼다
  const getTokensFor = async (userId: string, app: Client) => {
    const user = await loginAs(userId);
    const query = new URLSearchParams({
      client_id: app.client_id,
      redirect_uri: app.redirectUri,
      response_type: 'code',
      ...PKCE_PARAMS,
      state: 'st-1',
      scope: 'id',
    });
    await user.get(`/oauth/authorize?${query}`).expect(200);
    const consent = await user.post('/oauth/consent').type('form').send({ consent: 'agree' });
    const code = new URL(consent.headers.location).searchParams.get('code');
    const tokenRes = await request(server.app)
      .post('/oauth/token')
      .auth(app.client_id, app.client_secret)
      .send({
        grant_type: 'authorization_code',
        code,
        redirect_uri: app.redirectUri,
        code_verifier: PKCE_VERIFIER,
      })
      .expect(200);
    return tokenRes.body as { access_token: string; refresh_token: string };
  };

  const refreshWith = (app: Client, refreshToken: string) =>
    request(server.app)
      .post('/oauth/token')
      .auth(app.client_id, app.client_secret)
      .send({ grant_type: 'refresh_token', refresh_token: refreshToken });

  beforeAll(async () => {
    server = await startTestServer();
    appA = await registerApp('ownera', 3001);
    appB = await registerApp('ownerb', 3002);
  });

  afterAll(async () => {
    await server?.stop();
  });

  it('앱 A에게 발급된 refresh 토큰으로 앱 B는 새 토큰을 받을 수 없다', async () => {
    const tokens = await getTokensFor('alice7', appA);

    const res = await refreshWith(appB, tokens.refresh_token);

    expect(res.status).toBeGreaterThanOrEqual(400);
    expect(res.body.access_token).toBeUndefined();
  });

  it('앱 A는 자기 refresh 토큰으로 새 토큰을 받는다 (aud = 앱 A)', async () => {
    const tokens = await getTokensFor('bob7', appA);

    const res = await refreshWith(appA, tokens.refresh_token).expect(200);

    expect((jwt.decode(res.body.access_token) as jwt.JwtPayload).client_id).toBe(appA.client_id);
  });
});
