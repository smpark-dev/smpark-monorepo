import 'reflect-metadata';
import MongoStore from 'connect-mongo';

import NotifyChatManagersUseCase from '@application/clients/usecases/NotifyChatManagersUseCase';
import NotifyChatVisitorsUseCase from '@application/clients/usecases/NotifyChatVisitorsUseCase';
import BackgroundTasks from '@application/shared/services/BackgroundTasks';
import { TYPES } from '@constants/di';
import { checkSecrets } from '@infrastructure/configs/checkSecrets';
import env from '@infrastructure/configs/env';
import { registerGracefulShutdown } from '@infrastructure/configs/gracefulShutdown';
import { container, registerAllDependencies } from '@infrastructure/configs/inversify';
import { ensureIndexes } from '@infrastructure/database/indexes';
import MongoDB from '@infrastructure/database/MongoDB';
import Redis from '@infrastructure/database/Redis';

import createApp from './app';

const { mongoDBName, redisURL } = env;
registerAllDependencies(env.mongoDBUri, mongoDBName, redisURL);

// 비밀키 설정 확인: 배포 환경에서 빠졌거나 로그인 키가 OAuth 키와 같으면 여기서 멈춘다
checkSecrets(env);

// 메일 설정 확인: 배포 환경에서 SMTP 설정이 없으면 여기서 서버 시작이 멈춘다
container.get(TYPES.IMailService);

const database = container.get<MongoDB>(MongoDB);
await database.connect();
await ensureIndexes(database);
const sessionStore = new MongoStore({
  client: database.getClient(),
  dbName: mongoDBName,
  collectionName: env.mongoDBSessionCollection,
});

const redis = container.get<Redis>(Redis);
await redis.connect();

const app = await createApp(sessionStore, env);

const port = env.port || 5555;
const server = app.listen(port, () => {
  console.log(`Oauth2.0 Server Connected, ${port} port!`);
});

// 답을 기다리는 채팅이 있는지 1분마다 본다. 앞의 것이 끝난 뒤에 다음을 예약해 겹치지 않는다
const CHAT_ALERT_INTERVAL_MS = 60_000;
let chatAlertTimer: NodeJS.Timeout | undefined;
let closing = false;
const scheduleChatAlert = () => {
  if (closing) return;
  chatAlertTimer = setTimeout(() => {
    const tasks = container.get(BackgroundTasks);
    const visitors = container.get(NotifyChatVisitorsUseCase).execute();
    const managers = container.get(NotifyChatManagersUseCase).execute();
    tasks.run('채팅 답 알림', () => visitors);
    tasks.run('채팅 알림', () => managers);
    // 둘 다 끝난 뒤에 다음을 예약한다. 느린 메일 서버에서 같은 메일이 겹치지 않게 한다
    void Promise.allSettled([visitors, managers]).then(scheduleChatAlert);
  }, CHAT_ALERT_INTERVAL_MS);
};
if (container.get(TYPES.IChatAlertService).isEnabled()) scheduleChatAlert();

// 종료 신호를 받으면 처리 중인 요청을 마치고 Redis, MongoDB 순서로 연결을 정리한다
// (Docker는 10초 뒤 강제 종료하므로 그보다 짧게 8초)
registerGracefulShutdown({
  server,
  drain: () => {
    closing = true;
    clearTimeout(chatAlertTimer);
    return container.get(BackgroundTasks).drain();
  },
  cleanups: [() => redis.close(), () => database.close()],
  timeoutMs: 8000,
});
