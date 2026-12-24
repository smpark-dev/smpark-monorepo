import request from 'supertest';

import { signUpVerified } from '@tests/helpers/accounts';
import { PKCE_PARAMS, PKCE_VERIFIER } from '@tests/helpers/pkce';
import { startTestServer, type TestServer } from '@tests/helpers/testServer';

/**
 * 결함 #8: code를 "찾기"와 "지우기"가 떨어져 있어서, 같은 code로 동시에 요청하면 둘 다 토큰을 받았다.
 * RFC 6749 4.1.2: code는 한 번만 쓸 수 있어야 한다.
 */
describe('결함 #8: code는 한 번만 토큰으로 바꿀 수 있다', () => {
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

  const getCode = async (userId: string, app: Client) => {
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
    return new URL(consent.headers.location).searchParams.get('code') as string;
  };

  // client는 인증에 쓰는 앱, redirectUri는 code를 받은 앱의 값
  const exchange = (client: Client, code: string, redirectUri = client.redirectUri) =>
    request(server.app).post('/oauth/token').auth(client.client_id, client.client_secret).send({
      grant_type: 'authorization_code',
      code,
      redirect_uri: redirectUri,
      code_verifier: PKCE_VERIFIER,
    });

  beforeAll(async () => {
    server = await startTestServer();
    appA = await registerApp('codeowner1', 3001);
    appB = await registerApp('codeowner2', 3002);
  });

  afterAll(async () => {
    await server?.stop();
  });

  it('같은 code로 동시에 두 번 요청하면 하나만 토큰을 받는다', async () => {
    const code = await getCode('race1', appA);

    const results = await Promise.all([exchange(appA, code), exchange(appA, code)]);

    const statuses = results.map((r) => r.status);
    expect(statuses.filter((status) => status === 200)).toHaveLength(1);
  });

  it('이미 쓴 code는 다시 쓸 수 없다', async () => {
    const code = await getCode('reuse1', appA);
    await exchange(appA, code).expect(200);

    const again = await exchange(appA, code);

    expect(again.status).toBeGreaterThanOrEqual(400);
  });

  it('다른 앱이 남의 code로 요청해도 code가 지워지지 않아 원래 앱은 그대로 쓸 수 있다', async () => {
    const code = await getCode('other1', appA);

    const stolen = await exchange(appB, code, appA.redirectUri);
    expect(stolen.status).toBeGreaterThanOrEqual(400);

    await exchange(appA, code).expect(200);
  });
});
