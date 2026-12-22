import path from 'path';
import { fileURLToPath } from 'url';

import env from '@configs/env';
import { registerGracefulShutdown } from '@configs/gracefulShutdown';
import validateToken from '@middleware/validateToken';
import { createMongoStudyRecordRepository } from '@repositories/studyRecordRepository';
import { createImageService } from '@services/imageService';
import { createStudyRecordService } from '@services/studyRecordService';
import { createSpaceTokenVerifier } from '@services/verifySpaceToken';

import { createApp } from './app';

const port = env.port ? Number(env.port) : 6000;
const __dirname = path.dirname(fileURLToPath(import.meta.url));
// 개발: src/assets/images, 배포: 빌드 결과(dist/...) 옆에 복사된 src/assets/images
const imagesDir = path.join(
  __dirname,
  env.nodeEnv === 'development' ? 'assets/images' : 'src/assets/images',
);

// 1. 의존성 만들기 → 2. 앱 조립 → 3. 포트 열기
// 토큰은 인증 서버의 공개키(JWKS)로만 검증하고, 사용자 정보는 인증 서버가 준다. DB에는 공부 기록만 둔다
const { studyMongoUri, studyMongoName, studyClientId, studySpacePublicKey } = env;
const studyRepository =
  studyMongoUri && studyMongoName && studyClientId
    ? createMongoStudyRecordRepository(studyMongoUri, studyMongoName)
    : undefined;
if (!studyRepository) console.warn('[resource] 공부 기록 설정이 없어 기능을 끕니다');

const app = createApp({
  images: createImageService(imagesDir),
  study:
    studyRepository && studyClientId
      ? {
          records: createStudyRecordService(studyRepository),
          clientId: studyClientId,
          verifySpaceToken: studySpacePublicKey
            ? createSpaceTokenVerifier(studySpacePublicKey)
            : undefined,
        }
      : undefined,
  validateToken,
  allowedOrigins: ['http://localhost:3000', 'https://smpark.dev', 'https://staging.smpark.dev'],
});

const server = app.listen(port, () => {
  console.log(`Resource Server Connected, ${port} port!`);
});

// 종료 신호를 받으면 처리 중인 요청을 마치고 끝낸다
registerGracefulShutdown({
  server,
  cleanups: studyRepository ? [() => studyRepository.close()] : [],
  timeoutMs: 8000,
});
