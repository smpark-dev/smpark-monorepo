import request from 'supertest';

import { signUpVerified } from '@tests/helpers/accounts';
import { startTestServer, type TestServer } from '@tests/helpers/testServer';

// 테스트 장비가 동작하는지 확인하는 최소 테스트: 회원가입 → 로그인
describe('테스트 서버 기본 동작', () => {
  let server: TestServer;

  beforeAll(async () => {
    server = await startTestServer();
  });

  afterAll(async () => {
    await server?.stop();
  });

  it('로그인 화면이 열린다', async () => {
    const res = await request(server.app).get('/login');
    expect(res.status).toBe(200);
  });

  it('화면에 적은 아이콘 파일이 모두 있다', async () => {
    const { text } = await request(server.app).get('/login');
    const icons = [...text.matchAll(/rel="(?:icon|apple-touch-icon)" href="([^"]+)"/g)];
    expect(icons).toHaveLength(3);
    for (const [, href] of icons) {
      const res = await request(server.app).get(href);
      expect(res.headers['content-type']).toMatch(/^image\//);
    }
  });

  // 없는 주소를 404로 보내는 처리가 Swagger보다 먼저 등록되면 API 문서가 404가 된다
  it('API 문서(Swagger)가 열린다', async () => {
    const res = await request(server.app).get('/api-docs/');
    expect(res.status).toBe(200);
  });

  it('없는 주소는 404다', async () => {
    const res = await request(server.app).get('/no-such-page');
    expect(res.status).toBe(404);
  });

  it('가입하고 이메일 인증한 사용자로 로그인하면 로그인 쿠키를 받는다', async () => {
    const user = {
      id: 'smoke1',
      password: 'Demo1234!',
      name: 'smoke1',
      email: 'smoke1@example.com',
    };

    // 가입 + 이메일 인증
    await signUpVerified(server, user);

    const loginRes = await request(server.app)
      .post('/login')
      .send({ id: user.id, password: user.password });
    expect(loginRes.status).toBe(200);
    expect(String(loginRes.headers['set-cookie'])).toContain('smpark-auth=');
  });
});
