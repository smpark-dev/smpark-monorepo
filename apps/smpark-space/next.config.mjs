// @ts-check

import path from 'node:path';
import { fileURLToPath } from 'node:url';

import createMDX from '@next/mdx';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const isDev = process.env.NODE_ENV === 'development';

// 채팅창은 리소스 서버가 내려 주는 스크립트이고, 브라우저가 그 서버와 바로 이어진다.
// 웹소켓(wss)은 https와 따로 적어야 허락된다
const chatOrigin =
  process.env.SMPARK_RESOURCE_BASE_URI && new URL(process.env.SMPARK_RESOURCE_BASE_URI).origin;
const chatSources = chatOrigin ? ` ${chatOrigin} ${chatOrigin.replace(/^http/, 'ws')}` : '';

// 브라우저가 이 사이트에서 무엇을 불러오고 실행할지 정한다(CSP).
// script-src에 'unsafe-inline'이 있는 이유: 노트는 빌드 때 만들어 둔 정적 페이지라 요청마다 다른 nonce를
// 넣을 수 없는데, Next가 페이지 데이터를 인라인 스크립트로 넣는다. 그래서 끼워 넣은 인라인 스크립트까지
// 막지는 못한다. 대신 채팅 말고 다른 바깥 스크립트 불러오기, 바깥으로 데이터 보내기, 다른 사이트의 iframe에 담기는 것을 막는다.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${chatOrigin ? ` ${chatOrigin}` : ''}${isDev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  "font-src 'self'",
  `connect-src 'self'${chatSources}${isDev ? ' ws:' : ''}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: contentSecurityPolicy },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
];

/**
 * @type {import('next').NextConfig}
 **/
const nextConfig = {
  // 의존성(node_modules)이 앱 폴더가 아니라 저장소 루트에 있다.
  // 서버 기능(로그인 API 등)을 배포할 때 필요한 파일을 루트 기준으로 찾게 한다(Vercel 배포용).
  // Next 15부터 experimental 밖으로 옮겨졌다.
  outputFileTracingRoot: path.join(__dirname, '../../'),
  images: {
    formats: ['image/webp'],
  },
  // globals.css의 Tailwind를 처리한다
  turbopack: {
    rules: { '*.css': { loaders: ['@tailwindcss/turbopack'] } },
  },
  headers: async () => [{ source: '/:path*', headers: securityHeaders }],
};

// 노트 본문(.mdx)을 React 컴포넌트로 불러온다.
// Turbopack에서는 플러그인을 함수가 아니라 이름(문자열)으로 넘겨야 한다.
const withMDX = createMDX({
  options: {
    remarkPlugins: ['remark-gfm'], // 표, 취소선 같은 GitHub 마크다운 문법
    rehypePlugins: ['rehype-slug'], // 제목(h2, h3)에 id를 붙인다(목차에서 이동할 때 쓴다)
  },
});

// Nx 24부터 withNx·composePlugins가 없어져서 설정을 그대로 내보낸다
export default withMDX(nextConfig);
