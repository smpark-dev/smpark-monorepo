import request from 'supertest';

import type { TestServer } from '@tests/helpers/testServer';

export type Account = { id: string; password: string; name: string; email: string };

export const makeAccount = (id: string): Account => ({
  id,
  password: 'Demo1234!',
  name: id,
  email: `${id}@example.com`,
});

/**
 * 가입 후, 가짜 메일함에서 인증 링크를 꺼내 클릭해 이메일 인증까지 마친다.
 * (실제 사용자가 가입 → 메일 확인 → 링크 클릭 하는 순서와 같다)
 */
export const signUpVerified = async (server: TestServer, account: Account): Promise<void> => {
  await request(server.app)
    .post('/register')
    .send({ ...account, passwordConfirm: account.password })
    .expect(200);

  const verifyUrl = server.mailbox.lastVerifyUrlTo(account.email);
  if (!verifyUrl) {
    throw new Error(`${account.email}로 보낸 인증 메일이 없습니다.`);
  }
  const { pathname, search } = new URL(verifyUrl);
  await request(server.app).get(`${pathname}${search}`).expect(200);
};
