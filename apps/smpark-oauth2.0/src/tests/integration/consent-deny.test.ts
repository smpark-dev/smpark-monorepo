import request from 'supertest';

import { signUpVerified } from '@tests/helpers/accounts';
import { PKCE_PARAMS } from '@tests/helpers/pkce';
import { startTestServer, type TestServer } from '@tests/helpers/testServer';

/**
 * 결함 #5: 동의 화면의 "동의안함"이 'false'를 보내는데 서버는 'disagree'를 기다려서,
 * 거절해도 동의로 처리(동의 범위 저장 + code 발급)됐다.
 * 표준(RFC 6749 4.1.2.1): 거절하면 redirect_uri?error=access_denied&state=... 로 보낸다.
 */
describe('결함 #5: 동의 거절', () => {
  let server: TestServer;
  const redirectUri = 'http://127.0.0.1:3001/callback';
  let clientId: string;

  const loginAs = async (id: string) => {
    const account = { id, password: 'Demo1234!', name: id, email: `${id}@example.com` };
    const agent = request.agent(server.app);
    await signUpVerified(server, account);
    await agent.post('/login').send({ id, password: account.password }).expect(200);
    return agent;
  };

  // 동의 화면까지 진행한 agent를 돌려준다
  const openConsent = async (id: string) => {
    const agent = await loginAs(id);
    const query = new URLSearchParams({
      client_id: clientId,
      redirect_uri: redirectUri,
      response_type: 'code',
      ...PKCE_PARAMS,
      state: 'st-1',
      scope: 'id email',
    });
    const page = await agent.get(`/oauth/authorize?${query}`).expect(200);
    return { agent, page };
  };

  // 동의는 사용자 × 앱 단위로 grants 컬렉션에 저장된다
  const agreedScopeOf = async (id: string) =>
    (await server.database.getCollection('grants').findOne({ userId: id, clientId }))?.scope;

  beforeAll(async () => {
    server = await startTestServer();
    const owner = await loginAs('denyowner');
    const credRes = await owner
      .patch('/oauth/credential')
      .send({ client_id: true, client_secret: true, api_key: true })
      .expect(200);
    clientId = credRes.body.client.client_id;
    await owner
      .put('/oauth/register')
      .send({
        application_name: 'deny-app',
        redirect_uri: redirectUri,
        address_uri: 'http://127.0.0.1:3001',
        clientAllowedScopes: { id: true, email: true, name: true },
      })
      .expect(200);
  });

  afterAll(async () => {
    await server?.stop();
  });

  it('동의 화면의 두 버튼은 서버가 기다리는 값(agree, disagree)을 보낸다', async () => {
    const { page } = await openConsent('formcheck1');

    expect(page.text).toContain('value="agree"');
    expect(page.text).toContain('value="disagree"');
  });

  it('거절하면 redirect_uri로 error=access_denied와 state를 보내고 code는 주지 않는다', async () => {
    const { agent } = await openConsent('deny1');

    const res = await agent.post('/oauth/consent').type('form').send({ consent: 'disagree' });

    expect(res.status).toBe(302);
    const location = new URL(res.headers.location);
    expect(`${location.origin}${location.pathname}`).toBe(redirectUri);
    expect(location.searchParams.get('error')).toBe('access_denied');
    expect(location.searchParams.get('state')).toBe('st-1');
    expect(location.searchParams.get('code')).toBeNull();
  });

  it('거절하면 동의 범위를 저장하지 않는다', async () => {
    const { agent } = await openConsent('deny2');

    await agent.post('/oauth/consent').type('form').send({ consent: 'disagree' });

    expect(await agreedScopeOf('deny2')).toBeFalsy();
  });

  it('동의하면 동의 범위를 저장하고 code를 준다', async () => {
    const { agent } = await openConsent('agree1');

    const res = await agent.post('/oauth/consent').type('form').send({ consent: 'agree' });

    expect(res.status).toBe(302);
    expect(new URL(res.headers.location).searchParams.get('code')).toBeTruthy();
    expect(await agreedScopeOf('agree1')).toEqual({ id: true, email: true, name: false });
  });
});
