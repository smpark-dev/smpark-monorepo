import 'winston-daily-rotate-file';
import fs from 'fs';
import path, { dirname } from 'path';
import { fileURLToPath } from 'url';

import winston from 'winston';

import env from '@infrastructure/configs/env';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const defaultLogDir = path.join(__dirname, '/log');
const logDir = env.nodeEnv === 'development' ? defaultLogDir : '../oauth-log';

const { combine, colorize, simple, printf } = winston.format;

// 테스트 작업자 여럿이 동시에 이 파일을 불러와도 터지지 않게 한다.
// "있는지 확인 → 만들기"로 나누면 그 사이에 다른 작업자가 먼저 만들어 EEXIST가 나므로,
// recursive로 한 번에 만든다(이미 있으면 아무 일도 하지 않는다).
fs.mkdirSync(logDir, { recursive: true });

// 한국 시간 적용을 위한 함수
const appendTimestamp = winston.format(
  // winston 3.19부터 opts가 unknown으로 들어온다. 우리가 넘기는 모양({ tz })으로 읽는다
  (info: winston.Logform.TransformableInfo, opts?: unknown) => {
    if ((opts as { tz?: string } | undefined)?.tz) {
      return {
        ...info,
        timestamp: new Date().toLocaleString('ko-KR', {
          timeZone: 'Asia/Seoul',
        }),
      };
    }
    return info;
  },
);

// 커스텀 로그 포맷
const customFormat = printf(
  (info) => `${info.level.toUpperCase()}: ${info.timestamp} ${info.message}`,
);

// 필터 설정
const infoAndWarnFilter = winston.format((info) =>
  info.level === 'info' || info.level === 'warn' ? info : false,
);

const errorFilter = winston.format((info) => (info.level === 'error' ? info : false));

// info와 warn 레벨 파일 트랜스포트
const infoAndWarnTransport = new winston.transports.DailyRotateFile({
  filename: 'application-%DATE%.log',
  dirname: path.join(logDir, 'info'),
  datePattern: 'YYYY-MM-DD',
  zippedArchive: true,
  maxSize: '128m',
  maxFiles: '14d',
  level: 'info',
  format: combine(infoAndWarnFilter(), appendTimestamp({ tz: true }), customFormat),
});

// error 레벨 파일 트랜스포트
const errorTransport = new winston.transports.DailyRotateFile({
  filename: 'application-%DATE%.log',
  dirname: path.join(logDir, 'error'),
  datePattern: 'YYYY-MM-DD',
  zippedArchive: true,
  maxSize: '128m',
  maxFiles: '14d',
  level: 'error',
  format: combine(errorFilter(), appendTimestamp({ tz: true }), customFormat),
});

// 콘솔 트랜스포트
const consoleTransport = new winston.transports.Console({
  level: env.nodeEnv === 'development' ? 'debug' : 'warn',
  format: combine(colorize(), appendTimestamp({ tz: true }), simple()),
});

const logger = winston.createLogger({
  level: env.nodeEnv === 'development' ? 'debug' : 'info',
  format: combine(appendTimestamp({ tz: true }), customFormat),
  transports: [infoAndWarnTransport, errorTransport, consoleTransport],
});

const stream = {
  write: (message: string): void => {
    logger.info(message.trim());
  },
};

export { logger, stream, logDir };
