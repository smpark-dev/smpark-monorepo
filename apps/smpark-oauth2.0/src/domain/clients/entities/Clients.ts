import AllowedScope from '@domain/clients/value-objects/AllowedScope';
import ApplicationName from '@domain/clients/value-objects/ApplicationName';
import ClientSecret from '@domain/clients/value-objects/ClientSecret';
import GrantType, { GrantTypeOptions } from '@domain/clients/value-objects/GrantType';
import ManagerList from '@domain/clients/value-objects/ManagerList';
import BaseClientId from '@domain/shared/value-objects/BaseClientId';
import BaseScope, { IScope } from '@domain/shared/value-objects/BaseScope';
import BaseURI from '@domain/shared/value-objects/BaseURI';

export type ResponseType = 'code' | 'token';

// 인가 요청을 검증한 결과 (Clients.validateAuthorize가 돌려준다)
export interface IVerifiedAuthorize {
  client_id: BaseClientId;
  redirect_uri: BaseURI;
  scope: string;
  state: string;
  response_type: ResponseType;
}

class Clients {
  #client_id: BaseClientId;
  // secret 원문은 서버도 갖고 있지 않다(해시만 저장). 엔티티는 발급 여부만 안다.
  #hasClientSecret: boolean;
  #application_name: ApplicationName;
  #redirect_uri: BaseURI;
  #address_uri: BaseURI;
  #clientAllowedScopes?: AllowedScope;
  #grant_type?: GrantType;
  #api_key?: string;
  #manager_list?: ManagerList;
  #updated_at?: Date;

  constructor(
    client_id: BaseClientId,
    hasClientSecret: boolean,
    application_name: ApplicationName,
    redirect_uri: BaseURI,
    address_uri: BaseURI,
    clientAllowedScopes?: AllowedScope,
    grant_type?: GrantType,
    api_key?: string,
    manager_list?: ManagerList,
    updated_at?: Date,
  ) {
    this.#client_id = client_id;
    this.#hasClientSecret = hasClientSecret;
    this.#application_name = application_name;
    this.#redirect_uri = redirect_uri;
    this.#address_uri = address_uri;
    this.#clientAllowedScopes = clientAllowedScopes;
    this.#grant_type = grant_type;
    this.#api_key = api_key;
    this.#manager_list = manager_list;
    this.#updated_at = updated_at;
  }

  get client_id(): BaseClientId {
    return this.#client_id;
  }

  get hasClientSecret(): boolean {
    return this.#hasClientSecret;
  }

  get application_name(): ApplicationName {
    return this.#application_name;
  }

  get redirect_uri(): BaseURI {
    return this.#redirect_uri;
  }

  get address_uri(): BaseURI {
    return this.#address_uri;
  }

  get clientAllowedScopes(): BaseScope | undefined {
    return this.#clientAllowedScopes;
  }

  get grant_type(): GrantType | undefined {
    return this.#grant_type;
  }

  get api_key(): string | undefined {
    return this.#api_key;
  }

  get manager_list(): ManagerList | undefined {
    return this.#manager_list;
  }

  // 앱 정보를 마지막으로 저장한 때
  get updated_at(): Date | undefined {
    return this.#updated_at;
  }

  static create(client: {
    client_id?: string;
    has_client_secret?: boolean;
    application_name?: string;
    redirect_uri?: string;
    address_uri?: string;
    clientAllowedScopes?: IScope;
    grant_type?: GrantTypeOptions;
    api_key?: string;
    manager_list?: string[];
    updated_at?: Date;
  }): Clients {
    return new Clients(
      new BaseClientId(client.client_id),
      client.has_client_secret ?? false,
      new ApplicationName(client.application_name),
      new BaseURI(client.redirect_uri),
      new BaseURI(client.address_uri),
      client?.clientAllowedScopes ? new AllowedScope(client.clientAllowedScopes) : undefined,
      client?.grant_type ? new GrantType(client.grant_type) : undefined,
      client?.api_key || undefined,
      client?.manager_list ? new ManagerList(client.manager_list) : undefined,
      client.updated_at,
    );
  }

  // 앱을 등록·수정할 때 주소 규칙을 검사한다(예전에는 등록 때 검사 없이 저장됐다)
  static validateRegistrationUris(redirectUri?: string, addressUri?: string): void {
    BaseURI.validate(redirectUri, 'REDIRECT_URI');
    BaseURI.validate(addressUri, 'ADDRESS_URI');
  }

  static validateManagerList(managerList: string[] = []): string[] {
    return ManagerList.validate(managerList).getValue();
  }

  static validateClientsId(clientId?: string): BaseClientId {
    return BaseClientId.validate(clientId);
  }

  static validateCredential(data: { client_id?: string; client_secret?: string }): {
    clientId: BaseClientId;
    clientSecret: ClientSecret;
  } {
    return {
      clientId: BaseClientId.validate(data.client_id),
      clientSecret: ClientSecret.validate(data.client_secret),
    };
  }

  static createAllowedScope(scope: IScope): AllowedScope {
    return new AllowedScope(scope);
  }

  static createScope(scope: IScope): BaseScope {
    return new BaseScope(scope);
  }

  static validateAuthorize(
    client_id?: string,
    redirect_uri?: string,
    scope?: string,
    state?: string,
    response_type?: ResponseType,
  ): IVerifiedAuthorize {
    return {
      client_id: BaseClientId.validate(client_id),
      redirect_uri: BaseURI.validate(redirect_uri, 'REDIRECT_URI'),
      scope: scope || '',
      state: state || '',
      response_type: response_type || 'code',
    };
  }
}

export default Clients;
