/**
 * 보안 사건 기록(감사 로그)
 * 나중에 "언제, 누가, 어느 앱으로 무슨 일이 있었는지" 추적하려고 남긴다.
 *
 * 남기는 것: 아이디, client_id, IP, 토큰 묶음 id 같은 "식별 정보"
 * 절대 남기지 않는 것: 비밀번호, 토큰 원문, client_secret (로그가 새도 계정을 뺏기지 않게)
 */
export type SecurityEvent =
  | 'login_failed' // 로그인 실패(아이디 없음·비밀번호 틀림 구분 없이)
  | 'login_locked' // 연속 실패로 잠김(잠기는 순간 한 번)
  | 'refresh_reuse_detected' // 이미 쓴 refresh 토큰이 다시 옴(탈취 의심) → 묶음 전체 폐기
  | 'client_auth_failed' // 앱 인증(client_id + client_secret) 실패
  | 'client_secret_issued' // 앱 비밀번호 발급(처음 발급·재발급 모두)
  | 'token_revoked'; // 앱의 토큰 폐기 요청

export type SecurityEventDetails = Record<string, string | number | undefined>;

// 요청에서 온 부가 정보(유스케이스의 업무 입력과 구분한다)
export type RequestMeta = { ip?: string };

export interface ISecurityLogger {
  log(event: SecurityEvent, details: SecurityEventDetails): void;
}
