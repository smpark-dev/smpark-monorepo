import request from 'supertest';

import { oauthFlow } from '@tests/helpers/oauthFlow';
import { PKCE_PARAMS, PKCE_VERIFIER } from '@tests/helpers/pkce';
import { startTestServer, type TestServer } from '@tests/helpers/testServer';

import type { OAuthClient } from '@tests/helpers/oauthFlow';

/**
 * 상태 코드와 토큰 오류 코드 정리 (RFC 6749 5.2)
 * - 토큰 요청이 실패하면 응답에 표준 오류 코드(error)를 넣는다. 사람용 message는 그대로 둔다.
 * - 400: 요청 내용이 잘못됨(invalid_request, invalid_grant, unsupported_grant_type)
 * - 401: 앱 인증 실패(invalid_client) + WWW-Authenticate 헤더
 */
describe('상태 코드와 토큰 오류 코드', () => {
  let server: TestServer;
  let flow: ReturnType<typeof oauthFlow>;
  let app: OAuthClient;

  const token = (body: Record<string, string>, auth = app) =>
    request(server.app).post('/oauth/token').auth(auth.client_id, auth.client_secret).send(body);

  beforeAll(async () => {
    server = await startTestServer();
    flow = oauthFlow(server);
    app = await flow.registerApp('oerrown', 3071);
  });

  afterAll(async () => {
    await server?.stop();
  });

  describe('앱 인증 실패: 401 invalid_client', () => {
    it('secret이 틀리면', async () => {
      const res = await token(
        { grant_type: 'authorization_code', code: 'x' },
        { ...app, client_secret: 'wrong' },
      );

      expect(res.status).toBe(401);
      expect(res.body.error).toBe('invalid_client');
      expect(res.headers['www-authenticate']).toContain('Basic');
    });

    it('Basic 인증 헤더가 없으면', async () => {
      const res = await request(server.app)
        .post('/oauth/token')
        .send({ grant_type: 'authorization_code', code: 'x' });

      expect(res.status).toBe(401);
      expect(res.body.error).toBe('invalid_client');
    });
  });

  describe('grant_type', () => {
    it('지원하지 않는 값이면 400 unsupported_grant_type (예전: 확인 없이 code 경로로 흘러감)', async () => {
      const res = await token({ grant_type: 'password' });

      expect(res.status).toBe(400);
      expect(res.body.error).toBe('unsupported_grant_type');
    });

    it('없으면 400 invalid_request', async () => {
      const res = await token({ code: 'x' });

      expect(res.status).toBe(400);
      expect(res.body.error).toBe('invalid_request');
    });
  });

  describe('잘못된 code: 400 invalid_grant', () => {
    it('없는 code', async () => {
      const res = await token({ grant_type: 'authorization_code', code: 'no-such-code' });

      expect(res.status).toBe(400);
      expect(res.body.error).toBe('invalid_grant');
    });

    it('만료된 code (예전: 401)', async () => {
      const user = await flow.loginAs('oerr1');
      const code = await flow.getCode(user, app);
      await server.database
        .getCollection('authorization_codes')
        .updateOne({ code }, { $set: { expiresAt: new Date(Date.now() - 60_000) } });

      const res = await flow.exchangeCode(app, code);

      expect(res.status).toBe(400);
      expect(res.body.error).toBe('invalid_grant');
    });

    it('redirect_uri가 다르면 (예전: 401)', async () => {
      const user = await flow.loginAs('oerr2');
      const code = await flow.getCode(user, app);

      const res = await token({
        grant_type: 'authorization_code',
        code,
        redirect_uri: 'http://127.0.0.1:9999/other',
        code_verifier: PKCE_VERIFIER,
      });

      expect(res.status).toBe(400);
      expect(res.body.error).toBe('invalid_grant');
    });
  });

  it('폼 형식(NextAuth 방식)으로 보낸 토큰 요청도 오류를 JSON으로 준다', async () => {
    const res = await request(server.app)
      .post('/oauth/token')
      .auth(app.client_id, app.client_secret)
      .type('form')
      .send({ grant_type: 'authorization_code', code: 'no-such-code' });

    expect(res.status).toBe(400);
    expect(res.body).toMatchObject({ error: 'invalid_grant' });
    expect(res.body.message).toBeTruthy();
  });

  it('인가 요청의 response_type이 code가 아니면 400 (예전: 401)', async () => {
    const res = await request(server.app).get(
      `/oauth/authorize?${new URLSearchParams({
        client_id: app.client_id,
        redirect_uri: app.redirectUri,
        response_type: 'token',
        state: 'st',
        scope: 'id',
        ...PKCE_PARAMS,
      })}`,
    );

    expect(res.status).toBe(400);
  });

  it('자격 증명 생성에서 아무 항목도 고르지 않으면 400 (요청 검사와 유스케이스 모두 400으로 맞춤)', async () => {
    const owner = await flow.loginAs('oerrown2');

    const res = await owner
      .patch('/oauth/credential')
      .send({ client_id: false, client_secret: false, api_key: false });

    expect(res.status).toBe(400);
  });
});
