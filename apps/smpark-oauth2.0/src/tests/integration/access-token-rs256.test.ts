import { createPublicKey } from 'crypto';

import jwt from 'jsonwebtoken';
import request from 'supertest';

import { oauthFlow } from '@tests/helpers/oauthFlow';
import { startTestServer, type TestServer } from '@tests/helpers/testServer';

/**
 * access 토큰은 RS256(개인키)으로 서명하고, 공개키는 /.well-known/jwks.json 으로 공개한다.
 * 예전: access 토큰을 HS256 공유 비밀키로 서명해서 리소스 서버도 같은 비밀키를 가져야 했다.
 *       리소스 서버의 키가 새면 누구나 access 토큰을 만들 수 있었다.
 * 지금: 리소스 서버는 공개키만 가진다. 공개키로는 검증만 되고 토큰을 만들 수 없다.
 */
describe('access 토큰 RS256 서명 + JWKS 공개', () => {
  let server: TestServer;
  let tokens: { access_token: string; refresh_token: string };
  let appClientId: string;

  beforeAll(async () => {
    server = await startTestServer();
    const flow = oauthFlow(server);
    const app = await flow.registerApp('rsowner1', 3101);
    appClientId = app.client_id;
    const user = await flow.loginAs('rsuser01');
    tokens = await flow.getTokens(user, app);
  });

  afterAll(async () => {
    await server?.stop();
  });

  const fetchJwks = async () => {
    const res = await request(server.app).get('/.well-known/jwks.json').expect(200);
    return res.body.keys as Array<Record<string, string>>;
  };

  it('JWKS에 RSA 공개키 하나가 kid와 함께 있고, 개인키 정보는 없다', async () => {
    const keys = await fetchJwks();
    expect(keys).toHaveLength(1);
    expect(keys[0]).toMatchObject({ kty: 'RSA', alg: 'RS256', use: 'sig' });
    expect(keys[0].kid).toBeTruthy();
    // d, p, q 등은 개인키 값이다. 공개되면 안 된다
    ['d', 'p', 'q', 'dp', 'dq', 'qi'].forEach((name) => expect(keys[0][name]).toBeUndefined());
  });

  it('access 토큰은 RS256 + kid로 서명되고, JWKS 공개키로 검증된다', async () => {
    const [jwk] = await fetchJwks();
    const header = jwt.decode(tokens.access_token, { complete: true })?.header;
    expect(header).toMatchObject({ alg: 'RS256', kid: jwk.kid });

    const publicKey = createPublicKey({ key: jwk, format: 'jwk' });
    const payload = jwt.verify(tokens.access_token, publicKey, {
      algorithms: ['RS256'],
      issuer: process.env.OAUTH_ISSUER,
    }) as jwt.JwtPayload;
    // aud = 리소스 서버 이름, client_id = 이 앱(RFC 9068)
    expect(payload.aud).toBe('smpark-resource');
    expect(payload.client_id).toBe(appClientId);
    expect(payload.sub).toBe('rsuser01');
  });

  it('refresh 토큰은 그대로 HS256이라 공개키로는 검증되지 않는다', async () => {
    const [jwk] = await fetchJwks();
    expect(jwt.decode(tokens.refresh_token, { complete: true })?.header.alg).toBe('HS256');
    const publicKey = createPublicKey({ key: jwk, format: 'jwk' });
    expect(() => jwt.verify(tokens.refresh_token, publicKey, { algorithms: ['RS256'] })).toThrow();
  });
});
