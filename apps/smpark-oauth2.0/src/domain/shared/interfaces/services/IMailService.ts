export type ChatAlertMail = {
  siteName: string;
  chatUrl: string;
  // 답을 기다리는 방문자를 부르는 이름(아이디나 "방문자 4821")
  visitors: string[];
};

export type ChatReplyMail = { siteName: string; pageUrl: string };

// 메일 발송. 구현(SMTP 등)은 infrastructure에 있고, 테스트에서는 메모리 구현으로 바꿔 끼운다.
export interface IMailService {
  // 보내지 못하면 MailSendError를 던진다
  sendEmailVerification(to: string, verifyUrl: string): Promise<void>;
  sendChatAlert(to: string, alert: ChatAlertMail): Promise<void>;
  sendChatReply(to: string, reply: ChatReplyMail): Promise<void>;
}
