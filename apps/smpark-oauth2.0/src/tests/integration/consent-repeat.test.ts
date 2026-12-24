import request from 'supertest';

import SaveAgreedScopeUseCase from '@application/user/usecases/SaveAgreedScopeUseCase';
import { container } from '@infrastructure/configs/inversify';
import { signUpVerified } from '@tests/helpers/accounts';
import { PKCE_PARAMS } from '@tests/helpers/pkce';
import { startTestServer, type TestServer } from '@tests/helpers/testServer';

/**
 * 결함 #1: 일부 범위만 동의한 사용자가 두 번째로 동의하면 서버 프로세스가 죽는다.
 *
 * 흐름
 * 1. 앱은 id·email·name을 허용, 사용자는 scope=id만 요청받아 동의 → 이 앱에 대한 동의 = { id }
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
    await signUpVerified(server, account);
    await agent.post('/login').send({ id: account.id, password: account.password }).expect(200);
    return agent;
  };

  const authorizeQuery = () =>
    new URLSearchParams({
      client_id: clientId,
      redirect_uri: redirectUri,
      response_type: 'code',
      ...PKCE_PARAMS,
      state: 'st-1',
      scope: 'id',
    }).toString();

  beforeAll(async () => {
    server = await startTestServer();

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
    await server?.stop();
  });

  it('첫 번째 동의는 code와 함께 redirect_uri로 보낸다 (수정 전에도 통과)', async () => {
    const agent = await loginAs(user);

    const authorizeRes = await agent.get(`/oauth/authorize?${authorizeQuery()}`);
    expect(authorizeRes.status).toBe(200); // 동의 화면

    const consentRes = await agent.post('/oauth/consent').type('form').send({ consent: 'agree' });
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

  // 세 번째 단계(같은 값 재저장)는 이제 HTTP 흐름으로는 지나가지 않는다(동의 화면이 안 나오므로).
  // 그래서 저장 서비스를 직접 불러 확인한다.
  it('같은 동의 범위를 두 번 저장해도 성공한다 (modifiedCount 0을 실패로 보지 않는다)', async () => {
    const service = container.get(SaveAgreedScopeUseCase);
    const sameScope = {
      id: user.id,
      clientId,
      agreedScope: { id: true, email: false, name: false },
      isUpdated: true,
    };

    await expect(service.execute(sameScope)).resolves.toBeUndefined();
    await expect(service.execute(sameScope)).resolves.toBeUndefined();
  });

  // await가 없던 때는 에러가 호출한 쪽으로 오지 않아서 이 테스트가 실패했을 것이다
  // (호출은 성공처럼 끝나고, 에러는 처리되지 않은 거부가 된다)
  // 아이디는 형식 검사(영문 시작, 영문·숫자·_ 4~16자)를 통과해야 저장 단계까지 간다
  it('없는 사용자의 동의 범위는 만들지 않고 에러를 호출한 쪽으로 돌려준다', async () => {
    const service = container.get(SaveAgreedScopeUseCase);

    await expect(
      service.execute({
        id: 'nosuchuser',
        clientId,
        agreedScope: { id: true, email: false, name: false },
        isUpdated: true,
      }),
    ).rejects.toThrow();

    const created = await server.database.getCollection('grants').findOne({ userId: 'nosuchuser' });
    expect(created).toBeNull();
  });
});
