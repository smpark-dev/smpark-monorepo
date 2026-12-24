import { injectable } from 'inversify';

import type {
  ISecurityLogger,
  SecurityEvent,
  SecurityEventDetails,
} from '@domain/shared/interfaces/services/ISecurityLogger';

// 테스트용 보안 로그: 파일 대신 배열에 쌓아 두고 테스트에서 꺼내 본다
@injectable()
class InMemorySecurityLogger implements ISecurityLogger {
  readonly events: Array<{ event: SecurityEvent } & SecurityEventDetails> = [];

  log(event: SecurityEvent, details: SecurityEventDetails): void {
    this.events.push({ event, ...details });
  }
}

export default InMemorySecurityLogger;
