import { ERROR_MESSAGES } from '@constants/errorMessages';
import { DomainError } from '@domain/shared/errors/DomainError';

class TokenId {
  #tokenId: string;

  constructor(tokenId: string | null | undefined) {
    this.#tokenId = tokenId?.trim() || '';
  }

  static validate(tokenId: string | null | undefined): TokenId {
    if (!tokenId || tokenId.trim() === '') {
      throw new DomainError('INVALID', ERROR_MESSAGES.VALIDATION.MISSING.TOKEN_ID);
    }

    return new TokenId(tokenId);
  }

  getValue(): string {
    return this.#tokenId;
  }
}

export default TokenId;
