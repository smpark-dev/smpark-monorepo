import request from 'supertest';

import { oauthFlow } from '@tests/helpers/oauthFlow';
import { PKCE_PARAMS } from '@tests/helpers/pkce';
import { startTestServer, type TestServer } from '@tests/helpers/testServer';

import type { OAuthClient } from '@tests/helpers/oauthFlow';

/**
 * 앱 로그인 화면(space 등에서 넘어오는 로그인 화면)의 나갈 길
 * - 회원가입 링크: 가입 뒤 이 인가 요청으로 돌아오도록 returnTo를 함께 넘긴다
 * - 취소 링크: 앱으로 error=access_denied와 state를 보낸다(RFC 6749 4.1.2.1)
 * returnTo는 이 서버의 인가 주소(/oauth/authorize?…)만 허용한다(오픈 리다이렉트 방지).
 */
describe('앱 로그인 화면의 회원가입·취소 링크', () => {
  let server: TestServer;
  let flow: ReturnType<typeof oauthFlow>;
  let app: OAuthClient;

  const authorizePath = (redirectUri: string, clientId = app.client_id) =>
    `/oauth/authorize?${new URLSearchParams({
      client_id: clientId,
      redirect_uri: redirectUri,
      response_type: 'code',
      state: 'st-9',
      scope: 'id',
      ...PKCE_PARAMS,
    })}`;

  // pug가 속성값의 &를 &amp;로 바꾸므로 되돌려서 비교한다
  const unescape = (html: string) => html.replace(/&amp;/g, '&');
  const hrefOf = (html: string, text: string) => {
    const match = new RegExp(`<a[^>]*href="([^"]*)"[^>]*>[^<]*${text}`).exec(html);
    return match ? unescape(match[1]) : undefined;
  };

  beforeAll(async () => {
    server = await startTestServer();
    flow = oauthFlow(server);
    app = await flow.registerApp('linkown', 3111);
  });

  afterAll(async () => {
    await server?.stop();
  });

  it('회원가입 링크는 지금 인가 주소를 returnTo로 넘긴다', async () => {
    const path = authorizePath(app.redirectUri);
    const page = await request(server.app).get(path).expect(200);

    const href = hrefOf(page.text, '회원가입');

    expect(href).toBe(`/register?returnTo=${encodeURIComponent(path)}`);
  });

  it('취소 링크는 앱으로 access_denied와 state를 보낸다', async () => {
    const page = await request(server.app).get(authorizePath(app.redirectUri)).expect(200);

    const url = new URL(hrefOf(page.text, '취소하고 앱으로 돌아가기') as string);

    expect(`${url.origin}${url.pathname}`).toBe(app.redirectUri);
    expect(url.searchParams.get('error')).toBe('access_denied');
    expect(url.searchParams.get('state')).toBe('st-9');
  });

  it('redirect_uri에 원래 있던 값은 그대로 두고 오류를 더한다', async () => {
    const owner = await flow.loginAs('linkown2');
    const cred = await owner
      .patch('/oauth/credential')
      .send({ client_id: true, client_secret: true, api_key: true })
      .expect(200);
    const redirectUri = 'https://app.example/cb?from=space';
    await owner
      .put('/oauth/register')
      .send({
        application_name: 'q-app',
        redirect_uri: redirectUri,
        address_uri: 'https://app.example',
        clientAllowedScopes: { id: true, email: true, name: true },
      })
      .expect(200);

    const page = await request(server.app)
      .get(authorizePath(redirectUri, cred.body.client.client_id))
      .expect(200);
    const url = new URL(hrefOf(page.text, '취소하고 앱으로 돌아가기') as string);

    expect(url.searchParams.get('from')).toBe('space');
    expect(url.searchParams.get('error')).toBe('access_denied');
  });

  it('가입 화면은 검사를 통과한 returnTo로 돌아갈 준비를 한다', async () => {
    const returnTo = authorizePath(app.redirectUri);
    const page = await request(server.app)
      .get(`/register?returnTo=${encodeURIComponent(returnTo)}`)
      .expect(200);

    expect(unescape(page.text)).toContain(`data-return-to="${returnTo}"`);
    expect(hrefOf(page.text, '로그인')).toBe(returnTo);
  });

  it.each([
    ['다른 사이트', 'https://evil.example/oauth/authorize?x=1'],
    ['// 로 시작', '//evil.example/oauth/authorize?x=1'],
    ['다른 경로', '/oauth/register'],
    ['역슬래시', '/oauth/authorize?\\evil'],
  ])('returnTo가 %s이면 무시한다', async (_, returnTo) => {
    const page = await request(server.app)
      .get(`/register?returnTo=${encodeURIComponent(returnTo)}`)
      .expect(200);

    expect(page.text).not.toContain('data-return-to');
    expect(hrefOf(page.text, '로그인')).toBe('/login');
  });
});
