import { createPublicKey } from 'crypto';

import jwt from 'jsonwebtoken';
import request from 'supertest';

import { signUpVerified } from '@tests/helpers/accounts';
import { startTestServer, type TestServer } from '@tests/helpers/testServer';

/**
 * 반대 방향: 로그인 토큰(smpark-auth 쿠키)을 OAuth access token처럼 쓸 수 없어야 한다.
 * 리소스 서버는 access 토큰 공개키(JWKS, RS256)로 서명을 확인한다.
 * 로그인 토큰은 로그인 전용 비밀키(HS256)로 서명하므로, 리소스 서버의 검증을 통과하지 못해야 한다.
 */
describe('로그인 토큰은 access 토큰 공개키로 검증되지 않는다', () => {
  let server: TestServer;

  beforeAll(async () => {
    server = await startTestServer();
  });

  afterAll(async () => {
    await server?.stop();
  });

  it('smpark-auth 쿠키의 토큰을 JWKS 공개키(RS256)로 검증하면 실패한다', async () => {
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

    // 리소스 서버와 같은 방식(JWKS 공개키, RS256만 허용)으로는 검증되지 않아야 한다
    const jwks = await request(server.app).get('/.well-known/jwks.json').expect(200);
    const publicKey = createPublicKey({ key: jwks.body.keys[0], format: 'jwk' });
    expect(() => jwt.verify(loginToken as string, publicKey, { algorithms: ['RS256'] })).toThrow();
  });
});
