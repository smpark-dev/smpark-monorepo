import { inject, injectable } from 'inversify';
import nodemailer, { Transporter } from 'nodemailer';

import { TYPES } from '@constants/di';
import { ERROR_MESSAGES } from '@constants/errorMessages';
import { MailSendError } from '@domain/shared/errors/MailSendError';
import { logger } from '@infrastructure/configs/winston';

import type {
  ChatAlertMail,
  ChatReplyMail,
  IMailService,
} from '@domain/shared/interfaces/services/IMailService';
import type { EnvConfig } from '@dotenv/env';
import type { SendMailOptions } from 'nodemailer';

/**
 * SMTP(Gmail 등)로 메일을 보낸다.
 * SMTP 설정이 없으면
 * - 배포 환경(production, staging): 서버 시작 시 바로 에러를 내서 배포가 실패하게 한다
 * - 개발 환경: 인증 링크를 로그에 찍는다(메일 없이도 개발 가능)
 */
// SMTP 설정이 반드시 있어야 하는 환경
const MAIL_REQUIRED_ENVS = ['production', 'staging'];

@injectable()
class NodemailerMailService implements IMailService {
  private transporter: Transporter | null;

  constructor(@inject(TYPES.env) private env: EnvConfig) {
    const { smtpHost, smtpPort, smtpUser, smtpPass } = env;
    this.transporter =
      smtpHost && smtpUser && smtpPass
        ? nodemailer.createTransport({
            host: smtpHost,
            port: Number(smtpPort) || 465,
            secure: (Number(smtpPort) || 465) === 465, // 465는 처음부터 TLS, 587은 STARTTLS
            auth: { user: smtpUser, pass: smtpPass },
          })
        : null;

    // 배포 환경에서 설정이 빠졌으면, 가입 요청이 들어올 때까지 기다리지 않고 지금 실패시킨다
    if (!this.transporter && MAIL_REQUIRED_ENVS.includes(env.nodeEnv)) {
      throw new Error(
        `[mail] ${env.nodeEnv} 환경에는 SMTP 설정(SMTP_HOST, SMTP_USER, SMTP_PASS)이 필요합니다.`,
      );
    }
  }

  async sendEmailVerification(to: string, verifyUrl: string): Promise<void> {
    // 설정 없이 여기 오는 건 개발 환경뿐이다(배포 환경은 생성자에서 이미 막았다)
    if (!this.transporter) {
      logger.warn(`[mail] SMTP 설정 없음(개발용). ${to} 인증 링크: ${verifyUrl}`);
      return;
    }
    await this.send(ERROR_MESSAGES.EMAIL_VERIFICATION.SEND_FAILED, {
      to,
      subject: '[smPark] 이메일 인증을 완료해 주세요',
      text: `아래 링크를 눌러 이메일 인증을 완료해 주세요(24시간 동안 유효).\n\n${verifyUrl}`,
      html: `<p>아래 버튼을 눌러 이메일 인증을 완료해 주세요. (24시간 동안 유효)</p>
<p><a href="${verifyUrl}">이메일 인증하기</a></p>`,
    });
  }

  // 사이트 이름은 앱 주인이 적은 글자라 HTML에 넣지 않고 글로만 보낸다
  async sendChatAlert(to: string, { siteName, chatUrl, visitors }: ChatAlertMail): Promise<void> {
    if (!this.transporter) {
      logger.warn(`[mail] SMTP 설정 없음(개발용). ${to} 채팅 알림: ${chatUrl}`);
      return;
    }
    await this.send('채팅 알림 메일을 보내지 못했습니다.', {
      to,
      subject: `[smPark] ${siteName}에 답을 기다리는 질문이 ${visitors.length}개 있어요`,
      text: [
        `${siteName}에서 아직 보지 않은 질문이 있어요.`,
        visitors.map((number) => `- 방문자 ${number}`).join('\n'),
        `아래 주소에서 "받은 질문"을 눌러 답할 수 있어요.\n${chatUrl}`,
        '질문을 볼 때까지 같은 대화는 다시 알리지 않아요.',
      ].join('\n\n'),
    });
  }

  // 답의 내용은 넣지 않는다. 확인하지 않은 주소라 남에게 갈 수 있다
  async sendChatReply(to: string, { siteName, pageUrl }: ChatReplyMail): Promise<void> {
    if (!this.transporter) {
      logger.warn(`[mail] SMTP 설정 없음(개발용). ${to} 채팅 답: ${pageUrl}`);
      return;
    }
    await this.send('채팅 답 메일을 보내지 못했습니다.', {
      to,
      subject: `[smPark] ${siteName}에 남긴 질문에 답이 왔어요`,
      text: [
        `${siteName}에 남긴 질문에 답이 왔어요.`,
        `질문을 남긴 그 브라우저에서 아래 주소를 열면 볼 수 있어요.\n${pageUrl}`,
        '메일을 그만 받으려면 채팅창에서 "그만 받기"를 눌러 주세요.',
        '질문을 남긴 적이 없다면 누군가 주소를 잘못 적은 것이니 이 메일을 무시해 주세요.',
      ].join('\n\n'),
    });
  }

  private async send(failMessage: string, mail: SendMailOptions): Promise<void> {
    try {
      await this.transporter?.sendMail({ from: this.env.mailFrom || this.env.smtpUser, ...mail });
    } catch (error) {
      logger.error(`[mail] ${failMessage} 원인: ${(error as Error).message}`);
      // 원래 오류(SMTP 응답 등)를 cause로 남겨 원인 추적이 끊기지 않게 한다
      throw new MailSendError(failMessage, { cause: error });
    }
  }
}

export default NodemailerMailService;
