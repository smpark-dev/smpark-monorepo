import { createServer } from 'node:http';

import request from 'supertest';

import NotifyChatManagersUseCase, {
  MAIL_INTERVAL_MS,
} from '@application/clients/usecases/NotifyChatManagersUseCase';
import NotifyChatVisitorsUseCase from '@application/clients/usecases/NotifyChatVisitorsUseCase';
import env from '@infrastructure/configs/env';
import { container } from '@infrastructure/configs/inversify';
import { makeAccount, signUpVerified } from '@tests/helpers/accounts';
import { oauthFlow } from '@tests/helpers/oauthFlow';
import { startTestServer, type TestServer } from '@tests/helpers/testServer';

import type { AddressInfo } from 'node:net';

/**
 * 답을 기다리는 채팅을 메일로 알리는 일. 채팅 서버는 진짜 HTTP로 흉내 낸다.
 */
describe('채팅 메일 알림', () => {
  let server: TestServer;
  let clientId: string;
  let sites: object[];
  let replies: object[];
  let status: number;
  let time = 0;
  const asked: Array<{ path?: string; token: string; body?: unknown }> = [];

  const chatServer = createServer(async (req, res) => {
    let body = '';
    for await (const chunk of req) body += chunk;
    asked.push({
      path: `${req.method} ${req.url}`,
      token: (req.headers.authorization ?? '').replace('Bearer ', ''),
      body: body && JSON.parse(body),
    });
    res.statusCode = status;
    res.end(req.method === 'GET' ? JSON.stringify({ sites, rooms: replies }) : undefined);
  });
  const run = () => container.get(NotifyChatManagersUseCase).execute(time);
  const sentRooms = () => asked.filter(({ path }) => path === 'POST /chat/alerts/sent');
  const mails = () => server.mailbox.chatAlerts;

  beforeAll(async () => {
    server = await startTestServer();
    const flow = oauthFlow(server);
    const app = await flow.registerApp('alertowner', 3403);
    clientId = app.client_id;
    await signUpVerified(server, makeAccount('helper'));
    // 가입만 하고 이메일을 인증하지 않은 계정
    const unverified = makeAccount('unverified');
    await request(server.app)
      .post('/register')
      .send({ ...unverified, passwordConfirm: unverified.password })
      .expect(200);
    const owner = request.agent(server.app);
    await owner.post('/login').send({ id: 'alertowner', password: 'Demo1234!' }).expect(200);
    await owner
      .put('/oauth/register')
      .send({
        application_name: 'shop',
        redirect_uri: app.redirectUri,
        address_uri: 'http://127.0.0.1:3403',
        manager_list: ['alertowner', 'unverified'],
      })
      .expect(200);
    await new Promise<void>((resolve) => {
      chatServer.listen(0, '127.0.0.1', resolve);
    });
    env.chatServerUrl = `http://127.0.0.1:${(chatServer.address() as AddressInfo).port}`;
  });
  afterAll(async () => {
    env.chatServerUrl = undefined;
    await new Promise((resolve) => {
      chatServer.close(resolve);
    });
    await server?.stop();
  });
  beforeEach(() => {
    // 앞 테스트에서 보낸 메일의 쉬는 시간이 지난 뒤로 간다
    time += MAIL_INTERVAL_MS;
    status = 200;
    asked.length = 0;
    mails().length = 0;
    sites = [
      {
        client_id: clientId,
        managers: ['helper', 'nobody'],
        rooms: [
          { id: 'room-a', number: 4821, seq: 3 },
          { id: 'room-b', number: 1093, seq: 1, login: { provider: 'smpark', id: 'tester' } },
          { id: 'room-c', number: 2222, seq: 1, login: { provider: 'google' } },
        ],
      },
    ];
  });

  it('등록한 관리자와 늘 답하는 사람에게 한 통씩 보내고, 알렸다고 적는다', async () => {
    await run();

    // 가입하지 않은 아이디와 인증하지 않은 주소로는 보내지 않는다
    expect(
      mails()
        .map(({ to }) => to)
        .sort(),
    ).toEqual([makeAccount('alertowner').email, makeAccount('helper').email].sort());
    expect(mails()[0]).toMatchObject({
      siteName: 'shop',
      chatUrl: 'http://127.0.0.1:3403/?smpchat=login',
      visitors: ['방문자 4821', 'tester', '구글 사용자 2222'],
    });
    expect(sentRooms().map(({ body }) => body)).toEqual([
      {
        rooms: [
          { id: 'room-a', seq: 3 },
          { id: 'room-b', seq: 1 },
          { id: 'room-c', seq: 1 },
        ],
      },
    ]);
  });

  it('인증 서버임을 증명하는 짧은 토큰을 보낸다', async () => {
    await run();
    const [head, claims] = asked[0].token
      .split('.')
      .slice(0, 2)
      .map((part) => JSON.parse(Buffer.from(part, 'base64url').toString()));
    expect(head).toMatchObject({ alg: 'RS256', kid: env.oauthAccessKey.keyId });
    expect(claims).toMatchObject({ iss: env.issuer, aud: 'smpark-chat-alerts' });
    expect(claims.exp - claims.iat).toBe(60);
  });

  it('한 사이트에는 10분에 한 번만 보내고, 그사이 것은 다음 메일에 모은다', async () => {
    await run();
    time += MAIL_INTERVAL_MS - 1;
    await run();
    expect(mails()).toHaveLength(2);
    expect(sentRooms()).toHaveLength(1);
    time += 1;
    await run();
    expect(mails()).toHaveLength(4);
  });

  it('한 사람에게만 실패하면 알린 것으로 보고, 모두 실패하면 적지 않고 다시 보낸다', async () => {
    server.mailbox.failNextSend();
    await run();
    expect(mails()).toHaveLength(1);
    expect(sentRooms()).toHaveLength(1);

    time += MAIL_INTERVAL_MS;
    asked.length = 0;
    const send = server.mailbox.sendChatAlert;
    server.mailbox.sendChatAlert = () => Promise.reject(new Error('SMTP'));
    await expect(run()).rejects.toThrow('보내지 못한 채팅 알림');
    expect(sentRooms()).toHaveLength(0);
    server.mailbox.sendChatAlert = send;
    await run();
    expect(sentRooms()).toHaveLength(1);
  });

  it('없는 앱이 섞여 있어도 다른 사이트의 알림은 보낸다', async () => {
    sites.unshift({ client_id: 'gone', managers: [], rooms: [{ id: 'x', number: 1, seq: 1 }] });
    await run();
    expect(mails()).toHaveLength(2);
    expect(sentRooms()).toHaveLength(2);
  });

  describe('로그인한 방문자', () => {
    const runReplies = () => container.get(NotifyChatVisitorsUseCase).execute();
    const reported = () =>
      asked.filter(({ path }) => path === 'POST /chat/alerts/replies/sent').map(({ body }) => body);
    const mailed = () => server.mailbox.chatReplies;
    const reply = (id: string, patch = {}) => ({
      id,
      client_id: clientId,
      account: `google:${id}`,
      email: `${id}@example.com`,
      page: '/items/1',
      seq: 2,
      ...patch,
    });

    beforeEach(() => {
      mailed().length = 0;
      replies = [reply('a'), reply('b')];
    });

    it('보던 화면의 주소를 저마다 보내고, 알렸다고 적는다', async () => {
      await runReplies();
      expect(mailed()).toHaveLength(2);
      // 함께 보내므로 순서는 정해지지 않는다
      expect(mailed()).toContainEqual({
        to: 'a@example.com',
        siteName: 'shop',
        pageUrl: 'http://127.0.0.1:3403/items/1?smpchat=open',
      });
      expect(reported()).toHaveLength(2);
      expect(reported()).toContainEqual({ rooms: [{ id: 'a', seq: 2 }] });
    });

    it('우리 계정이면 가입하며 인증한 이메일로 보낸다', async () => {
      replies = [
        reply('a', { email: undefined, account: 'helper' }),
        reply('c', { email: undefined, account: 'unverified' }),
        reply('d', { email: undefined, account: 'nobody' }),
      ];
      await runReplies();
      expect(mailed().map(({ to }) => to)).toEqual([makeAccount('helper').email]);
      // 보낼 곳이 없는 것도 적어, 1분마다 다시 묻지 않는다
      expect(reported()).toHaveLength(3);
    });

    it('화면의 주소를 꾸며도 다른 사이트로 가는 링크가 되지 않는다', async () => {
      replies = [reply('a', { page: '//evil.example/login' })];
      await runReplies();
      expect(new URL(mailed()[0].pageUrl).host).toBe('127.0.0.1:3403');
    });

    it('실패한 사람은 적지 않아 다음에 다시 보내고, 없는 앱은 적고 넘어간다', async () => {
      replies.push(reply('c', { client_id: 'gone' }));
      server.mailbox.failNextSend();
      await expect(runReplies()).rejects.toThrow('보내지 못한 채팅 답');
      expect(mailed()).toHaveLength(1);
      expect(reported()).toHaveLength(2);
    });
  });

  it('채팅 서버가 답하지 못하면 메일을 보내지 않고, 주소가 없으면 묻지도 않는다', async () => {
    status = 503;
    await expect(run()).rejects.toThrow('503');
    expect(mails()).toHaveLength(0);

    const url = env.chatServerUrl;
    env.chatServerUrl = undefined;
    asked.length = 0;
    await run();
    env.chatServerUrl = url;
    expect(asked).toHaveLength(0);
  });
});
