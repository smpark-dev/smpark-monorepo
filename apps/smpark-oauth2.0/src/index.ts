import 'reflect-metadata';
import MongoStore from 'connect-mongo';

import env from '@infrastructure/configs/env';
import { container, registerAllDependencies } from '@infrastructure/configs/inversify';
import { ensureIndexes } from '@infrastructure/database/indexes';
import MongoDB from '@infrastructure/database/MongoDB';
import Redis from '@infrastructure/database/Redis';

import createApp from './app';

const { mongoDBName, redisURL } = env;
registerAllDependencies(env.mongoDBUri, mongoDBName, redisURL);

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
app.listen(port, async () => {
  console.log(`Oauth2.0 Server Connected, ${port} port!`);
});
