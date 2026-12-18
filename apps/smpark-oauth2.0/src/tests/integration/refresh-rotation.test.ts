import { oauthFlow, sha256 } from '@tests/helpers/oauthFlow';
import { startTestServer, type TestServer } from '@tests/helpers/testServer';

import type { OAuthClient, OAuthTokens } from '@tests/helpers/oauthFlow';

/**
 * refresh 토큰 회전 + 재사용 감지 (RFC 9700 4.14.2)
 * - refresh 토큰을 쓰면 새 토큰을 주고, 쓴 토큰은 "사용함"으로 표시한다(회전).
 * - 유예 시간(10초) 안의 재사용은 허용한다(탭 여러 개, 재시도 같은 동시 요청).
 * - 유예 시간이 지난 재사용은 탈취로 보고 같은 로그인 묶음(family)을 모두 폐기한다.
 */
describe('refresh 토큰 회전', () => {
  let server: TestServer;
  let flow: ReturnType<typeof oauthFlow>;
  let app: OAuthClient;

  // 유예 시간이 지난 것처럼 만든다: 처음 사용 시각을 1분 전으로 옮긴다
  const pretendUsedLongAgo = async (refreshToken: string) => {
    await server.database
      .getCollection('refresh_tokens')
      .updateOne(
        { tokenHash: sha256(refreshToken) },
        { $set: { usedAt: new Date(Date.now() - 60_000) } },
      );
  };

  beforeAll(async () => {
    server = await startTestServer();
    flow = oauthFlow(server);
    app = await flow.registerApp('rotown', 3031);
  });

  afterAll(async () => {
    await server?.stop();
  });

  it('refresh하면 새 refresh 토큰을 주고, 새 토큰으로 다시 refresh할 수 있다', async () => {
    const user = await flow.loginAs('rot1');
    const first = await flow.getTokens(user, app);

    const second = (await flow.refreshWith(app, first.refresh_token).expect(200))
      .body as OAuthTokens;
    expect(second.refresh_token).not.toBe(first.refresh_token);

    await flow.refreshWith(app, second.refresh_token).expect(200);
  });

  it('같은 refresh 토큰으로 동시에 두 번 요청해도 둘 다 성공한다(유예 시간)', async () => {
    const user = await flow.loginAs('rot2');
    const tokens = await flow.getTokens(user, app);

    const [r1, r2] = await Promise.all([
      flow.refreshWith(app, tokens.refresh_token),
      flow.refreshWith(app, tokens.refresh_token),
    ]);

    expect([r1.status, r2.status]).toEqual([200, 200]);
  });

  it('유예 시간이 지나 다시 쓰면 거절하고, 같은 묶음의 새 토큰까지 모두 폐기한다', async () => {
    const user = await flow.loginAs('rot3');
    const first = await flow.getTokens(user, app);
    const second = (await flow.refreshWith(app, first.refresh_token).expect(200))
      .body as OAuthTokens;
    await pretendUsedLongAgo(first.refresh_token);

    // 탈취된 옛 토큰이 다시 들어온 상황
    const reuse = await flow.refreshWith(app, first.refresh_token);
    expect(reuse.status).toBe(400);
    expect(reuse.body.access_token).toBeUndefined();

    // 회전으로 받은 새 토큰도 함께 폐기됐다
    await flow.refreshWith(app, second.refresh_token).expect(400);
  });

  it('재사용 감지는 그 로그인 묶음만 폐기한다(다른 로그인의 토큰은 유지)', async () => {
    const user = await flow.loginAs('rot4');
    const login1 = await flow.getTokens(user, app);
    const login2 = await flow.getTokens(user, app);
    await flow.refreshWith(app, login1.refresh_token).expect(200);
    await pretendUsedLongAgo(login1.refresh_token);

    await flow.refreshWith(app, login1.refresh_token).expect(400);

    await flow.refreshWith(app, login2.refresh_token).expect(200);
  });
});
