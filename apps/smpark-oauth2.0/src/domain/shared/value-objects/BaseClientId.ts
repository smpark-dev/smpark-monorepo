import { ERROR_MESSAGES } from '@constants/errorMessages';
import { DomainError } from '@domain/shared/errors/DomainError';

class BaseClientId {
  #clientId: string;

  constructor(clientId: string | undefined | null) {
    this.#clientId = clientId?.trim() || '';
  }

  static validate(clientId: string | undefined | null): BaseClientId {
    if (!clientId || clientId.trim() === '') {
      throw new DomainError('INVALID', ERROR_MESSAGES.VALIDATION.MISSING.CLIENT_ID);
    }

    return new BaseClientId(clientId);
  }

  getValue(): string {
    return this.#clientId;
  }
}

export default BaseClientId;
