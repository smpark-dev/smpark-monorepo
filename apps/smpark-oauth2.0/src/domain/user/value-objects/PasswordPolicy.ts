import { COMMON_PASSWORDS } from '@constants/commonPasswords';
import { ERROR_MESSAGES } from '@constants/errorMessages';
import { DomainError } from '@domain/shared/errors/DomainError';

export const PASSWORD_MIN_LENGTH = 8;
export const PASSWORD_MAX_LENGTH = 64;

/**
 * 새 비밀번호 규칙 (NIST SP 800-63B 방향: 문자 종류 강제보다 길이와 흔한 비밀번호 차단)
 * - 8~64자. 긴 문장형 비밀번호도 쓸 수 있게 상한을 넉넉히 둔다
 * - 아이디를 포함하면 안 된다(대소문자 무시)
 * - 흔한 비밀번호, 한 글자만 반복한 비밀번호는 안 된다
 *
 * 해시하기 전의 원문에만 쓴다(저장된 해시는 Password 값 객체가 다룬다).
 */
class PasswordPolicy {
  static check(plain: string | undefined, userId: string | undefined): void {
    if (!plain) {
      throw new DomainError('INVALID', ERROR_MESSAGES.VALIDATION.MISSING.PASSWORD);
    }

    // 글자 수는 코드 포인트 기준(이모지 등 한 글자가 2칸인 문자도 1자로 센다)
    const { length } = [...plain];
    if (length < PASSWORD_MIN_LENGTH || length > PASSWORD_MAX_LENGTH) {
      throw new DomainError('INVALID', ERROR_MESSAGES.VALIDATION.FORMAT.PASSWORD_LENGTH);
    }

    const lower = plain.toLowerCase();
    if (userId && lower.includes(userId.toLowerCase())) {
      throw new DomainError('INVALID', ERROR_MESSAGES.VALIDATION.FORMAT.PASSWORD_CONTAINS_ID);
    }

    const isOneCharRepeated = new Set(lower).size === 1;
    if (COMMON_PASSWORDS.has(lower) || isOneCharRepeated) {
      throw new DomainError('INVALID', ERROR_MESSAGES.VALIDATION.FORMAT.PASSWORD_COMMON);
    }
  }
}

export default PasswordPolicy;
