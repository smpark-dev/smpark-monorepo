import { inject, injectable } from 'inversify';

import { TYPES } from '@constants/di';
import { ERROR_MESSAGES } from '@constants/errorMessages';
import Clients from '@domain/clients/entities/Clients';
import User from '@domain/user/entities/User';

import type { IClientsRepository } from '@domain/clients/repository/IClientsRepository';
import type { GrantTypeOptions } from '@domain/clients/value-objects/GrantType';
import type { IScope } from '@domain/shared/value-objects/BaseScope';

export type SaveClientInput = {
  id?: string; // 앱 주인. 컨트롤러가 항상 로그인한 사용자로 채운다(결함 #2)
  application_name?: string;
  redirect_uri?: string;
  address_uri?: string;
  clientAllowedScopes?: IScope;
  grant_type?: GrantTypeOptions;
  manager_list?: string[];
};

/**
 * 내 앱 정보 저장 (앱 이름, 홈페이지, 콜백 주소, 제공할 정보, 채팅 관리자)
 */
@injectable()
class SaveClientUseCase {
  constructor(@inject(TYPES.IClientsRepository) private clientsRepository: IClientsRepository) {}

  async execute(input: SaveClientInput): Promise<void> {
    const userId = User.validateUserId(input.id);
    Clients.validateRegistrationUris(input.redirect_uri, input.address_uri);
    const clients = Clients.create(input);

    const isSaved = await this.clientsRepository.save(clients, userId);
    if (!isSaved) {
      throw new Error(ERROR_MESSAGES.SERVER.ISSUE);
    }
  }
}

export default SaveClientUseCase;
