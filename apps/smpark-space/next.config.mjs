// @ts-check

import path from 'node:path';
import { fileURLToPath } from 'node:url';

import createMDX from '@next/mdx';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * @type {import('next').NextConfig}
 **/
const nextConfig = {
  reactStrictMode: false,
  // 의존성(node_modules)이 앱 폴더가 아니라 저장소 루트에 있다.
  // 서버 기능(로그인 API 등)을 배포할 때 필요한 파일을 루트 기준으로 찾게 한다(Vercel 배포용).
  // Next 15부터 experimental 밖으로 옮겨졌다.
  outputFileTracingRoot: path.join(__dirname, '../../'),
  images: {
    formats: ['image/webp'],
  },
  // SVG 파일을 React 컴포넌트로 불러온다(@svgr/webpack).
  // Next 16부터 빌드 도구가 Turbopack이라, 예전 webpack 설정 대신 turbopack.rules로 지정한다.
  turbopack: {
    rules: {
      '*.svg': {
        loaders: ['@svgr/webpack'],
        as: '*.js',
      },
    },
  },
};

// 노트 본문(.mdx)을 React 컴포넌트로 불러온다.
// Turbopack에서는 플러그인을 함수가 아니라 이름(문자열)으로 넘겨야 한다.
const withMDX = createMDX({
  options: {
    remarkPlugins: ['remark-gfm'], // 표, 취소선 같은 GitHub 마크다운 문법
  },
});

// Nx 24부터 withNx·composePlugins가 없어져서 설정을 그대로 내보낸다
export default withMDX(nextConfig);
