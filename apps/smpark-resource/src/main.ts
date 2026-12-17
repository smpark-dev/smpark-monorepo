import Koa from 'koa';

import configureCTX from '@configs/ctx';
import env from '@configs/env';
import { registerGracefulShutdown } from '@configs/gracefulShutdown';
import MongoDB from '@configs/MongoDB';

const port = env.port ? Number(env.port) : 6000;

const mongo = MongoDB.getInstance(env.mongoDBUri, env.mongoDBName);
await mongo.connect();

const app = new Koa();

configureCTX(app);

const server = app.listen(port, () => {
  console.log(`Resource Server Connected, ${port} port!`);
});

// 종료 신호를 받으면 처리 중인 요청을 마치고 MongoDB 연결을 정리한다
registerGracefulShutdown({
  server,
  cleanups: [() => mongo.close()],
  timeoutMs: 8000,
});
