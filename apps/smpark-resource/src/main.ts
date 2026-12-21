import path from 'path';
import { fileURLToPath } from 'url';

import env from '@configs/env';
import { registerGracefulShutdown } from '@configs/gracefulShutdown';
import validateToken from '@middleware/validateToken';
import { createImageService } from '@services/imageService';

import { createApp } from './app';

const port = env.port ? Number(env.port) : 6000;
const __dirname = path.dirname(fileURLToPath(import.meta.url));
// 개발: src/assets/images, 배포: 빌드 결과(dist/...) 옆에 복사된 src/assets/images
const imagesDir = path.join(
  __dirname,
  env.nodeEnv === 'development' ? 'assets/images' : 'src/assets/images',
);

// 1. 의존성 만들기 → 2. 앱 조립 → 3. 포트 열기
// DB는 쓰지 않는다: 토큰은 인증 서버의 공개키(JWKS)로만 검증하고, 사용자 정보는 인증 서버가 준다
const app = createApp({
  images: createImageService(imagesDir),
  validateToken,
  allowedOrigins: ['http://localhost:3000', 'https://smpark.dev', 'https://staging.smpark.dev'],
});

const server = app.listen(port, () => {
  console.log(`Resource Server Connected, ${port} port!`);
});

// 종료 신호를 받으면 처리 중인 요청을 마치고 끝낸다
registerGracefulShutdown({
  server,
  cleanups: [],
  timeoutMs: 8000,
});
