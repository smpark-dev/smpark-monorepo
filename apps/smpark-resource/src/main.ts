import { MongoClient } from 'mongodb';
import { readFileSync } from 'node:fs';
import path from 'path';
import { fileURLToPath } from 'url';

import env from '@configs/env';
import { registerGracefulShutdown } from '@configs/gracefulShutdown';
import { attachChatSocket } from '@handlers/chatSocket';
import validateToken from '@middleware/validateToken';
import { createMongoChatRepository } from '@repositories/chatRepository';
import { createMongoOwnerNoteRepository } from '@repositories/ownerNoteRepository';
import { createMongoStudyRecordRepository } from '@repositories/studyRecordRepository';
import { createChatDirectory } from '@services/chatDirectory';
import { createChatHub } from '@services/chatHub';
import { createChatService } from '@services/chatService';
import { createChatSites } from '@services/chatSites';
import { createImageService } from '@services/imageService';
import { createOwnerNoteService } from '@services/ownerNoteService';
import { createStudyRecordService } from '@services/studyRecordService';
import { remoteJwks } from '@services/verifyAccessToken';
import { createChatAlertVerifier } from '@services/verifyChatAlert';
import { createChatTicketVerifier } from '@services/verifyChatTicket';
import { createSpaceTokenVerifier } from '@services/verifySpaceToken';

import { createApp } from './app';

import type { ChatScripts } from '@handlers/chatScriptHandler';

const port = env.port ? Number(env.port) : 6000;
const __dirname = path.dirname(fileURLToPath(import.meta.url));
// 개발: src/assets/images, 배포: 빌드 결과(dist/...) 옆에 복사된 src/assets/images
const imagesDir = path.join(
  __dirname,
  env.nodeEnv === 'development' ? 'assets/images' : 'src/assets/images',
);

// 채팅 화면(libs/smpark-chat을 묶은 파일). 배포할 때도 dist 폴더가 통째로 이미지에 들어간다
const chatScriptsDir = path.join(
  __dirname,
  env.nodeEnv === 'development' ? '../../../dist/libs/smpark-chat' : '../../libs/smpark-chat',
);
const readChatScripts = (): ChatScripts | undefined => {
  const read = (file: keyof ChatScripts) => readFileSync(path.join(chatScriptsDir, file));
  try {
    return { 'chatService.js': read('chatService.js'), 'chatManager.js': read('chatManager.js') };
  } catch {
    console.error('[resource] 채팅창 파일이 없습니다. yarn nx build smpark-chat 을 먼저 하세요');
    return undefined;
  }
};

// 1. 의존성 만들기 → 2. 앱 조립 → 3. 포트 열기
// 토큰은 인증 서버의 공개키(JWKS)로만 검증하고, 사용자 정보는 인증 서버가 준다. DB에는 공부 기록, 주인만 보는 면접 노트, 상담 채팅을 둔다
const { studyMongoUri, studyMongoName, studyClientId, studySpacePublicKey, studyOwnerSub } = env;
const allowedOrigins = [
  'http://localhost:3000',
  'https://smpark.dev',
  'https://staging.smpark.dev',
];
const createStudy = () => {
  if (!studyMongoUri || !studyMongoName || !studyClientId) return undefined;
  // 처음 쓸 때 연결한다. 응답이 없는 DB를 오래(기본 30초) 기다리지 않는다
  const client = new MongoClient(studyMongoUri, { serverSelectionTimeoutMS: 5000 });
  const db = client.db(studyMongoName);
  return {
    client,
    db,
    records: createStudyRecordService(createMongoStudyRecordRepository(db)),
    notes: createOwnerNoteService(createMongoOwnerNoteRepository(db), studyOwnerSub),
    clientId: studyClientId,
    verifySpaceToken: studySpacePublicKey
      ? createSpaceTokenVerifier(studySpacePublicKey)
      : undefined,
  };
};
const study = createStudy();
if (!study) console.warn('[resource] 공부 기록 설정이 없어 기능을 끕니다');

// 상담 채팅. 인증 서버에 채팅 관리자를 등록한 앱이면 어느 사이트든 쓴다.
// space는 로컬과 staging처럼 주소가 여럿이라 여기에도 적어 둔다. 면접 노트의 주인은 늘 답할 수 있다
const createChat = () => {
  if (!study) return undefined;
  const hub = createChatHub();
  const service = createChatService({
    repository: createMongoChatRepository(study.db),
    hub,
    sites: createChatSites({
      fixed: [
        {
          clientId: study.clientId,
          origins: allowedOrigins,
          managers: studyOwnerSub ? [studyOwnerSub] : [],
        },
      ],
      directory: createChatDirectory(env.oauthJwksUri),
    }),
    login: {
      // 브라우저가 가는 곳이라 Docker 내부 주소가 아니라 발급자(공개 주소)를 쓴다
      url: env.oauthIssuer,
      verifyTicket: createChatTicketVerifier(remoteJwks(env.oauthJwksUri), env.oauthIssuer),
    },
    verifyAlert: createChatAlertVerifier(remoteJwks(env.oauthJwksUri), env.oauthIssuer),
  });
  return { hub, service };
};
const chat = createChat();
if (!chat) console.warn('[resource] 채팅 설정이 없어 기능을 끕니다');

const app = createApp({
  images: createImageService(imagesDir),
  study,
  chat: chat?.service,
  chatScripts: chat && readChatScripts(),
  validateToken,
  allowedOrigins,
});

const server = app.listen(port, () => {
  console.log(`Resource Server Connected, ${port} port!`);
});

if (chat) attachChatSocket(server, chat.service, chat.hub);

// 채팅 연결은 스스로 끝나지 않는다. 먼저 끊어야 아래의 종료가 기다리지 않는다
process.once('SIGTERM', () => chat?.hub.closeAll());
process.once('SIGINT', () => chat?.hub.closeAll());

// 종료 신호를 받으면 처리 중인 요청을 마치고 끝낸다
registerGracefulShutdown({
  server,
  cleanups: study ? [() => study.client.close()] : [],
  timeoutMs: 8000,
});
