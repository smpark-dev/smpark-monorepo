import { HttpError } from '@adapters/shared/errors/HttpError';
import { ERROR_MESSAGES } from '@constants/errorMessages';
import { ResponseType } from '@domain/clients/entities/Clients';

// 인가 요청 검증 입력. 앱(client_id, redirect_uri)과 요청 형식만 본다(로그인 전에도 검증한다)
export class AuthorizationRequestDTO {
  client_id?: string;
  redirect_uri?: string;
  scope?: string;
  state?: string;
  response_type?: ResponseType;
  code_challenge?: string;
  code_challenge_method?: string;

  constructor(data: {
    client_id?: string;
    redirect_uri?: string;
    scope?: string;
    state?: string;
    response_type?: ResponseType;
    code_challenge?: string;
    code_challenge_method?: string;
  }) {
    this.client_id = data.client_id;
    this.redirect_uri = data.redirect_uri;
    this.scope = data.scope;
    this.state = data.state;
    this.response_type = data.response_type;
    // PKCE 값의 형식 검사는 도메인(CodeChallenge)이 한다
    this.code_challenge = data.code_challenge;
    this.code_challenge_method = data.code_challenge_method;

    if (!this.client_id) {
      throw new HttpError(400, ERROR_MESSAGES.VALIDATION.MISSING.CLIENT_ID);
    }
    if (!this.redirect_uri) {
      throw new HttpError(400, ERROR_MESSAGES.VALIDATION.MISSING.REDIRECT_URI);
    }

    if (this.response_type && this.response_type.toLowerCase() !== 'code') {
      throw new HttpError(401, ERROR_MESSAGES.VALIDATION.UNSUPPORTED.RESPONSE_TYPE);
    }

    if (!this.response_type) {
      throw new HttpError(400, ERROR_MESSAGES.VALIDATION.MISSING.RESPONSE_TYPE);
    }
  }
}

export class ScopeRequestDTO {
  id: string;
  client_id: string;
  scope?: string;

  constructor(scopeRequest: { id?: string; client_id?: string; scope?: string }) {
    if (!scopeRequest.id) {
      throw new HttpError(400, ERROR_MESSAGES.VALIDATION.MISSING.ID);
    }
    if (!scopeRequest.client_id) {
      throw new HttpError(400, ERROR_MESSAGES.VALIDATION.MISSING.CLIENT_ID);
    }

    // if (!scopeRequest.scope) {
    //   throw new HttpError(400, ERROR_MESSAGES.VALIDATION.MISSING.SCOPE);
    // }
    this.id = scopeRequest.id;
    this.client_id = scopeRequest.client_id;
    this.scope = scopeRequest.scope;
  }
}
