import request from 'supertest';

import { makeAccount, signUpVerified } from '@tests/helpers/accounts';
import { startTestServer, type TestServer } from '@tests/helpers/testServer';

/**
 * 계정별 로그인 실패 제한: 같은 아이디로 연속 5번 실패하면 15분 동안 막는다(429)
 * 예전에는 IP당 요청 제한(1분 50회)뿐이라, 여러 IP로 한 계정의 비밀번호를 계속 시도할 수 있었다.
 * (잠금이 15분 뒤 풀리는 것은 Redis 만료(TTL)에 맡기며, 테스트의 메모리 구현은 만료를 검증하지 않는다)
 */
describe('계정별 로그인 실패 제한', () => {
  let server: TestServer;

  const login = (id: string, password: string) =>
    request(server.app)
      .post('/login')
      .set('Content-Type', 'application/json')
      .send({ id, password });

  const failTimes = async (id: string, times: number) => {
    for (let i = 0; i < times; i += 1) {
      await login(id, 'Wrong1234!').expect(401);
    }
  };

  beforeAll(async () => {
    server = await startTestServer();
    await signUpVerified(server, makeAccount('lockme'));
    await signUpVerified(server, makeAccount('lockother'));
    await signUpVerified(server, makeAccount('lockreset'));
    await signUpVerified(server, makeAccount('lockrace'));
  });

  afterAll(async () => {
    await server?.stop();
  });

  it('5번 실패하면 비밀번호가 맞아도 429로 막는다', async () => {
    await failTimes('lockme', 5);

    const res = await login('lockme', 'Demo1234!');

    expect(res.status).toBe(429);
    expect(res.body.message).toContain('15분');
  });

  it('대소문자를 바꿔도 같은 아이디로 센다', async () => {
    const res = await login('LOCKME', 'Demo1234!');

    expect(res.status).toBe(429);
  });

  it('다른 계정은 영향을 받지 않는다', async () => {
    await login('lockother', 'Demo1234!').expect(200);
  });

  it('로그인에 성공하면 실패 횟수가 지워진다', async () => {
    await failTimes('lockreset', 4);
    await login('lockreset', 'Demo1234!').expect(200);

    await failTimes('lockreset', 4);

    await login('lockreset', 'Demo1234!').expect(200);
  });

  it('한꺼번에 열 번 보내도 비밀번호를 비교해 주는 것은 5번뿐이다', async () => {
    const results = await Promise.all(
      Array.from({ length: 10 }, () => login('lockrace', 'Wrong1234!')),
    );

    const count = (status: number) => results.filter((res) => res.status === status).length;
    expect(count(401)).toBe(5);
    expect(count(429)).toBe(5);
  });

  it('없는 아이디도 똑같이 5번 뒤 429(계정이 있는지 알 수 없게)', async () => {
    await failTimes('nosuchuser', 5);

    const res = await login('nosuchuser', 'Demo1234!');

    expect(res.status).toBe(429);
    expect(res.body.message).toContain('15분');
  });
});
