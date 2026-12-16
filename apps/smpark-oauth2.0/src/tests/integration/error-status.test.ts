import path from 'path';

import express from 'express';
import request from 'supertest';

import { CustomError } from '@domain/shared/errors/CustomError';
import errorHandlerMiddleware from '@middleware/globalMiddleware/errorHandlerMiddleware';
import { startTestServer, type TestServer } from '@tests/helpers/testServer';

/**
 * 결함 #9: CustomError는 상태 코드를 code에 담는데 에러 처리기는 status를 읽어서,
 * 모든 에러가 500으로 나갔다.
 */
describe('결함 #9: 에러 상태 코드', () => {
  describe('실제 서버 흐름', () => {
    let server: TestServer;

    beforeAll(async () => {
      server = await startTestServer();
    });

    afterAll(async () => {
      await server?.stop();
    });

    it('토큰 요청(JSON)에 없는 code를 보내면 400과 메시지를 JSON으로 준다', async () => {
      const owner = request.agent(server.app);
      await request(server.app)
        .post('/register')
        .send({ id: 'errowner', password: 'Demo1234!', name: 'e', email: 'errowner@example.com' })
        .expect(200);
      await owner.post('/login').send({ id: 'errowner', password: 'Demo1234!' }).expect(200);
      const cred = await owner
        .patch('/oauth/credential')
        .send({ client_id: true, client_secret: true, api_key: true })
        .expect(200);

      const res = await request(server.app)
        .post('/oauth/token')
        .auth(cred.body.client.client_id, cred.body.client.client_secret)
        .send({ grant_type: 'authorization_code', code: 'no-such-code', redirect_uri: 'http://x' });

      expect(res.status).toBe(400);
      expect(res.body.message).toBeTruthy();
    });
  });

  // 에러 처리기만 떼어 내 상태 코드별 응답을 확인한다
  describe('에러 처리기', () => {
    const appThrowing = (error: Error) => {
      const app = express();
      app.set('views', path.join(process.cwd(), 'apps/smpark-oauth2.0/src/views/templates'));
      app.set('view engine', 'pug');
      app.get('/boom', () => {
        throw error;
      });
      app.use(errorHandlerMiddleware);
      return app;
    };

    it('HTML 요청의 400은 상태 코드 400으로 응답한다', async () => {
      const res = await request(appThrowing(new CustomError(400, '잘못된 요청'))).get('/boom');
      expect(res.status).toBe(400);
    });

    it('처리 분기가 없던 403도 응답을 보낸다(요청이 멈추지 않는다)', async () => {
      const res = await request(appThrowing(new CustomError(403, '권한 없음')))
        .get('/boom')
        .timeout(3000);
      expect(res.status).toBe(403);
    });

    it('JSON 요청의 500은 내부 에러 메시지를 숨긴다', async () => {
      const res = await request(appThrowing(new Error('DB 접속 정보: mongodb://secret')))
        .get('/boom')
        .set('Content-Type', 'application/json');
      expect(res.status).toBe(500);
      expect(res.body.message).not.toContain('secret');
    });

    it('Express 내장 에러의 status(예: 잘못된 JSON 본문 400)도 그대로 쓴다', async () => {
      const bodyError = Object.assign(new Error('Unexpected token'), { status: 400 });
      const res = await request(appThrowing(bodyError))
        .get('/boom')
        .set('Content-Type', 'application/json');
      expect(res.status).toBe(400);
    });
  });
});
