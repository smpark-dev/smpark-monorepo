import { createImageHandler } from '@handlers/imageHandler';
import { createOwnerNoteHandlers } from '@handlers/ownerNoteHandler';
import { createStudyRecordHandlers } from '@handlers/studyRecordHandler';
import Router from '@koa/router';
import { createAuthenticateStudy } from '@middleware/authenticateStudy';

import type { AppDeps } from '@app';

// 주소와 핸들러를 잇기만 한다. access 토큰이 필요하다
// (사용자 정보는 인증 서버의 /oauth/userinfo가 준다. 예전의 /auth/scope는 없앴다)
export const createRouter = ({ images, study, validateToken }: AppDeps) => {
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
  return router;
};
