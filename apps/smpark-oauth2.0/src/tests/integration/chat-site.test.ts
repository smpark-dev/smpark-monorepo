import request from 'supertest';

import { oauthFlow } from '@tests/helpers/oauthFlow';
import { startTestServer, type TestServer } from '@tests/helpers/testServer';

import type { OAuthClient } from '@tests/helpers/oauthFlow';

/**
 * 채팅 서버가 묻는 두 가지: 채팅을 쓰는 사이트인지, 이 토큰의 주인이 답하는 사람인지.
 */
describe('채팅을 쓰는 사이트와 답하는 사람', () => {
  let server: TestServer;
  let flow: ReturnType<typeof oauthFlow>;
  let app: OAuthClient;
  let owner: Awaited<ReturnType<typeof flow.loginAs>>;
  let helper: typeof owner;

  const save = (managers: unknown) =>
    owner.put('/oauth/register').send({
      application_name: 'chat-app',
      redirect_uri: app.redirectUri,
      address_uri: 'http://127.0.0.1:3401/blog',
      clientAllowedScopes: { id: true, email: false, name: false },
      manager_list: managers,
    });
  const site = (clientId: string) => request(server.app).get(`/oauth/chat/sites/${clientId}`);
  const check = (token?: string) => {
    const req = request(server.app).get('/oauth/chat/manager');
    return token ? req.set('Authorization', `Bearer ${token}`) : req;
  };

  beforeAll(async () => {
    server = await startTestServer();
    flow = oauthFlow(server);
    app = await flow.registerApp('chatown', 3401);
    owner = request.agent(server.app);
    await owner.post('/login').send({ id: 'chatown', password: 'Demo1234!' }).expect(200);
    helper = await flow.loginAs('chathelper');
  });
  afterAll(async () => {
    await server?.stop();
  });

  it('답하는 사람을 정하지 않은 앱과 없는 앱은 채팅을 쓰지 않는다(404)', async () => {
    await site(app.client_id).expect(404);
    await site('no-such-app').expect(404);
    // 화면이 보내던 빈칸 하나짜리 목록도 "없음"이다
    await save(['']).expect(200);
    await site(app.client_id).expect(404);
  });

  it('등록하면 주소의 출처만 알려 주고, 답하는 사람의 아이디는 알려 주지 않는다', async () => {
    await save([' chathelper ', 'chathelper', '']).expect(200);

    const { body } = await site(app.client_id).expect(200);

    expect(Object.keys(body).sort()).toEqual(['client_id', 'origin', 'version']);
    expect(body.origin).toBe('http://127.0.0.1:3401');
    const doc = await server.database.getCollection('clients').findOne({ ownerId: 'chatown' });
    expect(doc?.managerList).toEqual(['chathelper']);
  });

  it('토큰의 주인이 답하는 사람인지 답하고, 목록에서 빼면 바로 아니라고 한다', async () => {
    const mine = await flow.getTokens(helper, app);
    const others = await flow.getTokens(owner, app);

    expect((await check(mine.access_token).expect(200)).body).toEqual({
      client_id: app.client_id,
      sub: 'chathelper',
      is_manager: true,
    });
    expect((await check(others.access_token).expect(200)).body.is_manager).toBe(false);

    const before = (await site(app.client_id)).body.version;
    await save(['chatown']).expect(200);
    expect((await check(mine.access_token)).body.is_manager).toBe(false);
    // 채팅 서버는 이 값이 바뀐 것을 보고 이미 준 권한을 거둔다
    expect((await site(app.client_id)).body.version).not.toBe(before);
  });

  it('토큰이 없거나 가짜면 401', async () => {
    expect((await check().expect(401)).body.error).toBe('invalid_request');
    expect((await check('a.b.c').expect(401)).body.error).toBe('invalid_token');
  });

  it('가입하지 않은 아이디, 너무 많은 아이디, 목록이 아닌 값은 저장하지 않는다', async () => {
    const missing = await save(['chathelper', 'ghost']).expect(400);
    expect(missing.body.message).toContain('ghost');
    await save(['a1', 'a2', 'a3', 'a4', 'a5', 'a6']).expect(400);
    await save('chathelper').expect(400);

    const doc = await server.database.getCollection('clients').findOne({ ownerId: 'chatown' });
    expect(doc?.managerList).toEqual(['chatown']);
  });
});
