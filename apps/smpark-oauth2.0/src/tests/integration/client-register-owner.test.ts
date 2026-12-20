import request from 'supertest';

import { signUpVerified } from '@tests/helpers/accounts';
import { startTestServer, type TestServer } from '@tests/helpers/testServer';

/**
 * 결함 #2: 앱 등록(PUT /oauth/register) 본문에 다른 사용자의 id를 넣으면 그 사람의 앱이 바뀐다.
 * 원인: 컨트롤러가 { id: req.userId, ...req.body }로 만들어, 본문의 id가 로그인한 사용자 id를 덮어썼다.
 */
describe('결함 #2: 앱 등록 시 다른 사용자의 앱을 덮어쓰지 못한다', () => {
  let server: TestServer;

  // 회원가입 + 로그인한 agent(쿠키를 기억하는 요청기)
  const loginAs = async (id: string) => {
    const account = { id, password: 'Demo1234!', name: id, email: `${id}@example.com` };
    const agent = request.agent(server.app);
    await signUpVerified(server, account);
    await agent.post('/login').send({ id, password: account.password }).expect(200);
    return agent;
  };

  const clients = () => server.database.getCollection('clients');

  beforeAll(async () => {
    server = await startTestServer();
  });

  afterAll(async () => {
    await server?.stop();
  });

  it('본문에 다른 사람의 id를 넣어도 그 사람의 redirect_uri는 바뀌지 않는다', async () => {
    const victim = await loginAs('victim1');
    await victim
      .patch('/oauth/credential')
      .send({ client_id: true, client_secret: true, api_key: true })
      .expect(200);
    await victim
      .put('/oauth/register')
      .send({
        application_name: 'victim-app',
        redirect_uri: 'https://victim.example/callback',
        address_uri: 'https://victim.example',
      })
      .expect(200);

    const attacker = await loginAs('attacker1');
    await attacker.put('/oauth/register').send({
      id: 'victim1',
      application_name: 'evil-app',
      redirect_uri: 'https://attacker.example/steal',
      address_uri: 'https://attacker.example',
    });

    const victimClient = await clients().findOne({ ownerId: 'victim1' });
    expect(victimClient?.redirectUri).toBe('https://victim.example/callback');
  });

  it('본문에 존재하지 않는 id를 넣어도 주인 없는 앱 문서가 생기지 않는다', async () => {
    const attacker = await loginAs('attacker2');

    await attacker.put('/oauth/register').send({
      id: 'ghostuser',
      application_name: 'ghost-app',
      redirect_uri: 'https://attacker.example/steal',
      address_uri: 'https://attacker.example',
    });

    expect(await clients().findOne({ ownerId: 'ghostuser' })).toBeNull();
  });
});
