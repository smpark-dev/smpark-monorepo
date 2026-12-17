import { ERROR_MESSAGES } from '@constants/errorMessages';
import { DomainError } from '@domain/shared/errors/DomainError';

class BaseId {
  #id: string;

  constructor(id: string | undefined | null) {
    this.#id = id?.trim().toLowerCase() || '';
  }

  static validate(id: string | undefined | null): BaseId {
    if (!id || id.trim() === '') {
      throw new DomainError('INVALID', ERROR_MESSAGES.VALIDATION.MISSING.ID);
    }

    const idPattern = /^[a-zA-Z][a-zA-Z0-9_]{3,15}$/;
    if (!idPattern.test(id)) {
      throw new DomainError('INVALID', ERROR_MESSAGES.VALIDATION.FORMAT.USERNAME);
    }

    return new BaseId(id);
  }

  getValue(): string {
    return this.#id;
  }
}

export default BaseId;
