import request from 'supertest';

import { oauthFlow } from '@tests/helpers/oauthFlow';
import { PKCE_PARAMS } from '@tests/helpers/pkce';
import { startTestServer, type TestServer } from '@tests/helpers/testServer';

/**
 * 앱 주소(redirect_uri, address_uri) 규칙: Google OAuth의 리디렉션 URI 규칙과 같게
 * - https://로 시작하는 전체 주소만. 로컬 개발 주소(localhost, 127.0.0.1, [::1])만 http 허용
 * - IP 주소 호스트 불가(로컬 IP 예외), #fragment·user:password@·* 불가
 * 예전에는 등록할 때 주소를 검사하지 않았고, 인가 요청의 검사도 scheme 없는 주소(evil.com/cb)를 통과시켰다.
 * (요청 제한이 1분 50회라, 앱 주인 한 명으로 여러 주소를 저장해 본다)
 */
describe('앱 주소 규칙', () => {
  let server: TestServer;
  let flow: ReturnType<typeof oauthFlow>;
  let owner: ReturnType<typeof request.agent>;

  const save = (redirectUri: string, addressUri = 'https://app.example') =>
    owner.put('/oauth/register').send({
      application_name: 'ru-app',
      redirect_uri: redirectUri,
      address_uri: addressUri,
      clientAllowedScopes: { id: true, email: true, name: true },
    });

  beforeAll(async () => {
    server = await startTestServer();
    flow = oauthFlow(server);
    owner = await flow.loginAs('ruowner');
    await owner
      .patch('/oauth/credential')
      .send({ client_id: true, client_secret: true, api_key: true })
      .expect(200);
  });

  afterAll(async () => {
    await server?.stop();
  });

  it.each([
    ['https 주소', 'https://app.example/callback'],
    ['로컬 개발 http (127.0.0.1)', 'http://127.0.0.1:3000/callback'],
    ['로컬 개발 http (localhost)', 'http://localhost:3000/callback'],
    ['로컬 개발 http (::1)', 'http://[::1]:3000/callback'],
  ])('%s는 등록된다', async (_, uri) => {
    await save(uri).expect(200);
  });

  it.each([
    ['로컬이 아닌 http', 'http://app.example/callback'],
    ['scheme 없는 주소', 'app.example/callback'],
    ['IP 주소 호스트', 'https://203.0.113.10/callback'],
    ['#fragment 포함', 'https://app.example/callback#x'],
    ['user:password@ 포함', 'https://user:pw@app.example/callback'],
    ['* 포함', 'https://*.app.example/callback'],
    // 문자열로 바로 쓰면 lint(no-script-url)가 막아서 이어 붙인다
    ['자바스크립트 실행 주소', ['javascript', 'alert(1)'].join(':')],
  ])('%s는 등록할 수 없다(400)', async (_, uri) => {
    const res = await save(uri);

    expect(res.status).toBe(400);
    expect(res.body.message).toContain('https://');
  });

  it('홈페이지 주소(address_uri)도 같은 규칙을 따른다', async () => {
    await save('https://app.example/callback', 'http://app.example').expect(400);
  });

  it('인가 요청에서도 규칙에 맞지 않는 redirect_uri는 오류 화면(400)', async () => {
    const app = await flow.registerApp('ruauth', 3081);

    const res = await request(server.app).get(
      `/oauth/authorize?${new URLSearchParams({
        client_id: app.client_id,
        redirect_uri: 'http://app.example/callback',
        response_type: 'code',
        state: 'st',
        scope: 'id',
        ...PKCE_PARAMS,
      })}`,
    );

    expect(res.status).toBe(400);
    expect(res.text).not.toContain('oauthLoginForm');
  });
});
