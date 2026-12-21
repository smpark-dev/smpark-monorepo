import request from 'supertest';

import { LOGIN_MAX_FAILURES } from '@application/user/usecases/LoginUserUseCase';
import { makeAccount, signUpVerified } from '@tests/helpers/accounts';
import { oauthFlow, sha256 } from '@tests/helpers/oauthFlow';
import { startTestServer, type TestServer } from '@tests/helpers/testServer';

import type { OAuthClient, OAuthTokens } from '@tests/helpers/oauthFlow';

/**
 * 보안 사건 로그
 * 예전: 로그인 실패·잠금, refresh 토큰 재사용(탈취 의심) 같은 사건이 어디에도 남지 않았다.
 * 지금: 사건마다 한 줄씩 남긴다. 비밀번호·토큰·client_secret 원문은 남기지 않는다.
 */
describe('보안 사건 로그', () => {
  let server: TestServer;
  let flow: ReturnType<typeof oauthFlow>;
  let app: OAuthClient;
  let tokens: OAuthTokens;
  const PASSWORD = makeAccount('seclogusr').password;

  const eventsOf = (name: string) => server.securityLog.events.filter((e) => e.event === name);

  beforeAll(async () => {
    server = await startTestServer();
    flow = oauthFlow(server);
    app = await flow.registerApp('seclogown', 3201);
    const user = await flow.loginAs('seclogusr');
    tokens = await flow.getTokens(user, app);
  });

  afterAll(async () => {
    // 어떤 사건에도 비밀 값이 들어가면 안 된다
    const all = JSON.stringify(server?.securityLog.events ?? []);
    [PASSWORD, tokens?.access_token, tokens?.refresh_token, app?.client_secret]
      .filter(Boolean)
      .forEach((secret) => expect(all).not.toContain(secret));
    await server?.stop();
  });

  it('앱 비밀번호를 발급하면 누가 어느 앱에 발급했는지 남긴다(원문은 남기지 않는다)', () => {
    expect(eventsOf('client_secret_issued')).toEqual([
      expect.objectContaining({ ownerId: 'seclogown', clientId: app.client_id }),
    ]);
  });

  it('로그인 실패를 아이디·횟수·IP와 함께 남기고, 잠기는 순간 한 번 잠금을 남긴다', async () => {
    await signUpVerified(server, makeAccount('seclogfail'));
    for (let i = 0; i < LOGIN_MAX_FAILURES; i += 1) {
      // eslint-disable-next-line no-await-in-loop
      await request(server.app)
        .post('/login')
        .send({ id: 'seclogfail', password: 'Wrong-pass-1!' });
    }
    // 잠긴 뒤 한 번 더 시도해도 잠금 사건이 또 남지는 않는다
    await request(server.app).post('/login').send({ id: 'seclogfail', password: 'Wrong-pass-1!' });

    const failed = eventsOf('login_failed').filter((e) => e.loginId === 'seclogfail');
    expect(failed).toHaveLength(LOGIN_MAX_FAILURES);
    expect(failed[0].ip).toBeTruthy();
    expect(failed.map((e) => e.failures)).toEqual([1, 2, 3, 4, 5]);
    expect(eventsOf('login_locked')).toEqual([
      expect.objectContaining({ loginId: 'seclogfail', lockSeconds: 900 }),
    ]);
  });

  it('client_secret이 틀리면 앱 인증 실패를 남긴다', async () => {
    await request(server.app)
      .post('/oauth/token')
      .auth(app.client_id, 'wrong-secret')
      .send({ grant_type: 'refresh_token', refresh_token: tokens.refresh_token })
      .expect(401);
    expect(eventsOf('client_auth_failed')).toEqual([
      expect.objectContaining({ endpoint: 'token', clientId: app.client_id }),
    ]);
  });

  it('유예 시간이 지난 refresh 토큰 재사용을 남긴다(누구의, 어느 앱의, 어느 묶음인지)', async () => {
    await flow.refreshWith(app, tokens.refresh_token).expect(200);
    // 유예 시간이 지난 것처럼 처음 사용 시각을 1분 전으로 옮긴다
    await server.database
      .getCollection('refresh_tokens')
      .updateOne(
        { tokenHash: sha256(tokens.refresh_token) },
        { $set: { usedAt: new Date(Date.now() - 60_000) } },
      );
    await flow.refreshWith(app, tokens.refresh_token).expect(400);

    const [reuse] = eventsOf('refresh_reuse_detected');
    expect(reuse).toMatchObject({ userId: 'seclogusr', clientId: app.client_id });
    expect(reuse.familyId).toBeTruthy();
  });

  it('토큰 폐기 요청을 남긴다', async () => {
    await request(server.app)
      .post('/oauth/revoke')
      .auth(app.client_id, app.client_secret)
      .type('form')
      .send({ token: tokens.refresh_token })
      .expect(200);
    expect(eventsOf('token_revoked')).toEqual([
      expect.objectContaining({ clientId: app.client_id }),
    ]);
  });
});
