import MongoStore from 'connect-mongo';
import express from 'express';

import configureExpress from '@infrastructure/configs/express';
import configureSwagger from '@infrastructure/configs/swagger';

import type { EnvConfig } from '@dotenv/env';

/**
 * Express 앱을 "조립"만 하고 돌려준다. DB 연결과 포트 열기(listen)는 하지 않는다.
 * - 운영: index.ts가 DB를 연결한 뒤 이 함수로 앱을 만들고 listen 한다.
 * - 테스트: 테스트용 DB를 연결한 뒤 이 함수로 앱을 만들어 supertest에 넘긴다(포트 없이 요청).
 */
const createApp = async (
  sessionStore: MongoStore,
  env: EnvConfig,
): Promise<express.Application> => {
  const app = express();
  await configureExpress(app, sessionStore, env);
  configureSwagger(app, env);
  return app;
};

export default createApp;
