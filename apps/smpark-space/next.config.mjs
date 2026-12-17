// @ts-check

import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { composePlugins, withNx } from '@nx/next';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * @type {import('@nx/next/plugins/with-nx').WithNxOptions}
 **/
const nextConfig = {
  reactStrictMode: false,
  experimental: {
    // 의존성(node_modules)이 앱 폴더가 아니라 저장소 루트에 있다.
    // 서버 기능(로그인 API 등)을 배포할 때 필요한 파일을 루트 기준으로 찾게 한다(Vercel 배포용).
    outputFileTracingRoot: path.join(__dirname, '../../'),
  },
  images: {
    formats: ['image/webp'],
  },
  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/,
      use: ['@svgr/webpack'],
    });

    return config;
  },
  nx: {
    // Set this to true if you would like to use SVGR
    // See: https://github.com/gregberge/svgr
    svgr: false,
  },
};

const plugins = [withNx];

export default composePlugins(...plugins)(nextConfig);
