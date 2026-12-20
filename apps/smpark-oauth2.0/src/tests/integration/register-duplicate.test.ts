import request from 'supertest';

import { startTestServer, type TestServer } from '@tests/helpers/testServer';

/**
 * 결함 #10: 중복 확인(findById)과 저장(insertOne) 사이에 비밀번호 해시가 있어 틈이 넓고,
 * DB에 unique 인덱스가 없어 같은 아이디로 동시에 가입하면 둘 다 저장됐다.
 * 이메일은 중복 확인 자체가 없었다.
 */
describe('결함 #10: 중복 가입 방지', () => {
  let server: TestServer;

  const signUp = (id: string, email: string) =>
    request(server.app)
      .post('/register')
      .send({ id, password: 'Demo1234!', passwordConfirm: 'Demo1234!', name: id, email });

  const countUsers = (filter: object) =>
    server.database.getCollection('users').countDocuments(filter);

  beforeAll(async () => {
    server = await startTestServer();
  });

  afterAll(async () => {
    await server?.stop();
  });

  it('같은 아이디로 동시에 가입하면 하나만 저장된다', async () => {
    const results = await Promise.all([
      signUp('dupid1', 'dupid1-a@example.com'),
      signUp('dupid1', 'dupid1-b@example.com'),
      signUp('dupid1', 'dupid1-c@example.com'),
    ]);

    const statuses = results.map((r) => r.status);
    expect(statuses.filter((status) => status === 200)).toHaveLength(1);
    expect(statuses.filter((status) => status === 409)).toHaveLength(2);
    expect(await countUsers({ id: 'dupid1' })).toBe(1);
  });

  it('다른 아이디라도 이미 쓰는 이메일이면 409로 거절한다', async () => {
    await signUp('mailowner1', 'shared@example.com').expect(200);

    const res = await signUp('mailthief1', 'shared@example.com');

    expect(res.status).toBe(409);
    expect(await countUsers({ email: 'shared@example.com' })).toBe(1);
  });

  it('이메일 대소문자만 다르게 써도 같은 이메일로 본다', async () => {
    await signUp('caseowner1', 'case@example.com').expect(200);

    const res = await signUp('casethief1', 'CASE@Example.COM');

    expect(res.status).toBe(409);
  });

  it('같은 이메일로 동시에 가입해도 하나만 저장된다', async () => {
    const results = await Promise.all([
      signUp('racemail1', 'race@example.com'),
      signUp('racemail2', 'race@example.com'),
    ]);

    const statuses = results.map((r) => r.status);
    expect(statuses.filter((status) => status === 200)).toHaveLength(1);
    expect(await countUsers({ email: 'race@example.com' })).toBe(1);
  });
});
