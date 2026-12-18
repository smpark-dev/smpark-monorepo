import { oauthFlow, sha256 } from '@tests/helpers/oauthFlow';
import { startTestServer, type TestServer } from '@tests/helpers/testServer';

import type { OAuthClient } from '@tests/helpers/oauthFlow';

/**
 * 데이터 모델 2단계: refresh 토큰과 code를 사용자 × 앱 단위로 저장한다.
 *
 * 예전에는 토큰과 code를 사용자 id 하나로 덮어써서(upsert { id: userId }),
 * 앱 B로 로그인하면 앱 A의 refresh 토큰과 code가 사라졌다. refresh 토큰은 원문으로 저장됐다.
 * 지금은 하나당 문서 하나로 저장하고, refresh 토큰은 SHA-256 해시로만 저장한다.
 */
describe('토큰과 code는 앱마다 따로 저장된다', () => {
  let server: TestServer;
  let flow: ReturnType<typeof oauthFlow>;
  let appA: OAuthClient;
  let appB: OAuthClient;

  beforeAll(async () => {
    server = await startTestServer();
    flow = oauthFlow(server);
    appA = await flow.registerApp('tpaowna', 3021);
    appB = await flow.registerApp('tpaownb', 3022);
  });

  afterAll(async () => {
    await server?.stop();
  });

  it('앱 B로 로그인해도 앱 A의 refresh 토큰은 그대로 쓸 수 있다', async () => {
    const user = await flow.loginAs('tpa1');
    const tokensA = await flow.getTokens(user, appA);
    await flow.getTokens(user, appB);

    await flow.refreshWith(appA, tokensA.refresh_token).expect(200);
  });

  it('앱 B의 code를 받아도 먼저 받은 앱 A의 code는 그대로 쓸 수 있다', async () => {
    const user = await flow.loginAs('tpa2');
    const codeA = await flow.getCode(user, appA);
    await flow.getCode(user, appB);

    await flow.exchangeCode(appA, codeA).expect(200);
  });

  it('refresh 토큰은 원문이 아니라 해시로 저장된다', async () => {
    const user = await flow.loginAs('tpa3');
    const tokens = await flow.getTokens(user, appA);
    const refreshTokens = server.database.getCollection('refresh_tokens');

    expect(await refreshTokens.findOne({ tokenHash: sha256(tokens.refresh_token) })).toBeTruthy();
    expect(JSON.stringify(await refreshTokens.find().toArray())).not.toContain(
      tokens.refresh_token,
    );
  });
});
