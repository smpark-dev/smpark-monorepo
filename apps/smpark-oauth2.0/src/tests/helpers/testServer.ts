import MongoStore from 'connect-mongo';
import express from 'express';
import { MongoMemoryServer } from 'mongodb-memory-server-core';

import BackgroundTasks from '@application/shared/services/BackgroundTasks';
import { TYPES } from '@constants/di';
import env from '@infrastructure/configs/env';
import { container, registerAllDependencies } from '@infrastructure/configs/inversify';
import { ensureIndexes } from '@infrastructure/database/indexes';
import MongoDB from '@infrastructure/database/MongoDB';
import createApp from '@root/app';
import InMemoryLoginAttemptRepository from '@tests/helpers/InMemoryLoginAttemptRepository';
import InMemoryMailService from '@tests/helpers/InMemoryMailService';
import InMemorySecurityLogger from '@tests/helpers/InMemorySecurityLogger';
import InMemoryTokenRedisRepository from '@tests/helpers/InMemoryTokenRedisRepository';

export type TestServer = {
  app: express.Application;
  database: MongoDB;
  mailbox: InMemoryMailService;
  securityLog: InMemorySecurityLogger;
  // 응답 뒤에 하는 일(메일 재발송)이 끝날 때까지 기다린다
  settle: () => Promise<void>;
  stop: () => Promise<void>;
};

const assemble = async (mongod: MongoMemoryServer): Promise<TestServer> => {
  registerAllDependencies(mongod.getUri(), env.mongoDBName, env.redisURL);
  container.rebind(TYPES.ITokenRedisRepository).to(InMemoryTokenRedisRepository).inSingletonScope();
  container
    .rebind(TYPES.ILoginAttemptRepository)
    .to(InMemoryLoginAttemptRepository)
    .inSingletonScope();
  const mailbox = new InMemoryMailService();
  container.rebind(TYPES.IMailService).toConstantValue(mailbox);
  const securityLog = new InMemorySecurityLogger();
  container.rebind(TYPES.ISecurityLogger).toConstantValue(securityLog);

  const database = container.get<MongoDB>(MongoDB);
  await database.connect();
  await ensureIndexes(database);

  const sessionStore = new MongoStore({
    client: database.getClient(),
    dbName: env.mongoDBName,
    collectionName: env.mongoDBSessionCollection,
  });
  // 저장소는 만들어지자마자 인덱스를 만들기 시작한다. 세션을 쓰지 않는 짧은 테스트에서는 그 일이 끝나기 전에
  // 연결이 닫혀 "client was closed"로 실패하므로(CI에서 발생) 준비될 때까지 기다린다
  await new Promise<void>((resolve, reject) => {
    sessionStore.length((error) => (error ? reject(error) : resolve()));
  });

  const app = await createApp(sessionStore, env);

  const settle = () => container.get(BackgroundTasks).drain();

  const stop = async () => {
    await settle();
    await sessionStore.close();
    await database.close();
    await mongod.stop();
  };

  return { app, database, mailbox, securityLog, settle, stop };
};

/**
 * 통합 테스트용 서버를 만든다. 운영 index.ts와 같은 순서로 조립하되, 세 가지만 다르다.
 * 1. MongoDB: 테스트마다 새로 띄우는 메모리 DB를 쓴다(테스트끼리 데이터가 섞이지 않음).
 * 2. Redis(토큰, 로그인 실패 횟수), 메일 발송: DI 컨테이너에서 메모리 구현으로 바꿔 끼운다.
 * 3. listen 하지 않는다: supertest가 app 객체에 직접 요청을 보낸다.
 *
 * 주의: DI 컨테이너는 모듈 단위 싱글턴이라, 테스트 파일 하나에서 한 번만 호출한다.
 * (jest는 테스트 파일마다 모듈을 새로 불러오므로 파일끼리는 섞이지 않는다.)
 */
// 여러 테스트 파일이 동시에 메모리 DB를 띄우면, 드물게 두 개가 같은 빈 포트를 골라
// 하나가 "Port ... already in use"로 실패한다(CI에서 발생). 그 경우에만 새 포트로 다시 시도한다.
const MONGO_START_ATTEMPTS = 3;
const createMemoryMongo = async (): Promise<MongoMemoryServer> => {
  for (let attempt = 1; ; attempt += 1) {
    try {
      return await MongoMemoryServer.create();
    } catch (error) {
      const portTaken = /already in use/i.test(String(error));
      if (!portTaken || attempt >= MONGO_START_ATTEMPTS) throw error;
    }
  }
};

export const startTestServer = async (): Promise<TestServer> => {
  const mongod = await createMemoryMongo();

  try {
    return await assemble(mongod);
  } catch (error) {
    // 조립 중 실패해도 메모리 DB 프로세스가 남지 않도록 정리한다(남으면 jest가 끝나지 않는다)
    await mongod.stop();
    throw error;
  }
};
