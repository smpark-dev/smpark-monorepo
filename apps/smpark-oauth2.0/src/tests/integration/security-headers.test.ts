import request from 'supertest';

import { startTestServer, type TestServer } from '@tests/helpers/testServer';

/**
 * 전역 보안 헤더(CSP)
 * 예전에는 CSP를 꺼 두고(contentSecurityPolicy: false) 인가 화면에만 걸었다.
 * 이제 모든 화면에 기본 규칙을 건다: 스크립트는 이 서버의 파일만, iframe 삽입 금지.
 */
describe('전역 보안 헤더(CSP)', () => {
  let server: TestServer;

  const cspOf = async (path: string) => {
    const res = await request(server.app).get(path);
    return String(res.headers['content-security-policy'] ?? '');
  };

  beforeAll(async () => {
    server = await startTestServer();
  });

  afterAll(async () => {
    await server?.stop();
  });

  it.each(['/login', '/register'])('%s 화면에 CSP가 걸린다', async (path) => {
    const csp = await cspOf(path);

    expect(csp).toContain("default-src 'self'");
    expect(csp).toContain("script-src 'self'");
    expect(csp).toContain("script-src-attr 'none'");
    expect(csp).toContain("frame-ancestors 'none'");
  });

  it('오류 화면에도 CSP가 걸린다', async () => {
    const csp = await cspOf('/no-such-page');

    expect(csp).toContain("frame-ancestors 'none'");
  });

  it.each(['/login', '/register'])(
    '%s 화면에 javascript: 주소가 없다(CSP가 막으므로)',
    async (path) => {
      const res = await request(server.app).get(path).expect(200);

      expect(res.text).not.toMatch(/href=["']javascript:/);
    },
  );
});
