import request from 'supertest';

import { UNVERIFIED_KEEP_MS } from '@infrastructure/repository/UserRepository';
import { makeAccount } from '@tests/helpers/accounts';
import { startTestServer, type TestServer } from '@tests/helpers/testServer';

/**
 * 이메일 인증
 * 가입 → 인증 메일(링크) → 링크 클릭 → 로그인 가능
 */
describe('이메일 인증', () => {
  let server: TestServer;

  const signUp = (id: string) => {
    const account = makeAccount(id);
    return request(server.app)
      .post('/register')
      .send({ ...account, passwordConfirm: account.password });
  };
  const login = (id: string) =>
    request(server.app).post('/login').send({ id, password: 'Demo1234!' });
  // 메일 속 링크를 브라우저처럼 연다
  const openLink = (url: string) => {
    const { pathname, search } = new URL(url);
    return request(server.app).get(`${pathname}${search}`);
  };
  // 재발송 메일은 응답한 뒤에 나가므로, 나갈 때까지 기다린다
  const resend = async (email: string) => {
    const res = await request(server.app).post('/verify-email/resend').send({ email });
    await server.settle();
    return res;
  };
  const lastLinkTo = (id: string) => server.mailbox.lastVerifyUrlTo(`${id}@example.com`) as string;

  beforeAll(async () => {
    server = await startTestServer();
  });

  afterAll(async () => {
    await server?.stop();
  });

  it('가입하면 그 이메일로 인증 링크를 보낸다', async () => {
    await signUp('mail1').expect(200);

    expect(lastLinkTo('mail1')).toMatch(/\/verify-email\?token=[0-9a-f]{64}$/);
  });

  it('인증 전에는 로그인할 수 없고(403), 링크를 누르면 로그인할 수 있다', async () => {
    await signUp('mail2').expect(200);

    const before = await login('mail2');
    expect(before.status).toBe(403);

    await openLink(lastLinkTo('mail2')).expect(200);

    const after = await login('mail2');
    expect(after.status).toBe(200);
  });

  it('비밀번호가 틀리면 인증 여부를 알려 주지 않는다(401)', async () => {
    await signUp('mail3').expect(200);

    const res = await request(server.app)
      .post('/login')
      .send({ id: 'mail3', password: 'Wrong1234!' });

    expect(res.status).toBe(401);
  });

  it('인증 링크는 한 번만 쓸 수 있다', async () => {
    await signUp('mail4').expect(200);
    const link = lastLinkTo('mail4');

    await openLink(link).expect(200);
    const again = await openLink(link);

    expect(again.status).toBe(400);
  });

  it('만료된 링크로는 인증할 수 없다', async () => {
    await signUp('mail5').expect(200);
    await server.database
      .getCollection('email_verifications')
      .updateMany({ userId: 'mail5' }, { $set: { expiresAt: new Date(Date.now() - 1000) } });

    const res = await openLink(lastLinkTo('mail5'));

    expect(res.status).toBe(400);
    expect((await login('mail5')).status).toBe(403);
  });

  it('DB에는 토큰 원본이 아니라 해시만 저장한다', async () => {
    await signUp('mail6').expect(200);
    const token = new URL(lastLinkTo('mail6')).searchParams.get('token');

    const saved = await server.database
      .getCollection('email_verifications')
      .findOne({ userId: 'mail6' });

    expect(saved?.tokenHash).toBeTruthy();
    expect(saved?.tokenHash).not.toBe(token);
  });

  it('재발송하면 새 링크가 가고, 이전 링크는 쓸 수 없다', async () => {
    await signUp('mail7').expect(200);
    const oldLink = lastLinkTo('mail7');

    expect((await resend('mail7@example.com')).status).toBe(200);
    const newLink = lastLinkTo('mail7');

    expect(newLink).not.toBe(oldLink);
    expect((await openLink(oldLink)).status).toBe(400);
    await openLink(newLink).expect(200);
  });

  it('재발송 응답은 가입 여부와 상관없이 같고, 없는 이메일로는 메일을 보내지 않는다', async () => {
    await signUp('mail8').expect(200);
    const sentBefore = server.mailbox.sent.length;

    const known = await resend('mail8@example.com');
    const unknown = await resend('nobody@example.com');

    expect(known.status).toBe(200);
    expect(unknown.status).toBe(200);
    expect(unknown.body.message).toBe(known.body.message);
    expect(server.mailbox.sent.length).toBe(sentBefore + 1);
  });

  it('인증 기능 전에 가입한 기존 사용자(emailVerified 필드 없음)는 그대로 로그인할 수 있다', async () => {
    await signUp('legacy1').expect(200);
    // 기존 사용자 문서처럼 필드를 지운다
    await server.database
      .getCollection('users')
      .updateOne({ id: 'legacy1' }, { $unset: { emailVerified: '' } });

    expect((await login('legacy1')).status).toBe(200);
  });

  it('일주일 동안 인증하지 않은 가입은 지워져, 이메일의 주인이 다시 가입할 수 있다', async () => {
    const users = server.database.getCollection('users');
    await signUp('squatter').expect(200);
    await signUp('owner').expect(200);
    await openLink(lastLinkTo('owner')).expect(200);
    await signUp('waiting').expect(200);

    const left = (await users.findOne({ id: 'waiting' }))?.unverifiedExpiresAt.getTime();
    expect(Math.abs(left - Date.now() - UNVERIFIED_KEEP_MS)).toBeLessThan(60_000);
    expect(await users.findOne({ id: 'owner' })).not.toHaveProperty('unverifiedExpiresAt');

    // MongoDB는 1분마다 청소한다. 테스트에서는 1초마다 하게 한다
    await server.database
      .getClient()
      .db('admin')
      .command({ setParameter: 1, ttlMonitorSleepSecs: 1 });
    // 인증한 계정에 기한이 잘못 남아 있어도 지워지면 안 된다
    await users.updateMany(
      { id: { $in: ['squatter', 'owner'] } },
      { $set: { unverifiedExpiresAt: new Date(Date.now() - 1000) } },
    );
    const until = Date.now() + 70_000;
    while ((await users.findOne({ id: 'squatter' })) && Date.now() < until) {
      await new Promise((resolve) => {
        setTimeout(resolve, 200);
      });
    }

    const found = await users.find({ id: { $in: ['squatter', 'owner', 'waiting'] } }).toArray();
    expect(found.map(({ id }) => id).sort()).toEqual(['owner', 'waiting']);
    const { password } = makeAccount('squatter');
    await request(server.app)
      .post('/register')
      .send({
        ...makeAccount('realowner'),
        email: makeAccount('squatter').email,
        passwordConfirm: password,
      })
      .expect(200);
  }, 90_000);

  describe('인증 메일을 보내지 못했을 때', () => {
    it('가입은 성공으로 답하고, 인증 메일을 다시 받는 화면으로 보낸다', async () => {
      server.mailbox.failNextSend();

      const res = await signUp('mail9');

      expect(res.status).toBe(200);
      expect(res.body.verificationEmailSent).toBe(false);
      expect(res.body.message).toContain('가입은 완료');

      const page = await request(server.app).get(res.body.redirect).expect(200);
      expect(page.text).toContain('가입은 완료');
      expect(page.text).toContain('action="/verify-email/resend"');
    });

    it('재발송이 실패해도 응답은 없는 이메일일 때와 똑같다(계정 열거 방지)', async () => {
      await signUp('mail12').expect(200);
      server.mailbox.failNextSend();
      const known = await resend('mail12@example.com');
      const unknown = await resend('nobody@example.com');

      expect(known.status).toBe(200);
      expect(known.status).toBe(unknown.status);
      expect(known.body).toEqual(unknown.body);

      // 실패한 뒤에도 다시 눌러 인증을 마칠 수 있다
      await resend('mail12@example.com');
      await openLink(lastLinkTo('mail12')).expect(200);
    });

    it('재발송이 실패하면 먼저 받은 링크는 그대로 쓸 수 있다', async () => {
      await signUp('mail13').expect(200);
      const firstLink = lastLinkTo('mail13');

      server.mailbox.failNextSend();
      await resend('mail13@example.com');

      await openLink(firstLink).expect(200);
      // 아무도 받지 못한 토큰은 남기지 않는다
      const left = await server.database
        .getCollection('email_verifications')
        .countDocuments({ userId: 'mail13' });
      expect(left).toBe(0);
    });

    it('메일이 느려도 재발송 응답은 기다리지 않는다(응답 시간으로 가입 여부가 드러나지 않게)', async () => {
      await signUp('mail14').expect(200);
      const sentBefore = server.mailbox.sent.length;
      const release = server.mailbox.holdNextSend();

      // 메일이 아직 붙잡혀 있는데도 응답이 온다
      await request(server.app)
        .post('/verify-email/resend')
        .send({ email: 'mail14@example.com' })
        .expect(200);
      expect(server.mailbox.sent.length).toBe(sentBefore);

      release();
      await server.settle();
      expect(server.mailbox.sent.length).toBe(sentBefore + 1);
    });

    it('앱 로그인 화면에서 왔으면 다시 받는 화면에서도 그 주소를 기억한다', async () => {
      const returnTo = '/oauth/authorize?client_id=app';
      const query = new URLSearchParams({ reason: 'signup', returnTo });

      const page = await request(server.app).get(`/verify-email/resend?${query}`).expect(200);
      expect(page.text).toContain(`name="returnTo" value="${returnTo}"`);

      const after = await request(server.app)
        .post('/verify-email/resend')
        .type('form')
        .send({ email: 'nobody@example.com', returnTo })
        .expect(200);
      expect(after.text).toContain(`href="${returnTo}"`);

      const evil = await request(server.app)
        .get('/verify-email/resend?returnTo=https://evil.example/oauth/authorize?x=1')
        .expect(200);
      expect(evil.text).not.toContain('evil.example');
    });

    it('다시 받은 메일의 링크로 인증하고 로그인할 수 있다', async () => {
      server.mailbox.failNextSend();
      await signUp('mail10').expect(200);

      await resend('mail10@example.com');
      await openLink(lastLinkTo('mail10')).expect(200);

      expect((await login('mail10')).status).toBe(200);
    });
  });

  it('메일이 정상으로 나가면 로그인 화면으로 보낸다', async () => {
    const res = await signUp('mail11').expect(200);

    expect(res.body.verificationEmailSent).toBe(true);
    expect(res.body.redirect).toBe('/login');
  });
});
