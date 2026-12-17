import { ERROR_MESSAGES } from '@constants/errorMessages';
import { DomainError } from '@domain/shared/errors/DomainError';

class ApplicationName {
  #applicationName: string;

  constructor(applicationName: string | null | undefined) {
    this.#applicationName = applicationName || '';
  }

  static validate(applicationName: string | undefined | null): ApplicationName {
    if (!applicationName || applicationName.trim() === '') {
      throw new DomainError('INVALID', ERROR_MESSAGES.VALIDATION.MISSING.APPLICATION_NAME);
    }

    return new ApplicationName(applicationName);
  }

  getValue(): string {
    return this.#applicationName;
  }
}

export default ApplicationName;
