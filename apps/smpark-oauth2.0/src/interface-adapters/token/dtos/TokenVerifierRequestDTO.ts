import { HttpError } from '@adapters/shared/errors/HttpError';
import { ERROR_MESSAGES } from '@constants/errorMessages';

import type { GrantTypeOptions } from '@domain/clients/value-objects/GrantType';

export class TokenVerifierRequestDTO {
  client_id: string;
  client_secret: string;
  redirect_uri?: string;
  code?: string;
  grant_type?: GrantTypeOptions;
  refresh_token?: string;
  code_verifier?: string;

  constructor(data: {
    client_id?: string;
    client_secret?: string;
    code?: string;
    redirect_uri?: string;
    grant_type?: GrantTypeOptions;
    refresh_token?: string;
    code_verifier?: string;
  }) {
    // Basic 헤더에 client_id·secret이 없으면 앱 인증 실패다(RFC 6749 5.2 invalid_client, 401)
    if (!data.client_id) {
      throw new HttpError(401, ERROR_MESSAGES.VALIDATION.MISSING.CLIENT_ID, 'invalid_client');
    }
    if (!data.client_secret) {
      throw new HttpError(401, ERROR_MESSAGES.VALIDATION.MISSING.CLIENT_SECRET, 'invalid_client');
    }

    this.client_id = data.client_id;
    this.client_secret = data.client_secret;
    this.code = data.code;
    this.redirect_uri = data.redirect_uri;
    this.grant_type = data.grant_type;
    this.refresh_token = data.refresh_token || '';
    this.code_verifier = data.code_verifier;
  }
}
