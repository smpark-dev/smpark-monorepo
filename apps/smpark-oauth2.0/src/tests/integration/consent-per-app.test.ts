import request from 'supertest';

import SaveAgreedScopeUseCase from '@application/user/usecases/SaveAgreedScopeUseCase';
import { container } from '@infrastructure/configs/inversify';
import { signUpVerified } from '@tests/helpers/accounts';
import { PKCE_PARAMS, PKCE_VERIFIER } from '@tests/helpers/pkce';
import { startTestServer, type TestServer } from '@tests/helpers/testServer';

/**
 * 데이터 모델 1단계: 동의는 "사용자 × 앱" 단위여야 한다.
 *
 * 예전에는 동의 범위(agreedScope)가 사용자 문서 하나에 저장되어,
 * 앱 A에 이메일 공유를 동의하면 처음 보는 앱 B가 이메일을 요청해도 동의 화면 없이 통과했다.
 * 또 토큰 범위도 사용자 단위 동의에서 가져와, 앱 B가 앱 A에 동의한 범위를 그대로 받았다.
 */
describe('동의는 앱마다 따로 받는다', () => {
  let server: TestServer;
  const redirectA = 'http://127.0.0.1:3001/callback';
  const redirectB = 'http://127.0.0.1:3002/callback';
  let appA: { client_id: string; client_secret: string };
  let appB: { client_id: string; client_secret: string };

  const loginAs = async (id: string) => {
    const account = { id, password: 'Demo1234!', name: id, email: `${id}@example.com` };
    const agent = request.agent(server.app);
    await signUpVerified(server, account);
    await agent.post('/login').send({ id, password: account.password }).expect(200);
    return agent;
  };

  // 앱 주인이 앱을 등록하고 자격 증명을 받는다(id·email·name 허용)
  const registerApp = async (ownerId: string, redirectUri: string, address: string) => {
    const owner = await loginAs(ownerId);
    const cred = await owner
      .patch('/oauth/credential')
      .send({ client_id: true, client_secret: true, api_key: true })
      .expect(200);
    await owner
      .put('/oauth/register')
      .send({
        application_name: `${ownerId}-app`,
        redirect_uri: redirectUri,
        address_uri: address,
        clientAllowedScopes: { id: true, email: true, name: true },
      })
      .expect(200);
    return cred.body.client as { client_id: string; client_secret: string };
  };

  const authorize = (
    agent: ReturnType<typeof request.agent>,
    clientId: string,
    redirectUri: string,
    scope: string,
  ) =>
    agent.get(
      `/oauth/authorize?${new URLSearchParams({
        client_id: clientId,
        redirect_uri: redirectUri,
        response_type: 'code',
        ...PKCE_PARAMS,
        state: 'st',
        scope,
      })}`,
    );

  // 동의 화면이 나오면 "동의"를 눌러 code를 받는다
  const consentAndGetCode = async (agent: ReturnType<typeof request.agent>) => {
    const res = await agent.post('/oauth/consent').type('form').send({ consent: 'agree' });
    expect(res.status).toBe(302);
    return new URL(res.headers.location).searchParams.get('code') as string;
  };

  const tokenScope = async (
    app: { client_id: string; client_secret: string },
    code: string,
    redirectUri: string,
  ) => {
    const res = await request(server.app)
      .post('/oauth/token')
      .auth(app.client_id, app.client_secret)
      .set('Content-Type', 'application/json')
      .send({
        grant_type: 'authorization_code',
        code,
        redirect_uri: redirectUri,
        code_verifier: PKCE_VERIFIER,
      })
      .expect(200);
    const payload = JSON.parse(
      Buffer.from(res.body.access_token.split('.')[1], 'base64url').toString(),
    );
    return payload.scope;
  };

  beforeAll(async () => {
    server = await startTestServer();
    appA = await registerApp('ownera', redirectA, 'http://127.0.0.1:3001');
    appB = await registerApp('ownerb', redirectB, 'http://127.0.0.1:3002');
  });

  afterAll(async () => {
    await server?.stop();
  });

  it('앱 A에 이메일을 동의해도, 앱 B가 이메일을 요청하면 동의 화면을 보여 준다', async () => {
    const user = await loginAs('consentuser1');

    // 앱 A: 동의 화면 → 동의
    const a = await authorize(user, appA.client_id, redirectA, 'id email');
    expect(a.status).toBe(200);
    await consentAndGetCode(user);

    // 앱 B: 같은 범위를 요청해도 B에는 동의한 적이 없으므로 동의 화면이 나와야 한다
    const b = await authorize(user, appB.client_id, redirectB, 'id email');
    expect(b.status).toBe(200);
    expect(b.text).toContain('consentForm');
  });

  it('토큰 범위는 그 앱에 동의한 범위만 담는다', async () => {
    const user = await loginAs('consentuser2');

    // 앱 A에는 id, email, name 동의
    await authorize(user, appA.client_id, redirectA, 'id email name').expect(200);
    const codeA = await consentAndGetCode(user);
    expect(await tokenScope(appA, codeA, redirectA)).toEqual({ id: true, email: true, name: true });

    // 앱 B에는 id만 동의 → B의 토큰에 email, name이 들어가면 안 된다
    await authorize(user, appB.client_id, redirectB, 'id').expect(200);
    const codeB = await consentAndGetCode(user);
    expect(await tokenScope(appB, codeB, redirectB)).toEqual({
      id: true,
      email: false,
      name: false,
    });
  });

  it('같은 앱에 이미 동의한 범위면 동의 화면 없이 바로 code를 준다', async () => {
    const user = await loginAs('consentuser3');

    await authorize(user, appA.client_id, redirectA, 'id email').expect(200);
    await consentAndGetCode(user);

    const again = await authorize(user, appA.client_id, redirectA, 'id email');
    expect(again.status).toBe(302);
    expect(new URL(again.headers.location).searchParams.get('code')).toBeTruthy();
  });

  // 동의 저장은 "기존 동의 + 새 동의"를 DB가 한 번에 합친다(mergeScope)
  const grantOf = async (userId: string, clientId: string) =>
    (await server.database.getCollection('grants').findOne({ userId, clientId }))?.scope;

  it('같은 앱에 나중에 다른 범위를 동의하면 기존 동의에 더해진다', async () => {
    await loginAs('merge1');
    const save = container.get(SaveAgreedScopeUseCase);
    const base = { id: 'merge1', clientId: appA.client_id, isUpdated: true };

    await save.execute({ ...base, agreedScope: { id: true, email: false, name: false } });
    await save.execute({ ...base, agreedScope: { id: false, email: true, name: false } });

    expect(await grantOf('merge1', appA.client_id)).toEqual({ id: true, email: true, name: false });
  });

  it('두 동의가 동시에 와도 어느 한쪽이 빠지지 않는다', async () => {
    await loginAs('merge2');
    const save = container.get(SaveAgreedScopeUseCase);
    const base = { id: 'merge2', clientId: appA.client_id, isUpdated: true };

    await Promise.all([
      save.execute({ ...base, agreedScope: { id: true, email: false, name: false } }),
      save.execute({ ...base, agreedScope: { id: false, email: false, name: true } }),
    ]);

    expect(await grantOf('merge2', appA.client_id)).toEqual({ id: true, email: false, name: true });
  });
});
