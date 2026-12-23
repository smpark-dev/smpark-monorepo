import request from 'supertest';

import { oauthFlow, type OAuthClient } from '@tests/helpers/oauthFlow';
import { PKCE_PARAMS } from '@tests/helpers/pkce';
import { startTestServer, type TestServer } from '@tests/helpers/testServer';

/**
 * 앱 주인이 "제공할 정보"를 줄였을 때. 앱이 여전히 id·name·email을 모두 요청하는 상황이다.
 */
describe('제공할 정보를 줄인 앱', () => {
  let server: TestServer;
  let flow: ReturnType<typeof oauthFlow>;
  let app: OAuthClient;
  let owner: ReturnType<typeof request.agent>;

  const allow = (clientAllowedScopes: object) =>
    owner
      .put('/oauth/register')
      .send({
        application_name: 'shop',
        redirect_uri: app.redirectUri,
        address_uri: new URL(app.redirectUri).origin,
        clientAllowedScopes,
      })
      .expect(200);
  const authorize = (user: ReturnType<typeof request.agent>) =>
    user.get('/oauth/authorize').query({
      client_id: app.client_id,
      redirect_uri: app.redirectUri,
      response_type: 'code',
      ...PKCE_PARAMS,
      state: 'st',
      scope: 'openid name email',
    });
  const userInfo = async (accessToken: string) =>
    (
      await request(server.app)
        .get('/oauth/userinfo')
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(200)
    ).body;
  const items = (html: string) => [...html.matchAll(/<li>(.*?)<\/li>/g)].map(([, item]) => item);

  beforeAll(async () => {
    server = await startTestServer();
    flow = oauthFlow(server);
    app = await flow.registerApp('narrowowner', 3404);
    owner = request.agent(server.app);
    await owner.post('/login').send({ id: 'narrowowner', password: 'Demo1234!' }).expect(200);
  });
  afterAll(() => server?.stop());

  it('동의 화면에는 어느 앱인지와, 앱이 요청했어도 허용한 것만 보인다', async () => {
    const user = await flow.loginAs('newvisitor');
    expect(items((await authorize(user)).text)).toEqual(['아이디', '이메일', '이름']);

    await allow({ id: true, email: false, name: false });
    const narrowed = await authorize(user);
    expect(narrowed.text).toContain('shop');
    expect(items(narrowed.text)).toEqual(['아이디']);
  });

  it('예전에 모두 동의한 사용자의 정보도 줄인 만큼만 준다', async () => {
    await allow({ id: true, email: true, name: true });
    const user = await flow.loginAs('oldvisitor');
    expect(items((await authorize(user)).text)).toHaveLength(3);
    await user.post('/oauth/consent').type('form').send({ consent: 'agree' }).expect(302);
    const before = await flow.getTokens(user, app);
    expect(await userInfo(before.access_token)).toHaveProperty('email');

    await allow({ id: true, email: false, name: false });
    const onlyId = { sub: 'oldvisitor', id: 'oldvisitor' };
    const again = await flow.getTokens(user, app);
    expect(await userInfo(again.access_token)).toEqual(onlyId);
    // 로그인해 둔 채로 토큰만 새로 받아도 같다
    const refreshed = await flow.refreshWith(app, before.refresh_token).expect(200);
    expect(await userInfo(refreshed.body.access_token)).toEqual(onlyId);
  });
});
