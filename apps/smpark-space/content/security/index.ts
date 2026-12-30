import { owaspAccessInjection } from './01-owasp-access-injection/chapter';
import { passwordAuth } from './02-password-auth/chapter';
import { cryptoBasics } from './03-crypto-basics/chapter';
import { xssCsrf } from './04-xss-csrf/chapter';
import { secretsKeys } from './05-secrets-keys/chapter';
import { securityHeaders } from './06-security-headers/chapter';
import { privacyLogging } from './07-privacy-logging/chapter';
import { untrustedInput } from './08-untrusted-input/chapter';
import { mfaPasskey } from './09-mfa-passkey/chapter';

import type { Topic } from '@/entities/study';

// 새 챕터를 만들면 import와 아래 목록에 한 줄씩 추가한다(순서는 chapter.order로 정렬).
const CHAPTERS = [
  owaspAccessInjection,
  passwordAuth,
  cryptoBasics,
  xssCsrf,
  secretsKeys,
  securityHeaders,
  privacyLogging,
  untrustedInput,
  mfaPasskey,
];

export const security: Topic = {
  slug: 'security',
  title: '보안',
  description:
    '서비스와 사용자 데이터를 지키는 방법. 웹 취약점과 OWASP Top 10, 비밀번호 저장, 암호화, XSS와 CSRF, 비밀값 관리, 보안 헤더, 개인정보와 로깅, 다중 인증과 패스키까지.',
  chapters: CHAPTERS.sort((a, b) => a.order - b.order),
};
