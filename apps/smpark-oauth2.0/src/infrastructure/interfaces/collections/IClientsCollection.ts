import { GrantTypeOptions } from '@domain/clients/value-objects/GrantType';

export interface IClientsCollection {
  client_id: string;
  // client_secret의 SHA-256 해시. 원문은 저장하지 않는다(발급할 때 한 번만 보여 준다)
  client_secret_hash?: string;
  // 예전 방식(원문 저장)의 필드. secret을 재발급하면 지워진다
  client_secret?: string;
  id: string;
  application_name: string;
  redirect_uri: string;
  address_uri: string;
  clientAllowedScopes?: { id: boolean; email: boolean; name: boolean };
  api_key?: string;
  grant_type?: GrantTypeOptions;
  manager_list?: string[];
}
