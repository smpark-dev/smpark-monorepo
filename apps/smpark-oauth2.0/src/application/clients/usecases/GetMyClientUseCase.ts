import { inject, injectable } from 'inversify';

import User from '@domain/user/entities/User';

import type { IClientsRepository } from '@domain/clients/repository/IClientsRepository';
import type { GrantTypeOptions } from '@domain/clients/value-objects/GrantType';
import type { IScope } from '@domain/shared/value-objects/BaseScope';

// 앱 등록 화면에 보여 줄 내 앱 정보
export type MyClientView = {
  client_id: string;
  client_secret: string;
  application_name: string;
  redirect_uri: string;
  address_uri: string;
  clientAllowedScopes?: IScope;
  grant_type?: GrantTypeOptions;
  api_key?: string;
  manager_list?: string[];
};

/**
 * 내 앱 불러오기 (앱 등록 화면). 아직 만든 앱이 없으면 null.
 */
@injectable()
class GetMyClientUseCase {
  constructor(@inject('IClientsRepository') private clientsRepository: IClientsRepository) {}

  async execute(id?: string): Promise<MyClientView | null> {
    const clients = await this.clientsRepository.findById(User.validateUserId(id));
    if (!clients) {
      return null;
    }

    return {
      client_id: clients.client_id.getValue(),
      client_secret: clients.client_secret.getValue(),
      application_name: clients.application_name.getValue(),
      redirect_uri: clients.redirect_uri.getValue(),
      address_uri: clients.address_uri.getValue(),
      clientAllowedScopes: clients.clientAllowedScopes?.getValue(),
      grant_type: clients.grant_type?.getValue(),
      api_key: clients.api_key,
      manager_list: clients.manager_list?.getValue(),
    };
  }
}

export default GetMyClientUseCase;
