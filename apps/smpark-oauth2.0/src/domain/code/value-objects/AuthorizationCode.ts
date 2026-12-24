import { ERROR_MESSAGES } from '@constants/errorMessages';
import { DomainError } from '@domain/shared/errors/DomainError';

class AuthorizationCode {
  #code: string;

  constructor(code: string | null | undefined) {
    this.#code = code?.trim() || '';
  }

  static validate(code: string | null | undefined): AuthorizationCode {
    if (!code || code.trim() === '') {
      throw new DomainError('INVALID', ERROR_MESSAGES.VALIDATION.MISSING.CODE);
    }

    return new AuthorizationCode(code);
  }

  getValue(): string {
    return this.#code;
  }
}

export default AuthorizationCode;
