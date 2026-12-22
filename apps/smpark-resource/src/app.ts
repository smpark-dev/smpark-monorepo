import Koa from 'koa';

import cors from '@koa/cors';
import errorHandler from '@middleware/errorHandler';
import { createRouter } from '@routes/index';

import type { ImageService } from '@services/imageService';
import type { OwnerNoteService } from '@services/ownerNoteService';
import type { StudyRecordService } from '@services/studyRecordService';
import type { AccessTokenPayload } from '@services/verifyAccessToken';

// 토큰 검증 미들웨어가 채워 주는 값
export type AppState = { tokenPayload: AccessTokenPayload };

// 앱이 필요로 하는 것들. 운영은 main.ts가, 테스트는 가짜로 채워 넘긴다
export type AppDeps = {
  images: ImageService;
  // 공부 기록과 주인만 보는 면접 노트. 설정이 없으면 주소 자체를 만들지 않는다(404)
  study?: {
    records: StudyRecordService;
    notes: OwnerNoteService;
    clientId: string;
    verifySpaceToken?: (token: string) => Promise<AccessTokenPayload>;
  };
  validateToken: Koa.Middleware;
  allowedOrigins: string[];
};

/**
 * 리소스 서버 조립(Composition Root). DB 연결·포트 열기는 하지 않는다.
 * 요청 순서: 오류 처리 → CORS → 라우트(토큰 검증 → 핸들러 → 서비스 → 저장소)
 */
export const createApp = (deps: AppDeps): Koa => {
  const app = new Koa();
  app.use(errorHandler);
  app.use(
    cors({
      // 허용한 출처만 돌려준다. 예전에는 모르는 출처에도 localhost:3000을 돌려줬다
      origin: (ctx) => (deps.allowedOrigins.includes(ctx.get('Origin')) ? ctx.get('Origin') : ''),
      // space가 withCredentials로 부르므로 켜 둔다
      credentials: true,
      allowMethods: ['GET', 'OPTIONS'],
      allowHeaders: ['Content-Type', 'Authorization'],
    }),
  );
  const router = createRouter(deps);
  app.use(router.routes());
  app.use(router.allowedMethods());
  return app;
};
