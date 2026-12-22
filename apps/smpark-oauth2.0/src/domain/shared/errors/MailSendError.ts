/**
 * 메일을 보내지 못했다는 오류.
 * 다른 오류와 구분해, "메일만 실패한 경우"를 골라 다룰 수 있게 한다(가입은 유지하는 등).
 */
export class MailSendError extends Error {
  constructor(message: string, options?: ErrorOptions) {
    super(message, options);
    this.name = 'MailSendError';
  }
}
