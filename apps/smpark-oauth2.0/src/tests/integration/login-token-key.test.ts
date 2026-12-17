import jwt from 'jsonwebtoken';
import request from 'supertest';

import { signUpVerified } from '@tests/helpers/accounts';
import { startTestServer, type TestServer } from '@tests/helpers/testServer';

/**
 * 반대 방향: 로그인 토큰(smpark-auth 쿠키)을 OAuth access token처럼 쓸 수 없어야 한다.
 * 리소스 서버는 OAuth access 비밀키로 서명만 확인하고 용도(aud)는 보지 않는다.
 * 그래서 로그인 토큰이 같은 키로 서명돼 있으면 리소스 서버 API(예: /service/image)를 통과한다.
 * 로그인 토큰은 로그인 전용 키로 서명해서, OAuth 키로는 검증되지 않게 한다.
 */
describe('로그인 토큰은 OAuth 비밀키로 검증되지 않는다', () => {
  let server: TestServer;

  beforeAll(async () => {
    server = await startTestServer();
  });

  afterAll(async () => {
    await server?.stop();
  });

  it('smpark-auth 쿠키의 토큰을 OAuth access 비밀키로 검증하면 실패한다', async () => {
    const account = {
      id: 'keysplit1',
      password: 'Demo1234!',
      name: 'k',
      email: 'keysplit1@example.com',
    };
    await signUpVerified(server, account);
    const res = await request(server.app)
      .post('/login')
      .send({ id: account.id, password: account.password })
      .expect(200);

    const cookies = ([] as string[]).concat(res.headers['set-cookie'] ?? []);
    const loginToken = cookies
      .find((c) => c.startsWith('smpark-auth='))
      ?.split(';')[0]
      .slice('smpark-auth='.length);
    expect(loginToken).toBeTruthy();

    // 리소스 서버가 쓰는 키(OAuth access 비밀키)로는 서명 검증이 되지 않아야 한다
    expect(() =>
      jwt.verify(loginToken as string, process.env.OAUTH_ACCESS_SECRET_KEY as string),
    ).toThrow();
  });
});
