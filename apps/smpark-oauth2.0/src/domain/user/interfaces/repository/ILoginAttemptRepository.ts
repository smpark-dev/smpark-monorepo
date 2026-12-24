/**
 * 로그인 실패 횟수 저장소 (아이디별, 일정 시간 뒤 자동으로 사라진다)
 * 아이디는 사용자가 입력한 문자열 그대로 받는다: 없는 아이디도 똑같이 세야
 * 응답만 보고 계정이 있는지 알 수 없다.
 */
export interface ILoginAttemptRepository {
  /**
   * 비밀번호를 비교하기 전에 시도 한 번을 먼저 센다. 몇 번째 시도인지 돌려주고, 이미 max번 셌으면 null이다.
   * 확인과 세기를 한 번에(원자적) 해야 한다. 나누면 동시에 온 요청이 모두 "아직 안 막혔다"를 보고 지나간다.
   * 셀 때마다 만료를 windowSeconds 뒤로 다시 맞춘다. 막힌 시도는 세지도, 만료를 늘리지도 않는다.
   */
  reserveAttempt(loginId: string, max: number, windowSeconds: number): Promise<number | null>;
  // 로그인에 성공하면 지운다
  clear(loginId: string): Promise<void>;
}
