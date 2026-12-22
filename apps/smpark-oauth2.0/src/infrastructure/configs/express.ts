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
import verifyRequestOriginMiddleware from '@middleware/globalMiddleware/verifyRequestOriginMiddleware';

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
  // Express 5는 본문이 없는 요청에서 req.body를 undefined로 둔다(Express 4는 빈 객체).
  // 컨트롤러가 req.body.id처럼 바로 읽으므로, 여기서 한 번 빈 객체로 맞춰 500 대신 입력 검증(400)이 되게 한다.
  app.use((req, _res, next) => {
    req.body ??= {};
    next();
  });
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

  // 보안 헤더. CSP(Content-Security-Policy)는 모든 화면에 기본 규칙을 건다:
  // 스크립트는 이 서버의 파일만(인라인·javascript: 주소 금지), 다른 사이트가 이 화면을 iframe에 넣지 못하게.
  // 인가 화면(/oauth/authorize)은 dynamicCSPMiddleware가 앱 주소를 더한 규칙으로 덮어쓴다.
  // upgrade-insecure-requests(http 요청을 https로 바꿈)는 로컬 개발(http://localhost)을 깨뜨려 개발 환경에서는 뺀다.
  // Referrer-Policy는 same-origin: 다른 사이트로는 주소를 보내지 않는다. 기본값(no-referrer)이면 이 서버의
  // 폼을 보낼 때도 Origin이 'null'로 와서, 옛 브라우저의 동의 요청을 아래 CSRF 확인이 막게 된다.
  app.use(
    helmet({
      referrerPolicy: { policy: 'same-origin' },
      contentSecurityPolicy: {
        directives: {
          frameAncestors: ["'none'"],
          upgradeInsecureRequests: env.nodeEnv === 'development' ? null : [],
        },
      },
    }),
  );
  app.use(helmet.xssFilter());

  // CORS 미들웨어
  app.use(cors());

  // 응답 압축 미들웨어
  app.use(compression());

  // 레이트 리미터 미들웨어
  app.use(rateLimiterMiddleware);

  // CSRF 방어: 데이터를 바꾸는 요청은 이 서버의 화면에서 시작된 것만 받는다
  app.use(verifyRequestOriginMiddleware);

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
