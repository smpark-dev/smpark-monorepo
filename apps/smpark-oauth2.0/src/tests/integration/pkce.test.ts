import request from 'supertest';

import { oauthFlow } from '@tests/helpers/oauthFlow';
import { PKCE_PARAMS } from '@tests/helpers/pkce';
import { startTestServer, type TestServer } from '@tests/helpers/testServer';

import type { OAuthClient } from '@tests/helpers/oauthFlow';

/**
 * 데이터 모델 4단계: PKCE(RFC 7636), 모든 앱 필수, S256만 허용
 *
 * 앱이 로그인을 시작할 때 code_verifier를 만들고 그 해시(code_challenge)만 보낸다.
 * code를 토큰으로 바꿀 때 code_verifier를 내야 하므로, code만 가로챈 사람은 토큰을 받을 수 없다.
 */
describe('PKCE', () => {
  let server: TestServer;
  let flow: ReturnType<typeof oauthFlow>;
  let app: OAuthClient;

  const authorize = (agent: ReturnType<typeof request.agent>, pkce: Record<string, string>) =>
    agent.get(
      `/oauth/authorize?${new URLSearchParams({
        client_id: app.client_id,
        redirect_uri: app.redirectUri,
        response_type: 'code',
        state: 'st',
        scope: 'id',
        ...pkce,
      })}`,
    );

  beforeAll(async () => {
    server = await startTestServer();
    flow = oauthFlow(server);
    app = await flow.registerApp('pkceown', 3051);
  });

  afterAll(async () => {
    await server?.stop();
  });

  it('code_challenge가 없는 인가 요청은 거절한다(필수)', async () => {
    const user = await flow.loginAs('pkce1');

    const res = await authorize(user, {});

    expect(res.status).toBe(400);
    expect(res.text).toContain('code_challenge가 필요합니다');
  });

  it('plain 방식은 거절한다(S256만 허용)', async () => {
    const user = await flow.loginAs('pkce2');

    const res = await authorize(user, { ...PKCE_PARAMS, code_challenge_method: 'plain' });

    expect(res.status).toBe(400);
    expect(res.text).toContain('S256만 지원합니다');
  });

  it('code_verifier 없이 code를 바꾸려 하면 거절한다(code만 가로챈 경우)', async () => {
    const user = await flow.loginAs('pkce3');
    const code = await flow.getCode(user, app);

    const res = await flow.exchangeCode(app, code, '');

    expect(res.status).toBe(400);
    expect(res.body.access_token).toBeUndefined();
  });

  it('다른 code_verifier로는 토큰을 받을 수 없다', async () => {
    const user = await flow.loginAs('pkce4');
    const code = await flow.getCode(user, app);

    const res = await flow.exchangeCode(app, code, 'x'.repeat(43));

    expect(res.status).toBe(400);
    expect(res.body.access_token).toBeUndefined();
  });

  it('이미 동의해서 바로 code를 받는 경우에도 PKCE를 확인한다', async () => {
    const user = await flow.loginAs('pkce5');
    await flow.getTokens(user, app); // 첫 로그인: 동의 화면을 거친다
    const code = await flow.getCode(user, app); // 두 번째: 동의 화면 없이 바로 code

    await flow.exchangeCode(app, code, 'y'.repeat(43)).expect(400);
  });

  it('로그인하지 않은 사용자가 앱 로그인 화면에서 로그인해도 PKCE 값이 이어진다', async () => {
    await flow.loginAs('pkce6'); // 가입만 해 둔다
    const anonymous = request.agent(server.app);

    // 1. 로그인 화면에 PKCE 값이 숨은 필드로 담긴다
    const page = await authorize(anonymous, PKCE_PARAMS).expect(200);
    expect(page.text).toContain(PKCE_PARAMS.code_challenge);

    // 2. 로그인하면 PKCE 값을 담은 인가 주소로 다시 보낸다
    const login = await anonymous
      .post('/oauth/authorize')
      .set('Content-Type', 'application/json')
      .send({
        id: 'pkce6',
        password: 'Demo1234!',
        client_id: app.client_id,
        redirect_uri: app.redirectUri,
        response_type: 'code',
        state: 'st',
        scope: 'id',
        ...PKCE_PARAMS,
      })
      .expect(200);
    const next = new URL(login.body.redirect, 'http://localhost');
    expect(next.searchParams.get('code_challenge')).toBe(PKCE_PARAMS.code_challenge);
    expect(next.searchParams.get('code_challenge_method')).toBe('S256');
  });
});
