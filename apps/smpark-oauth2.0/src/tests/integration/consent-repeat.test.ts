import request from 'supertest';

import { startTestServer, type TestServer } from '@tests/helpers/testServer';

/**
 * 결함 #1: 일부 범위만 동의한 사용자가 두 번째로 동의하면 서버 프로세스가 죽는다.
 *
 * 흐름
 * 1. 앱은 id·email·name을 허용, 사용자는 scope=id만 요청받아 동의 → agreedScope = { id }
 * 2. 같은 요청(scope=id)이 다시 오면, 비교 로직이 "요청 범위"가 아니라 "앱 허용 범위 전체"와
 *    동의 범위를 비교해서 isUpdated = true → 동의 화면을 또 보여 준다.
 * 3. 다시 동의하면 같은 값으로 updateOne → modifiedCount 0 → 서비스가 에러를 던지는데,
 *    그 Promise를 await 하지 않아서(floating promise) 처리되지 않은 거부(unhandledRejection)가 된다.
 *    Node는 처리되지 않은 거부가 생기면 프로세스를 종료한다 → 서버 다운.
 *
 * 수정: 비교를 "동의 범위가 요청 범위를 포함하는가"(BaseScope.covers)로 바꾸고,
 *       저장은 await + matchedCount 기준으로 바꿨다. 이 테스트는 재발 방지용으로 남긴다.
 */
describe('결함 #1: 같은 범위에 두 번째로 동의할 때', () => {
  let server: TestServer;
  const unhandled: unknown[] = [];
  const onUnhandled = (reason: unknown) => {
    unhandled.push(reason);
  };

  const owner = {
    id: 'owner1',
    password: 'Demo1234!',
    name: 'owner1',
    email: 'owner1@example.com',
  };
  const user = { id: 'user1', password: 'Demo1234!', name: 'user1', email: 'user1@example.com' };
  const redirectUri = 'http://127.0.0.1:3001/callback';
  let clientId: string;

  // 로그인 상태(쿠키)를 유지하는 agent를 만든다
  const loginAs = async (account: typeof owner) => {
    const agent = request.agent(server.app);
    await request(server.app).post('/register').send(account).expect(200);
    await agent.post('/login').send({ id: account.id, password: account.password }).expect(200);
    return agent;
  };

  const authorizeQuery = () =>
    new URLSearchParams({
      client_id: clientId,
      redirect_uri: redirectUri,
      response_type: 'code',
      state: 'st-1',
      scope: 'id',
    }).toString();

  beforeAll(async () => {
    server = await startTestServer();
    process.on('unhandledRejection', onUnhandled);

    // 앱 주인: 자격 증명 발급 → 앱 등록(id·email·name 허용)
    const ownerAgent = await loginAs(owner);
    const credRes = await ownerAgent
      .patch('/oauth/credential')
      .send({ client_id: true, client_secret: true, api_key: true })
      .expect(200);
    clientId = credRes.body.client.client_id;

    await ownerAgent
      .put('/oauth/register')
      .send({
        application_name: 'test-app',
        redirect_uri: redirectUri,
        address_uri: 'http://127.0.0.1:3001',
        clientAllowedScopes: { id: true, email: true, name: true },
      })
      .expect(200);
  });

  afterAll(async () => {
    process.off('unhandledRejection', onUnhandled);
    await server?.stop();
  });

  it('첫 번째 동의는 code와 함께 redirect_uri로 보낸다 (수정 전에도 통과)', async () => {
    const agent = await loginAs(user);

    const authorizeRes = await agent.get(`/oauth/authorize?${authorizeQuery()}`);
    expect(authorizeRes.status).toBe(200); // 동의 화면

    const consentRes = await agent.post('/oauth/consent').type('form').send({ consent: 'true' });
    expect(consentRes.status).toBe(302);
    expect(consentRes.headers.location).toContain(`${redirectUri}?code=`);
  });

  it('이미 동의한 범위를 다시 요청하면 동의 화면 없이 바로 code를 준다', async () => {
    const agent = request.agent(server.app);
    await agent.post('/login').send({ id: user.id, password: user.password }).expect(200);

    const authorizeRes = await agent.get(`/oauth/authorize?${authorizeQuery()}`);

    // 수정 전: 200(동의 화면을 또 보여 줌)
    expect(authorizeRes.status).toBe(302);
    expect(authorizeRes.headers.location).toContain(`${redirectUri}?code=`);
  });

  it('두 번째로 동의해도 처리되지 않은 Promise 거부(서버 다운 원인)가 생기지 않는다', async () => {
    const agent = request.agent(server.app);
    await agent.post('/login').send({ id: user.id, password: user.password }).expect(200);

    await agent.get(`/oauth/authorize?${authorizeQuery()}`);
    await agent.post('/oauth/consent').type('form').send({ consent: 'true' });

    // floating promise의 거부는 응답이 나간 뒤에 일어나므로 이벤트 루프를 한 번 돌려 기다린다
    await new Promise((resolve) => {
      setTimeout(resolve, 200);
    });

    // 수정 전: 1건(CustomError 500) → 운영에서는 이 순간 프로세스가 종료됐다.
    // (jest도 처리되지 않은 거부를 감지하면 그 에러로 이 테스트를 실패 처리한다)
    expect(unhandled).toEqual([]);
  });
});
