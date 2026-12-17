import request from 'supertest';

import Argon2PasswordService from '@infrastructure/services/Argon2PasswordService';
import { makeAccount, signUpVerified } from '@tests/helpers/accounts';
import { startTestServer, type TestServer } from '@tests/helpers/testServer';

/**
 * 결함 #11: 로그인 실패 응답으로 아이디가 가입돼 있는지 알 수 있었다(계정 열거).
 * - 없는 아이디: "등록되지 않은 유저입니다." / 틀린 비밀번호: "아이디 또는 패스워드가 일치하지 않습니다."
 * - 없는 아이디는 비밀번호 비교(argon2, 일부러 느린 계산)를 건너뛰어 응답이 눈에 띄게 빨랐다.
 */
describe('결함 #11: 로그인 실패로 계정 존재가 드러나지 않는다', () => {
  let server: TestServer;

  // 비밀번호 비교가 몇 번 호출됐는지 센다(응답 시간 차이의 원인)
  let compareCalls = 0;
  const originalCompare = Argon2PasswordService.prototype.comparePassword;

  const login = (id: string, password: string) =>
    request(server.app).post('/login').send({ id, password });

  beforeAll(async () => {
    Argon2PasswordService.prototype.comparePassword = async function countingCompare(
      password: string,
      hashedPassword: string,
    ) {
      compareCalls += 1;
      return originalCompare.call(this, password, hashedPassword);
    };
    server = await startTestServer();
    await signUpVerified(server, makeAccount('enumuser1'));
  });

  afterAll(async () => {
    Argon2PasswordService.prototype.comparePassword = originalCompare;
    await server?.stop();
  });

  it('없는 아이디와 틀린 비밀번호의 응답(상태 코드, 메시지)이 같다', async () => {
    const unknownUser = await login('nosuchuser1', 'Demo1234!');
    const wrongPassword = await login('enumuser1', 'Wrong1234!');

    expect(unknownUser.status).toBe(401);
    expect(wrongPassword.status).toBe(401);
    expect(unknownUser.body.message).toBe(wrongPassword.body.message);
  });

  it('없는 아이디여도 비밀번호 비교를 한 번 한다(응답 시간으로 구분되지 않게)', async () => {
    compareCalls = 0;

    await login('nosuchuser2', 'Demo1234!');

    expect(compareCalls).toBe(1);
  });
});
