import { createServer, type AddressInfo, type Server } from 'node:net';

import { MailSendError } from '@domain/shared/errors/MailSendError';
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

/** 받은 메일을 모아 두는 가짜 메일 서버. 진짜 SMTP로 말을 주고받는다 */
const startMailServer = async () => {
  const inbox: Array<{ from: string; to: string[]; body: string }> = [];
  const server: Server = createServer((socket) => {
    let mail = { from: '', to: [] as string[], body: '' };
    let isBody = false;
    let rest = '';
    socket.write('220 test\r\n');
    socket.on('data', (chunk) => {
      const lines = (rest + chunk).split('\r\n');
      rest = lines.pop() ?? '';
      for (const line of lines) {
        if (isBody && line !== '.') {
          mail.body += `${line}\n`;
        } else if (isBody) {
          isBody = false;
          inbox.push(mail);
          mail = { from: '', to: [], body: '' };
          socket.write('250 ok\r\n');
        } else if (line.startsWith('EHLO')) {
          socket.write('250-test\r\n250 AUTH PLAIN\r\n');
        } else if (line.startsWith('AUTH')) {
          socket.write('235 ok\r\n');
        } else if (line === 'DATA') {
          isBody = true;
          socket.write('354 go\r\n');
        } else if (line === 'QUIT') {
          socket.end('221 bye\r\n');
        } else {
          if (line.startsWith('MAIL FROM:')) mail.from = line;
          if (line.startsWith('RCPT TO:')) mail.to.push(line);
          socket.write('250 ok\r\n');
        }
      }
    });
  });
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  return { server, inbox, port: (server.address() as AddressInfo).port };
};

describe('NodemailerMailService: 실제로 보내기', () => {
  let mail: Awaited<ReturnType<typeof startMailServer>>;

  beforeAll(async () => {
    mail = await startMailServer();
  });
  afterAll(() => {
    mail.server.close();
  });
  beforeEach(() => {
    mail.inbox.length = 0;
  });

  const serviceWith = (mailFrom?: string) =>
    new NodemailerMailService({
      ...envWith('staging', true),
      smtpHost: '127.0.0.1',
      smtpPort: String(mail.port),
      mailFrom,
    });

  // 보내는 사람을 적는 방법 셋. 라이브러리를 올렸을 때 하나라도 거절되면 여기서 드러난다
  it.each([undefined, 'sender@example.com', 'smPark 알림 <sender@example.com>'])(
    '보내는 사람이 %s일 때 답 메일이 나간다',
    async (mailFrom) => {
      await serviceWith(mailFrom).sendChatReply('Visitor+1@example.com', {
        siteName: 'space',
        pageUrl: 'https://space.test/topics?smpchat=open',
      });

      expect(mail.inbox).toHaveLength(1);
      const [{ from, to, body }] = mail.inbox;
      expect(from).toContain(mailFrom ? '<sender@example.com>' : '<user@example.com>');
      expect(to).toEqual([expect.stringContaining('<Visitor+1@example.com>')]);
      expect(body).toMatch(/^Subject: /m);
    },
  );

  it('보내는 사람을 잘못 적었으면 보내지 않고 메일 오류로 알린다', async () => {
    await expect(
      serviceWith('smPark').sendEmailVerification('user@example.com', 'https://auth.test/verify'),
    ).rejects.toThrow(MailSendError);
    expect(mail.inbox).toHaveLength(0);
  });
});
