import { oauthFlow } from '@tests/helpers/oauthFlow';
import { startTestServer, type TestServer } from '@tests/helpers/testServer';

/**
 * 화면 요청의 오류 처리
 *
 * 예전 동작(staging에서 실제로 겪은 일)
 * 1. 이미 로그인한 사용자가 등록되지 않은 client_id로 /oauth/authorize에 오면,
 *    오류 처리기가 401이라는 이유로 이유 없는 로그인 화면을 보여 줬다.
 * 2. 그 화면에서 로그인을 누르면 POST /login이 "이미 로그인됨"으로 302를 주고,
 *    화면 스크립트가 HTML을 JSON으로 읽다가 "Unexpected token '<'"를 띄웠다.
 */
describe('화면 요청의 오류는 이유를 보여 준다', () => {
  let server: TestServer;
  let flow: ReturnType<typeof oauthFlow>;

  beforeAll(async () => {
    server = await startTestServer();
    flow = oauthFlow(server);
  });

  afterAll(async () => {
    await server?.stop();
  });

  it('등록되지 않은 앱으로 인가 요청하면 로그인 화면이 아니라 이유가 적힌 오류 화면을 보여 준다', async () => {
    const user = await flow.loginAs('errpage1');
    const query = new URLSearchParams({
      client_id: 'no-such-client',
      redirect_uri: 'http://127.0.0.1:3001/callback',
      response_type: 'code',
      state: 'st',
      scope: 'id',
    });

    const res = await user.get(`/oauth/authorize?${query}`);

    expect(res.status).toBe(401);
    expect(res.text).toContain('등록되지 않은 클라이언트 아이디 입니다.');
    expect(res.text).toContain('Something went wrong');
    expect(res.text).not.toContain('loginForm');
  });

  it('이미 로그인한 상태에서 화면 스크립트가 로그인을 요청하면 302가 아니라 JSON으로 갈 곳을 알려 준다', async () => {
    const user = await flow.loginAs('errpage2');

    const res = await user
      .post('/login')
      .set('Content-Type', 'application/json')
      .send({ id: 'errpage2', password: 'Demo1234!' });

    expect(res.status).toBe(200);
    expect(res.body.redirect).toBe('/oauth/register');
  });

  it('JSON이 아닌 요청(주소창, 폼)은 예전처럼 리다이렉트한다', async () => {
    const user = await flow.loginAs('errpage3');

    const res = await user.get('/login');

    expect(res.status).toBe(302);
  });
});
