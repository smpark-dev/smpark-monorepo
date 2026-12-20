/**
 * 로그인 실패 횟수 저장소 (아이디별, 일정 시간 뒤 자동으로 사라진다)
 * 아이디는 사용자가 입력한 문자열 그대로 받는다: 없는 아이디도 똑같이 세야
 * 응답만 보고 계정이 있는지 알 수 없다.
 */
export interface ILoginAttemptRepository {
  // 지금까지 쌓인 실패 횟수(없으면 0)
  countFailures(loginId: string): Promise<number>;
  // 실패를 1 올리고 만료를 windowSeconds 뒤로 다시 맞춘다. 올린 뒤의 횟수를 돌려준다
  recordFailure(loginId: string, windowSeconds: number): Promise<number>;
  // 로그인에 성공하면 지운다
  clear(loginId: string): Promise<void>;
}
