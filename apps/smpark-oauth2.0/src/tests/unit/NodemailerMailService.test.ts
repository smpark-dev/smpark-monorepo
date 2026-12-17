import NodemailerMailService from '@infrastructure/services/NodemailerMailService';

import type { EnvConfig } from '@dotenv/env';

/**
 * 배포 환경(production, staging)에서 SMTP 설정이 빠지면 서버 시작 단계에서 실패해야 한다.
 * (예전에는 staging에서 조용히 넘어가서, 메일이 안 가 가입자가 로그인할 수 없었다)
 */
const envWith = (nodeEnv: string, smtp = false) =>
  ({
    nodeEnv,
    smtpHost: smtp ? 'smtp.example.com' : undefined,
    smtpPort: smtp ? '465' : undefined,
    smtpUser: smtp ? 'user@example.com' : undefined,
    smtpPass: smtp ? 'pass' : undefined,
  }) as unknown as EnvConfig;

describe('NodemailerMailService: SMTP 설정 확인', () => {
  it.each(['production', 'staging'])('%s에서 SMTP 설정이 없으면 생성할 때 에러', (nodeEnv) => {
    expect(() => new NodemailerMailService(envWith(nodeEnv))).toThrow('SMTP');
  });

  it('development에서는 SMTP 설정이 없어도 생성된다(링크를 로그로 대신 남김)', () => {
    expect(() => new NodemailerMailService(envWith('development'))).not.toThrow();
  });

  it('SMTP 설정이 있으면 배포 환경에서도 생성된다', () => {
    expect(() => new NodemailerMailService(envWith('staging', true))).not.toThrow();
  });
});
