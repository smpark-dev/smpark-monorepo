import 'winston-daily-rotate-file';
import path from 'path';

import { injectable } from 'inversify';
import winston from 'winston';

import { logDir } from '@infrastructure/configs/winston';

import type {
  ISecurityLogger,
  SecurityEvent,
  SecurityEventDetails,
} from '@domain/shared/interfaces/services/ISecurityLogger';

/**
 * 보안 사건을 일반 로그와 다른 파일(log/security)에 한 줄에 하나씩 JSON으로 남긴다.
 * - JSON: 사용자가 입력한 값(아이디 등)에 줄바꿈이 있어도 줄이 깨지거나 가짜 줄이 끼어들지 않는다.
 * - 90일 보관: 일반 로그(14일)보다 길게. 사고를 늦게 알아채도 거슬러 볼 수 있게.
 */
const securityLogger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.DailyRotateFile({
      filename: 'security-%DATE%.log',
      dirname: path.join(logDir, 'security'),
      datePattern: 'YYYY-MM-DD',
      zippedArchive: true,
      maxSize: '128m',
      maxFiles: '90d',
    }),
  ],
});

@injectable()
class WinstonSecurityLogger implements ISecurityLogger {
  log(event: SecurityEvent, details: SecurityEventDetails): void {
    // 한 줄 예: {"level":"info","message":"login_failed","time":"...","loginId":"...","ip":"..."}
    securityLogger.info(event, { time: new Date().toISOString(), ...details });
  }
}

export default WinstonSecurityLogger;
