import { inject, injectable } from 'inversify';

import { TYPES } from '@constants/di';
import { ERROR_MESSAGES } from '@constants/errorMessages';
import Clients from '@domain/clients/entities/Clients';
import { DomainError } from '@domain/shared/errors/DomainError';
import User from '@domain/user/entities/User';

import type { IClientsRepository } from '@domain/clients/repository/IClientsRepository';
import type { GrantTypeOptions } from '@domain/clients/value-objects/GrantType';
import type { IScope } from '@domain/shared/value-objects/BaseScope';
import type { IUserRepository } from '@domain/user/interfaces/repository/IUserRepository';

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
  constructor(
    @inject(TYPES.IClientsRepository) private clientsRepository: IClientsRepository,
    @inject(TYPES.IUserRepository) private userRepository: IUserRepository,
  ) {}

  async execute(input: SaveClientInput): Promise<void> {
    const userId = User.validateUserId(input.id);
    Clients.validateRegistrationUris(input.redirect_uri, input.address_uri);
    const managers = Clients.validateManagerList(input.manager_list);
    await this.checkManagersExist(managers);
    const clients = Clients.create({ ...input, manager_list: managers });

    const isSaved = await this.clientsRepository.save(clients, userId);
    if (!isSaved) {
      throw new Error(ERROR_MESSAGES.SERVER.ISSUE);
    }
  }

  // 없는 아이디를 받아 두면, 나중에 그 아이디로 가입한 남이 답하는 사람이 된다
  private async checkManagersExist(managers: string[]): Promise<void> {
    const users = await Promise.all(
      managers.map((id) => this.userRepository.findById(User.validateUserId(id))),
    );
    const missing = managers.filter((_, index) => !users[index]);
    if (missing.length > 0) {
      throw new DomainError(
        'INVALID',
        `${ERROR_MESSAGES.NOT_FOUND.CHAT_MANAGER} (${missing.join(', ')})`,
      );
    }
  }
}

export default SaveClientUseCase;
