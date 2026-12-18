import { HttpError } from '@adapters/shared/errors/HttpError';
import { ERROR_MESSAGES } from '@constants/errorMessages';

import type { IScope } from '@domain/shared/value-objects/BaseScope';

export class UserAgreeScopeUpdaterRequestDTO {
  agreedScope: IScope;
  isUpdated: boolean;
  id: string;
  clientId: string;

  constructor(data: { agreedScope?: IScope; isUpdated?: boolean; id?: string; clientId?: string }) {
    if (!data.id) {
      throw new HttpError(400, ERROR_MESSAGES.VALIDATION.MISSING.ID);
    }
    if (!data.clientId) {
      throw new HttpError(400, ERROR_MESSAGES.VALIDATION.MISSING.CLIENT_ID);
    }
    if (typeof data.isUpdated !== 'boolean') {
      throw new HttpError(400, ERROR_MESSAGES.VALIDATION.MISSING.CONSENT_UPDATE);
    }
    if (!data.agreedScope) {
      throw new HttpError(400, ERROR_MESSAGES.VALIDATION.MISSING.SCOPE);
    }

    this.agreedScope = data.agreedScope;
    this.isUpdated = data.isUpdated;
    this.id = data.id;
    this.clientId = data.clientId;
  }
}
