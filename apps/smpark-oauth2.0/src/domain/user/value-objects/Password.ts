import { ERROR_MESSAGES } from '@constants/errorMessages';
import { DomainError } from '@domain/shared/errors/DomainError';

class Password {
  #hashedPassword: string;

  constructor(hashedPassword: string | undefined | null) {
    this.#hashedPassword = hashedPassword?.trim() || '';
  }

  static validate(hashedPassword: string | undefined | null): Password {
    if (!hashedPassword && hashedPassword?.trim() === '') {
      throw new DomainError('INVALID', ERROR_MESSAGES.VALIDATION.MISSING.PASSWORD);
    }

    return new Password(hashedPassword);
  }

  getValue(): string {
    return this.#hashedPassword;
  }
}
export default Password;
