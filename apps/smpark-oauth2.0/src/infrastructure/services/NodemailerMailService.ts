import { inject, injectable } from 'inversify';
import nodemailer, { Transporter } from 'nodemailer';

import { ERROR_MESSAGES } from '@constants/errorMessages';
import { CustomError } from '@domain/shared/errors/CustomError';
import { logger } from '@infrastructure/configs/winston';

import type { IMailService } from '@domain/shared/interfaces/services/IMailService';
import type { EnvConfig } from '@dotenv/env';

/**
 * SMTP(Gmail 등)로 메일을 보낸다.
 * SMTP 설정이 없으면: 개발 환경에서는 인증 링크를 로그에 찍고, 운영 환경에서는 에러를 낸다.
 */
@injectable()
class NodemailerMailService implements IMailService {
  private transporter: Transporter | null;

  constructor(@inject('env') private env: EnvConfig) {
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
  }

  async sendEmailVerification(to: string, verifyUrl: string): Promise<void> {
    if (!this.transporter) {
      if (this.env.nodeEnv === 'production') {
        logger.error(
          '[mail] SMTP 설정(SMTP_HOST, SMTP_USER, SMTP_PASS)이 없어 메일을 보낼 수 없습니다.',
        );
        throw new CustomError(500, ERROR_MESSAGES.EMAIL_VERIFICATION.SEND_FAILED);
      }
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
      throw new CustomError(500, ERROR_MESSAGES.EMAIL_VERIFICATION.SEND_FAILED);
    }
  }
}

export default NodemailerMailService;
