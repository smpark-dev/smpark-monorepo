import request from 'supertest';

import { signUpVerified } from '@tests/helpers/accounts';
import { PKCE_PARAMS, PKCE_VERIFIER } from '@tests/helpers/pkce';
import { startTestServer, type TestServer } from '@tests/helpers/testServer';

/**
 * 결함 #3: 외부 앱에 발급한 OAuth access token을 OAuth 서버의 로그인 쿠키(smpark-auth)로 쓸 수 있다.
 * 원인: 로그인 토큰과 앱용 토큰을 같은 비밀 키로 서명하고, 로그인 확인 때 토큰의 용도(aud)를 보지 않았다.
 */
describe('결함 #3: 앱용 토큰을 로그인 토큰으로 쓸 수 없다', () => {
  let server: TestServer;
  const redirectUri = 'http://127.0.0.1:3001/callback';
  let client: { client_id: string; client_secret: string };

  const loginAs = async (id: string) => {
    const account = { id, password: 'Demo1234!', name: id, email: `${id}@example.com` };
    const agent = request.agent(server.app);
    await signUpVerified(server, account);
    await agent.post('/login').send({ id, password: account.password }).expect(200);
    return agent;
  };

  beforeAll(async () => {
    server = await startTestServer();

    // 앱 주인: 앱 등록
    const owner = await loginAs('appowner');
    const credRes = await owner
      .patch('/oauth/credential')
      .send({ client_id: true, client_secret: true, api_key: true })
      .expect(200);
    client = credRes.body.client;
    await owner
      .put('/oauth/register')
      .send({
        application_name: 'owner-app',
        redirect_uri: redirectUri,
        address_uri: 'http://127.0.0.1:3001',
        clientAllowedScopes: { id: true, email: true, name: true },
      })
      .expect(200);
  });

  afterAll(async () => {
    await server?.stop();
  });

  it('앱이 받은 alice의 access token을 smpark-auth 쿠키로 넣어도 alice로 인정되지 않는다', async () => {
    // alice가 앱에 동의하고, 앱이 code를 토큰으로 바꾼다 (정상 OAuth 흐름)
    const alice = await loginAs('alice1');
    const query = new URLSearchParams({
      client_id: client.client_id,
      redirect_uri: redirectUri,
      response_type: 'code',
      ...PKCE_PARAMS,
      state: 'st-1',
      scope: 'id',
    });
    await alice.get(`/oauth/authorize?${query}`).expect(200);
    const consentRes = await alice.post('/oauth/consent').type('form').send({ consent: 'agree' });
    const code = new URL(consentRes.headers.location).searchParams.get('code');

    const tokenRes = await request(server.app)
      .post('/oauth/token')
      .auth(client.client_id, client.client_secret)
      .send({
        grant_type: 'authorization_code',
        code,
        redirect_uri: redirectUri,
        code_verifier: PKCE_VERIFIER,
      })
      .expect(200);
    const appAccessToken: string = tokenRes.body.access_token;

    // 앱 주인이 그 토큰을 로그인 쿠키로 넣고, alice 계정으로 자격 증명 발급을 시도한다
    const res = await request(server.app)
      .patch('/oauth/credential')
      .set('Cookie', `smpark-auth=${appAccessToken}`)
      .send({ client_id: true, client_secret: true, api_key: true });

    expect(res.status).not.toBe(200);
    expect(
      await server.database.getCollection('clients').findOne({ ownerId: 'alice1' }),
    ).toBeNull();
  });

  it('정상 로그인 쿠키로는 그대로 로그인 상태가 유지된다', async () => {
    const bob = await loginAs('bob1');

    const res = await bob
      .patch('/oauth/credential')
      .send({ client_id: true, client_secret: true, api_key: true });

    expect(res.status).toBe(200);
  });
});
