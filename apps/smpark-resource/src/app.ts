import Koa from 'koa';

import cors from '@koa/cors';
import errorHandler from '@middleware/errorHandler';
import { createRouter } from '@routes/index';

import type { ChatScripts } from '@handlers/chatScriptHandler';
import type { ChatService } from '@services/chatService';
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
  // 상담 채팅. 설정이 없으면 주소를 만들지 않는다(404). 웹소켓은 main.ts가 서버에 따로 붙인다
  chat?: ChatService;
  // 다른 사이트에 붙는 채팅 파일. 채팅이 꺼져 있으면 내려 주지 않는다
  chatScripts?: ChatScripts;
  validateToken: Koa.Middleware;
  allowedOrigins: string[];
};

// 채팅은 어느 사이트에나 붙는다. 쿠키가 아니라 토큰으로만 확인하므로 출처를 가리지 않고 열어 두고,
// 등록한 사이트에서 왔는지는 서비스가 Origin으로 확인한다
const isChat = (ctx: { path: string }) => ctx.path.startsWith('/chat/');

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
      origin: (ctx) => {
        if (isChat(ctx)) return '*';
        return deps.allowedOrigins.includes(ctx.get('Origin')) ? ctx.get('Origin') : '';
      },
      // space가 withCredentials로 부르므로 켜 둔다. 채팅은 쿠키를 받지 않는다
      credentials: (ctx) => !isChat(ctx),
      // POST는 채팅이 쓴다. 공부 기록의 PUT은 space 서버가 부르므로 열지 않는다
      allowMethods: ['GET', 'POST', 'OPTIONS'],
      allowHeaders: ['Content-Type', 'Authorization'],
      // 몇 초 뒤에 다시 보낼 수 있는지 브라우저 코드가 읽게 한다
      exposeHeaders: ['Retry-After'],
    }),
  );
  const router = createRouter(deps);
  app.use(router.routes());
  app.use(router.allowedMethods());
  return app;
};
