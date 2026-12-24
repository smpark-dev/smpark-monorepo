import crypto from 'crypto';

import { ERROR_MESSAGES } from '@constants/errorMessages';
import { DomainError } from '@domain/shared/errors/DomainError';

// S256 challenge = BASE64URL(SHA256(verifier)) → 항상 43자 (RFC 7636 4.2)
const CHALLENGE_PATTERN = /^[A-Za-z0-9_-]{43}$/;
// verifier: 43~128자, 허용 문자 A-Z a-z 0-9 - . _ ~ (RFC 7636 4.1)
const VERIFIER_PATTERN = /^[A-Za-z0-9\-._~]{43,128}$/;

/**
 * PKCE(RFC 7636)의 code_challenge
 *
 * 앱이 로그인을 시작할 때 비밀 값(code_verifier)을 만들고, 그 해시(code_challenge)만 서버에 보낸다.
 * code를 토큰으로 바꿀 때 원래 verifier를 내야 하므로, code만 가로챈 사람은 토큰을 받을 수 없다.
 * 방식은 S256만 허용한다(plain은 verifier를 그대로 보내는 방식이라 보호 효과가 없다).
 */
class CodeChallenge {
  #challenge: string;

  private constructor(challenge: string) {
    this.#challenge = challenge;
  }

  static validate(challenge?: string, method?: string): CodeChallenge {
    if (!challenge) {
      throw new DomainError('INVALID', ERROR_MESSAGES.VALIDATION.MISSING.CODE_CHALLENGE);
    }
    if (method !== 'S256') {
      throw new DomainError('INVALID', ERROR_MESSAGES.VALIDATION.UNSUPPORTED.CODE_CHALLENGE_METHOD);
    }
    if (!CHALLENGE_PATTERN.test(challenge)) {
      throw new DomainError('INVALID', ERROR_MESSAGES.VALIDATION.FORMAT.CODE_CHALLENGE);
    }
    return new CodeChallenge(challenge);
  }

  // DB에서 꺼낸 값(이미 검증해서 저장한 값)
  static restore(challenge: string): CodeChallenge {
    return new CodeChallenge(challenge);
  }

  // 토큰 요청의 code_verifier가 이 challenge를 만든 값인지 확인한다
  matches(verifier?: string): boolean {
    if (!verifier || !VERIFIER_PATTERN.test(verifier)) {
      return false;
    }
    const computed = crypto.createHash('sha256').update(verifier).digest('base64url');
    return computed === this.#challenge;
  }

  getValue(): string {
    return this.#challenge;
  }
}

export default CodeChallenge;
