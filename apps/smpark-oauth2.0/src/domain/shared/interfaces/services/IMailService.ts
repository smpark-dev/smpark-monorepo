// 메일 발송. 구현(SMTP 등)은 infrastructure에 있고, 테스트에서는 메모리 구현으로 바꿔 끼운다.
export interface IMailService {
  // 보내지 못하면 MailSendError를 던진다
  sendEmailVerification(to: string, verifyUrl: string): Promise<void>;
}
