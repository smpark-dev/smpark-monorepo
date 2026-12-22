import { defineConfig } from '@playwright/test';

const PORT = 3100;

// 빌드한 앱을 띄워 실제 브라우저로 눌러 보는 테스트. 먼저 빌드해야 한다(yarn nx build smpark-space).
// 로그인 서버와 리소스 서버는 띄우지 않는다. 로그인하지 않은 사람이 쓰는 기능만 본다.
export default defineConfig({
  testDir: './e2e',
  testMatch: '**/*.e2e.ts',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  reporter: 'list',
  use: {
    baseURL: `http://localhost:${PORT}`,
    // 이미 설치된 크로뮴을 쓰고 싶을 때만 적는다
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
  webServer: {
    command: `npx --no-install next start -p ${PORT}`,
    cwd: __dirname,
    url: `http://localhost:${PORT}`,
    env: {
      NEXTAUTH_URL: `http://localhost:${PORT}`,
      NEXTAUTH_SECRET: 'e2e-only',
      // 부르지는 않지만 주소 모양이 아니면 세션 확인이 실패한다
      SMPARK_OAUTH_BASE_URI: 'http://localhost:9',
    },
  },
});
