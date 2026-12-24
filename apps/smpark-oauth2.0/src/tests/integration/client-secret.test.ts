import request from 'supertest';

import { oauthFlow, sha256 } from '@tests/helpers/oauthFlow';
import { startTestServer, type TestServer } from '@tests/helpers/testServer';

/**
 * 데이터 모델 3단계: client_secret
 *
 * 예전에는 uuid 앞 20자(무작위 약 64비트)로 만들어 원문으로 저장했고,
 * 앱 등록 화면을 열 때마다 원문을 다시 보여 줬다.
 * 지금은 256비트 무작위 값으로 만들고 SHA-256 해시로만 저장한다.
 * 원문은 발급할 때 한 번만 보여 주고, 잃어버리면 재발급한다.
 */
describe('client_secret은 해시로 저장하고 발급할 때 한 번만 보여 준다', () => {
  let server: TestServer;
  let flow: ReturnType<typeof oauthFlow>;

  const clients = () => server.database.getCollection('clients');

  const issue = (owner: ReturnType<typeof request.agent>, flags: Record<string, boolean>) =>
    owner
      .patch('/oauth/credential')
      .send({ client_id: false, client_secret: false, ...flags })
      .expect(200);

  // 앱 인증만 확인한다: 자격 증명이 맞으면 code 단계(400 등록되지 않은 코드)까지 가고, 틀리면 401
  const authenticate = (clientId: string, clientSecret: string) =>
    request(server.app)
      .post('/oauth/token')
      .auth(clientId, clientSecret)
      .send({ grant_type: 'authorization_code', code: 'no-such-code', redirect_uri: 'x' });

  beforeAll(async () => {
    server = await startTestServer();
    flow = oauthFlow(server);
  });

  afterAll(async () => {
    await server?.stop();
  });

  it('DB에는 원문이 아니라 해시만 저장된다', async () => {
    const owner = await flow.loginAs('csown1');
    const { client } = (await issue(owner, { client_id: true, client_secret: true })).body;

    const doc = await clients().findOne({ clientId: client.client_id });
    expect(doc?.clientSecretHash).toBe(sha256(client.client_secret));
    expect(JSON.stringify(doc)).not.toContain(client.client_secret);
  });

  it('256비트 무작위 값으로 만든다(base64url 43자)', async () => {
    const owner = await flow.loginAs('csown2');
    const { client } = (await issue(owner, { client_id: true, client_secret: true })).body;

    expect(client.client_secret).toMatch(/^[A-Za-z0-9_-]{43}$/);
  });

  it('맞는 secret만 앱 인증을 통과한다', async () => {
    const owner = await flow.loginAs('csown3');
    const { client } = (await issue(owner, { client_id: true, client_secret: true })).body;

    expect((await authenticate(client.client_id, client.client_secret)).status).not.toBe(401);
    expect((await authenticate(client.client_id, `${client.client_secret}x`)).status).toBe(401);
  });

  it('재발급하면 이전 secret은 더 이상 쓸 수 없다', async () => {
    const owner = await flow.loginAs('csown4');
    const first = (await issue(owner, { client_id: true, client_secret: true })).body.client;
    const second = (await issue(owner, { client_secret: true })).body.client;

    expect(second.client_secret).not.toBe(first.client_secret);
    expect((await authenticate(first.client_id, first.client_secret)).status).toBe(401);
    expect((await authenticate(first.client_id, second.client_secret)).status).not.toBe(401);
  });

  it('secret 외의 값만 다시 만들면 secret은 응답에 없고, 기존 secret은 그대로 쓸 수 있다', async () => {
    const owner = await flow.loginAs('csown5');
    const first = (await issue(owner, { client_id: true, client_secret: true })).body.client;
    const next = (await issue(owner, { client_id: true })).body.client;

    expect(next.client_secret).toBe('');
    expect(next.has_client_secret).toBe(true);
    expect((await authenticate(next.client_id, first.client_secret)).status).not.toBe(401);
  });

  it('앱 등록 화면에는 secret 원문이 나오지 않는다', async () => {
    const owner = await flow.loginAs('csown6');
    const { client } = (await issue(owner, { client_id: true, client_secret: true })).body;

    const page = await owner.get('/oauth/register').expect(200);

    expect(page.text).not.toContain(client.client_secret);
    expect(page.text).toContain('발급됨');
  });

  // 원문이 없어 칸이 비어 있어도, 이미 발급했다는 표시를 보고 저장을 막지 않는다(register.js).
  // 이 표시가 없으면 콜백 주소만 고치려 해도 secret을 다시 만들어야 했다
  it('이미 발급했는지를 화면에 표시한다', async () => {
    const owner = await flow.loginAs('csown7');
    const secretInput = async () =>
      (await owner.get('/oauth/register').expect(200)).text.match(
        /<input id="regInputClientSecret"[^>]*>/,
      )?.[0];

    expect(await secretInput()).not.toContain('data-issued');
    await issue(owner, { client_id: true, client_secret: true });
    expect(await secretInput()).toContain('data-issued="true"');
  });
});
