import path, { dirname } from 'path';
import { fileURLToPath } from 'url';

import compression from 'compression';
import MongoStore from 'connect-mongo';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import session from 'express-session';
import helmet from 'helmet';
import morgan from 'morgan';

import { HttpError } from '@adapters/shared/errors/HttpError';
import { ERROR_MESSAGES } from '@constants/errorMessages';
import configureSwagger from '@infrastructure/configs/swagger';
import { stream } from '@infrastructure/configs/winston';
import errorHandlerMiddleware from '@middleware/globalMiddleware/errorHandlerMiddleware';
import rateLimiterMiddleware from '@middleware/globalMiddleware/rateLimiterMiddleware';

import type { EnvConfig } from '@dotenv/env';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const configureExpress = async (
  app: express.Application,
  sessionStore: MongoStore,
  env: EnvConfig,
): Promise<void> => {
  const viewsPath = path.join(
    __dirname,
    env.nodeEnv === 'development' ? '../../views/templates' : 'src/views/templates',
  );
  const staticPath = path.join(__dirname, env.nodeEnv === 'development' ? '../../' : 'src/');

  app.set('views', viewsPath);
  app.set('view engine', 'pug');
  app.use(express.static(staticPath));
  app.use(express.urlencoded({ extended: false }));
  app.use(express.json());
  app.use(cookieParser());
  app.set('trust proxy', 1);
  app.use(
    session({
      secret: env.mongoDBSessionKey,
      resave: false,
      saveUninitialized: false,
      store: sessionStore,
      cookie: {
        maxAge: Number(env.oauthRefreshTokenExpiresIn) * 1000,
        httpOnly: true,
        secure: env.nodeEnv !== 'development',
        sameSite: 'lax',
      },
    }),
  );

  // 로깅 미들웨어
  app.use(morgan('combined', { stream }));

  // 보안 미들웨어 (동적 CSP 미들웨어 사용중)
  app.use(
    helmet({
      contentSecurityPolicy: false, // CSP는 비활성화
    }),
  );
  app.use(helmet.xssFilter());

  // CORS 미들웨어
  app.use(cors());

  // 응답 압축 미들웨어
  app.use(compression());

  // 레이트 리미터 미들웨어
  app.use(rateLimiterMiddleware);

  // 라우트 핸들러
  const route = await import('../../interface-adapters/shared/routes/indexRoute.js');
  app.use(route.default);

  // API 문서(/api-docs). 아래 404 처리보다 먼저 등록해야 한다(Express는 등록 순서대로 처리)
  configureSwagger(app, env);

  // 어느 라우트에도 해당하지 않는 주소: 404 에러 화면으로 (없으면 Express 기본 문구 'Cannot GET ...')
  app.use((_req, _res, next) => {
    next(new HttpError(404, ERROR_MESSAGES.NOT_FOUND.PAGE));
  });

  // 에러 핸들러 미들웨어
  app.use(errorHandlerMiddleware);
};

export default configureExpress;
