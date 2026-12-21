import path from 'path';
import { fileURLToPath } from 'url';

import env from '@configs/env';
import { registerGracefulShutdown } from '@configs/gracefulShutdown';
import MongoDB from '@configs/MongoDB';
import validateToken from '@middleware/validateToken';
import MongoUserRepository from '@repository/MongoUserRepository';
import { createImageService } from '@services/imageService';

import { createApp } from './app';

const port = env.port ? Number(env.port) : 6000;
const __dirname = path.dirname(fileURLToPath(import.meta.url));
// 개발: src/assets/images, 배포: 빌드 결과(dist/...) 옆에 복사된 src/assets/images
const imagesDir = path.join(
  __dirname,
  env.nodeEnv === 'development' ? 'assets/images' : 'src/assets/images',
);

// 1. DB 연결 → 2. 의존성 만들기 → 3. 앱 조립 → 4. 포트 열기
const mongo = MongoDB.getInstance(env.mongoDBUri, env.mongoDBName);
await mongo.connect();

const app = createApp({
  users: new MongoUserRepository(mongo.getCollection('users')),
  images: createImageService(imagesDir),
  validateToken,
  allowedOrigins: ['http://localhost:3000', 'https://smpark.dev', 'https://staging.smpark.dev'],
});

const server = app.listen(port, () => {
  console.log(`Resource Server Connected, ${port} port!`);
});

// 종료 신호를 받으면 처리 중인 요청을 마치고 MongoDB 연결을 정리한다
registerGracefulShutdown({
  server,
  cleanups: [() => mongo.close()],
  timeoutMs: 8000,
});
