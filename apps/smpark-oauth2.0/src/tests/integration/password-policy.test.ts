import request from 'supertest';

import { startTestServer, type TestServer } from '@tests/helpers/testServer';

/**
 * 비밀번호 규칙 (NIST SP 800-63B 방향)
 * - 8~64자, 아이디 포함 불가, 흔한 비밀번호·한 글자 반복 불가
 * 예전에는 빈 값만 막아서 "1" 한 글자로도 가입할 수 있었다.
 */
describe('비밀번호 규칙', () => {
  let server: TestServer;

  const signUp = (id: string, password: string) =>
    request(server.app)
      .post('/register')
      .set('Content-Type', 'application/json')
      .send({ id, password, passwordConfirm: password, name: id, email: `${id}@example.com` });

  const userExists = async (id: string) =>
    Boolean(await server.database.getCollection('users').findOne({ id }));

  beforeAll(async () => {
    server = await startTestServer();
  });

  afterAll(async () => {
    await server?.stop();
  });

  it.each([
    ['한 글자', 'pwpol1', '1', '8자 이상 64자 이하'],
    ['7자', 'pwpol2', 'Abc123!', '8자 이상 64자 이하'],
    ['65자', 'pwpol3', 'a'.repeat(32) + 'b'.repeat(33), '8자 이상 64자 이하'],
    ['아이디 포함(대소문자 무시)', 'mango', 'MyMANGO2026!', '아이디를 넣을 수 없습니다'],
    ['흔한 비밀번호', 'pwpol5', 'password1', '너무 흔한 비밀번호'],
    ['흔한 비밀번호(대문자)', 'pwpol6', 'QWERTY123', '너무 흔한 비밀번호'],
    ['한 글자 반복', 'pwpol7', 'zzzzzzzzzz', '너무 흔한 비밀번호'],
  ])('%s는 가입할 수 없다(400)', async (_, id, password, message) => {
    const res = await signUp(id, password);

    expect(res.status).toBe(400);
    expect(res.body.message).toContain(message);
    expect(await userExists(id)).toBe(false);
  });

  it.each([
    ['8자', 'pwpol8', 'Kq7#mZ2x'],
    ['64자 문장형', 'pwpol9', 'correct horse battery staple '.repeat(2).slice(0, 64)],
  ])('%s는 가입된다', async (_, id, password) => {
    await signUp(id, password).expect(200);

    expect(await userExists(id)).toBe(true);
  });

  it('가입 화면에 규칙 안내가 있다', async () => {
    const page = await request(server.app).get('/register').expect(200);

    expect(page.text).toContain('id="pwHint"');
    expect(page.text).toContain('8~64자');
  });
});
