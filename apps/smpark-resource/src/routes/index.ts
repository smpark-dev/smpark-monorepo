import { createChatHandlers } from '@handlers/chatHandler';
import { createImageHandler } from '@handlers/imageHandler';
import { createOwnerNoteHandlers } from '@handlers/ownerNoteHandler';
import { createStudyRecordHandlers } from '@handlers/studyRecordHandler';
import Router from '@koa/router';
import { createAuthenticateStudy } from '@middleware/authenticateStudy';

import type { AppDeps } from '@app';

// 주소와 핸들러를 잇기만 한다. access 토큰이 필요하다
// (사용자 정보는 인증 서버의 /oauth/userinfo가 준다. 예전의 /auth/scope는 없앴다)
export const createRouter = ({ images, study, chat, validateToken }: AppDeps) => {
  const router = new Router();
  router.get('/service/image', validateToken, createImageHandler(images));
  if (study) {
    const { list, save } = createStudyRecordHandlers(study.records);
    const ownerNotes = createOwnerNoteHandlers(study.notes);
    const authenticate = createAuthenticateStudy({ validateToken, ...study });
    // 브라우저가 아니라 space의 서버가 부른다(access 토큰을 브라우저에 주지 않는다)
    router.get('/study/records', authenticate, list);
    router.put('/study/records', authenticate, save);
    router.get('/study/owner-notes', authenticate, ownerNotes.read);
    router.put('/study/owner-notes', authenticate, ownerNotes.replace);
  }
  if (chat) {
    const { manage, ...visitor } = createChatHandlers(chat.service, chat.hub);
    // 방문자: 처음 말을 걸 때 받은 토큰으로 자기 방만 다룬다
    router.post('/chat/rooms', visitor.openRoom);
    router.get('/chat/room/messages', visitor.messages);
    router.post('/chat/room/messages', visitor.send);
    router.post('/chat/room/read', visitor.read);
    router.get('/chat/room/stream', visitor.stream);
    // 관리자: 세션을 여는 것만 space 서버가 access 토큰으로 부르고, 나머지는 브라우저가 부른다
    router.post('/chat/manage/session', validateToken, manage.openSession);
    router.get('/chat/manage/rooms', manage.rooms);
    router.get('/chat/manage/rooms/:roomId/messages', manage.messages);
    router.post('/chat/manage/rooms/:roomId/messages', manage.send);
    router.post('/chat/manage/rooms/:roomId/read', manage.read);
    router.post('/chat/manage/rooms/:roomId/block', manage.block);
    router.get('/chat/manage/stream', manage.stream);
  }
  return router;
};
