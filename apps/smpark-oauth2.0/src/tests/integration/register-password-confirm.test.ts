import request from 'supertest';

import { makeAccount } from '@tests/helpers/accounts';
import { startTestServer, type TestServer } from '@tests/helpers/testServer';

/**
 * 회원가입 비밀번호 확인
 * 화면에서 두 칸을 비교하지만, 화면을 거치지 않고 API로 직접 보낸 요청도 서버가 막는다.
 */
describe('회원가입 비밀번호 확인', () => {
  let server: TestServer;

  const signUp = (body: Record<string, string>) =>
    request(server.app).post('/register').set('Content-Type', 'application/json').send(body);

  beforeAll(async () => {
    server = await startTestServer();
  });

  afterAll(async () => {
    await server?.stop();
  });

  it('비밀번호 확인이 없으면 400이고 계정을 만들지 않는다', async () => {
    const res = await signUp({ ...makeAccount('pwc1') });

    expect(res.status).toBe(400);
    expect(res.body.message).toBe('비밀번호 확인을 입력해 주세요.');
    expect(await server.database.getCollection('users').findOne({ id: 'pwc1' })).toBeNull();
  });

  it('비밀번호와 다르면 400이고 계정을 만들지 않는다', async () => {
    const res = await signUp({ ...makeAccount('pwc2'), passwordConfirm: 'Other1234!' });

    expect(res.status).toBe(400);
    expect(res.body.message).toBe('비밀번호와 비밀번호 확인이 일치하지 않습니다.');
    expect(await server.database.getCollection('users').findOne({ id: 'pwc2' })).toBeNull();
  });

  it('같으면 가입된다', async () => {
    const account = makeAccount('pwc3');

    await signUp({ ...account, passwordConfirm: account.password }).expect(200);

    expect(await server.database.getCollection('users').findOne({ id: 'pwc3' })).toBeTruthy();
  });

  it('가입 화면에 비밀번호 확인 칸이 있다', async () => {
    const page = await request(server.app).get('/register').expect(200);

    expect(page.text).toContain('id="regInputPasswordConfirm"');
  });
});
