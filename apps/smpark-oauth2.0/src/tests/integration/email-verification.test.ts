import request from 'supertest';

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

    await request(server.app)
      .post('/verify-email/resend')
      .send({ email: 'mail7@example.com' })
      .expect(200);
    const newLink = lastLinkTo('mail7');

    expect(newLink).not.toBe(oldLink);
    expect((await openLink(oldLink)).status).toBe(400);
    await openLink(newLink).expect(200);
  });

  it('재발송 응답은 가입 여부와 상관없이 같고, 없는 이메일로는 메일을 보내지 않는다', async () => {
    await signUp('mail8').expect(200);
    const sentBefore = server.mailbox.sent.length;

    const known = await request(server.app)
      .post('/verify-email/resend')
      .send({ email: 'mail8@example.com' });
    const unknown = await request(server.app)
      .post('/verify-email/resend')
      .send({ email: 'nobody@example.com' });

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
      const resend = (email: string) =>
        request(server.app).post('/verify-email/resend').send({ email });

      server.mailbox.failNextSend();
      const known = await resend('mail12@example.com');
      const unknown = await resend('nobody@example.com');

      expect(known.status).toBe(200);
      expect(known.status).toBe(unknown.status);
      expect(known.body).toEqual(unknown.body);

      // 실패한 뒤에도 다시 눌러 인증을 마칠 수 있다
      await resend('mail12@example.com').expect(200);
      await openLink(lastLinkTo('mail12')).expect(200);
    });

    it('다시 받은 메일의 링크로 인증하고 로그인할 수 있다', async () => {
      server.mailbox.failNextSend();
      await signUp('mail10').expect(200);

      await request(server.app)
        .post('/verify-email/resend')
        .send({ email: 'mail10@example.com' })
        .expect(200);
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
