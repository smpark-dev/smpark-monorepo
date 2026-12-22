import request from 'supertest';

import { ERROR_MESSAGES } from '@constants/errorMessages';
import { makeAccount, signUpVerified } from '@tests/helpers/accounts';
import { startTestServer, type TestServer } from '@tests/helpers/testServer';

/**
 * CSRF 방어: 데이터를 바꾸는 요청은 이 서버의 화면에서 시작된 것만 받는다.
 * 예전에는 쿠키의 SameSite=Lax에만 기대서, 같은 도메인의 다른 하위 주소에서 보낸 요청을 막지 못했다.
 */
describe('요청이 시작된 곳 확인(CSRF 방어)', () => {
  const HOST = 'login.example.com';
  const FORBIDDEN = ERROR_MESSAGES.REQUEST_ORIGIN.FORBIDDEN;

  let server: TestServer;

  const login = (headers: Record<string, string>) =>
    request(server.app)
      .post('/login')
      .set({ Host: HOST, ...headers })
      .send({ id: 'originuser', password: 'Demo1234!' });

  beforeAll(async () => {
    server = await startTestServer();
    await signUpVerified(server, makeAccount('originuser'));
  });

  afterAll(async () => {
    await server?.stop();
  });

  it.each([
    ['다른 사이트', { 'Sec-Fetch-Site': 'cross-site', Origin: 'https://evil.example' }],
    [
      '같은 도메인의 다른 하위 주소',
      { 'Sec-Fetch-Site': 'same-site', Origin: 'https://blog.example.com' },
    ],
    ['옛 브라우저의 다른 사이트', { Origin: 'https://evil.example' }],
    ['옛 브라우저의 다른 하위 주소', { Origin: 'https://blog.example.com' }],
    ['옛 브라우저에서 출처를 감춘 요청', { Origin: 'null' }],
  ])('%s에서 보낸 로그인은 403으로 거절한다', async (_name, headers) => {
    const res = await login(headers).expect(403);

    expect(res.body.message).toBe(FORBIDDEN);
    expect(res.headers['set-cookie']).toBeUndefined();
  });

  it.each([
    // 폼을 보낼 때 Origin이 null이어도, 브라우저가 same-origin이라고 하면 우리 화면이다
    ['우리 화면의 폼', { 'Sec-Fetch-Site': 'same-origin', Origin: 'null' }],
    ['사용자가 직접 연 요청', { 'Sec-Fetch-Site': 'none' }],
    ['옛 브라우저의 우리 화면', { Origin: `https://${HOST}` }],
    ['브라우저가 아닌 호출', {}],
  ])('%s은(는) 통과한다', async (_name, headers) => {
    await login(headers).expect(200);
  });

  it('다른 사이트에서 보낸 로그아웃은 로그인 상태를 건드리지 못한다', async () => {
    const agent = request.agent(server.app);
    await agent.post('/login').send({ id: 'originuser', password: 'Demo1234!' }).expect(200);

    await agent.post('/logout').set('Sec-Fetch-Site', 'same-site').expect(403);

    // 여전히 로그인되어 있어 앱 등록 화면이 열린다
    await agent.get('/oauth/register').expect(200);
  });

  it.each(['put', 'patch'] as const)('%s 요청도 확인한다', async (method) => {
    const path = method === 'put' ? '/oauth/register' : '/oauth/credential';

    const res = await request(server.app)
      [method](path)
      .set('Sec-Fetch-Site', 'cross-site')
      .send({});

    expect(res.status).toBe(403);
  });

  it('다른 앱에서 넘어오는 인가 요청(GET)은 막지 않는다', async () => {
    const res = await request(server.app)
      .get('/oauth/authorize')
      .set('Sec-Fetch-Site', 'cross-site');

    expect(res.status).not.toBe(403);
  });

  it.each(['/oauth/token', '/oauth/revoke'])(
    '%s는 쿠키를 쓰지 않으므로 이 확인을 하지 않는다',
    async (path) => {
      const res = await request(server.app).post(path).set('Sec-Fetch-Site', 'cross-site').send({});

      expect(res.status).not.toBe(403);
    },
  );

  it('Referrer-Policy는 same-origin이라 우리 폼에 Origin이 제대로 담긴다', async () => {
    const res = await request(server.app).get('/login').expect(200);

    expect(res.headers['referrer-policy']).toBe('same-origin');
  });
});
