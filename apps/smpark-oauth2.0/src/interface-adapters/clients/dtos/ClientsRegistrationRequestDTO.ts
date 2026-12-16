import { ERROR_MESSAGES } from '@constants/errorMessages';
import { CustomError } from '@domain/shared/errors/CustomError';

type IScope = {
  id: boolean;
  email: boolean;
  name: boolean;
};
type GrantTypeOptions = 'authorization_code' | 'refresh_token';

export class ClientsRegistrationRequestDTO {
  id: string;
  application_name: string;
  redirect_uri: string;
  address_uri: string;
  clientAllowedScopes?: IScope;
  grant_type?: GrantTypeOptions;
  manager_list?: string[];

  constructor(clients: {
    // 로그인하지 않은 요청이면 비어 있을 수 있다(아래에서 400으로 막는다)
    id?: string;
    application_name: string;
    redirect_uri: string;
    address_uri: string;
    clientAllowedScopes?: IScope;
    grant_type?: GrantTypeOptions;
    manager_list?: string[];
  }) {
    if (!clients.id) {
      throw new CustomError(400, ERROR_MESSAGES.VALIDATION.MISSING.ID);
    }
    this.id = clients.id;
    this.application_name = clients.application_name;
    this.redirect_uri = clients.redirect_uri;
    this.address_uri = clients.address_uri;
    this.clientAllowedScopes = clients.clientAllowedScopes;
    this.grant_type = clients.grant_type;
    this.manager_list = clients.manager_list;

    if (!this.application_name) {
      throw new CustomError(400, ERROR_MESSAGES.VALIDATION.MISSING.APPLICATION_NAME);
    }
    if (!this.redirect_uri) {
      throw new CustomError(400, ERROR_MESSAGES.VALIDATION.MISSING.REDIRECT_URI);
    }
    if (!this.address_uri) {
      throw new CustomError(400, ERROR_MESSAGES.VALIDATION.MISSING.ADDRESS_URI);
    }
  }
}
