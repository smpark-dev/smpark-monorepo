import { inject, injectable } from 'inversify';
import nodemailer, { Transporter } from 'nodemailer';

import { TYPES } from '@constants/di';
import { ERROR_MESSAGES } from '@constants/errorMessages';
import { MailSendError } from '@domain/shared/errors/MailSendError';
import { logger } from '@infrastructure/configs/winston';

import type { IMailService } from '@domain/shared/interfaces/services/IMailService';
import type { EnvConfig } from '@dotenv/env';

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
    if (!this.transporter) {
      // 여기 오는 건 개발 환경뿐이다(배포 환경은 생성자에서 이미 막았다)
      logger.warn(`[mail] SMTP 설정 없음(개발용). ${to} 인증 링크: ${verifyUrl}`);
      return;
    }

    try {
      await this.transporter.sendMail({
        from: this.env.mailFrom || this.env.smtpUser,
        to,
        subject: '[smPark] 이메일 인증을 완료해 주세요',
        text: `아래 링크를 눌러 이메일 인증을 완료해 주세요(24시간 동안 유효).\n\n${verifyUrl}`,
        html: `<p>아래 버튼을 눌러 이메일 인증을 완료해 주세요. (24시간 동안 유효)</p>
<p><a href="${verifyUrl}">이메일 인증하기</a></p>`,
      });
    } catch (error) {
      logger.error(`[mail] 인증 메일 발송 실패: ${(error as Error).message}`);
      // 원래 오류(SMTP 응답 등)를 cause로 남겨 원인 추적이 끊기지 않게 한다
      throw new MailSendError(ERROR_MESSAGES.EMAIL_VERIFICATION.SEND_FAILED, { cause: error });
    }
  }
}

export default NodemailerMailService;
