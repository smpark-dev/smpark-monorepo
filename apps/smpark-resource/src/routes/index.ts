import { createChatHandlers } from '@handlers/chatHandler';
import { CHAT_SCRIPTS, createChatScriptHandler } from '@handlers/chatScriptHandler';
import { createImageHandler } from '@handlers/imageHandler';
import { createOwnerNoteHandlers } from '@handlers/ownerNoteHandler';
import { createStudyRecordHandlers } from '@handlers/studyRecordHandler';
import Router from '@koa/router';
import { createAuthenticateStudy } from '@middleware/authenticateStudy';
import { createAuthenticateVisitor } from '@middleware/authenticateVisitor';

import type { AppDeps } from '@app';

// 주소와 핸들러를 잇기만 한다. access 토큰이 필요하다
// (사용자 정보는 인증 서버의 /oauth/userinfo가 준다. 예전의 /auth/scope는 없앴다)
export const createRouter = ({ images, study, chat, chatScripts, validateToken }: AppDeps) => {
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
    const { manage, alerts, ...visitor } = createChatHandlers(chat);
    // 채팅 화면 자체. 쓰는 법이 달라져 예전 코드가 깨질 때만 v2를 만든다
    if (chatScripts) {
      CHAT_SCRIPTS.forEach((file) =>
        router.get(`/smpChat/v1/${file}`, createChatScriptHandler(chatScripts[file])),
      );
    }
    // 방문자: 처음 말을 걸 때 받은 토큰으로 자기 방만 다룬다
    router.post('/chat/rooms', visitor.openRoom);
    router.get('/chat/room/messages', visitor.messages);
    router.post('/chat/room/mail', visitor.setMail);
    // 로그인한 방문자: 로그인의 증거를 브라우저에 주지 않으려고 사이트의 서버가 부른다
    router.put(
      '/chat/room/account',
      createAuthenticateVisitor({ validateToken, ...study }),
      visitor.linkAccount,
    );
    // 관리자: 서버가 있는 사이트(space)는 그 서버가 access 토큰으로 세션을 연다.
    // 없는 사이트는 브라우저가 인증 서버에 다녀와서 연다. 나머지는 모두 브라우저가 부른다
    router.post('/chat/manage/session', validateToken, manage.openSession);
    router.get('/chat/manage/login', manage.startLogin);
    router.post('/chat/manage/login', manage.login);
    router.post('/chat/manage/logout', manage.logout);
    router.get('/chat/manage/rooms', manage.rooms);
    router.get('/chat/manage/rooms/:roomId/messages', manage.messages);
    router.post('/chat/manage/rooms/:roomId/done', manage.finish);
    router.post('/chat/manage/rooms/:roomId/block', manage.block);
    // 인증 서버: 답을 기다리는 대화를 가져가 메일로 알리고, 알렸다고 적는다
    router.get('/chat/alerts', alerts.list);
    router.post('/chat/alerts/sent', alerts.sent);
    router.get('/chat/alerts/replies', alerts.replies);
    router.post('/chat/alerts/replies/sent', alerts.replied);
  }
  return router;
};
