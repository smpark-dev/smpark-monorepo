import { HttpError } from '@adapters/shared/errors/HttpError';
import { ERROR_MESSAGES } from '@constants/errorMessages';

export class CodeGenerationRequestDTO {
  id: string;
  redirect_uri: string;
  client_id: string;
  code_challenge: string;

  constructor(data: {
    id?: string;
    redirect_uri?: string;
    client_id?: string;
    code_challenge?: string;
  }) {
    if (!data.id) {
      throw new HttpError(400, ERROR_MESSAGES.VALIDATION.MISSING.ID);
    }
    if (!data.redirect_uri) {
      throw new HttpError(400, ERROR_MESSAGES.VALIDATION.MISSING.REDIRECT_URI);
    }
    if (!data.client_id) {
      throw new HttpError(400, ERROR_MESSAGES.VALIDATION.MISSING.CLIENT_ID);
    }

    if (!data.code_challenge) {
      throw new HttpError(400, ERROR_MESSAGES.VALIDATION.MISSING.CODE_CHALLENGE);
    }

    this.id = data.id;
    this.redirect_uri = data.redirect_uri;
    this.client_id = data.client_id;
    this.code_challenge = data.code_challenge;
  }
}
