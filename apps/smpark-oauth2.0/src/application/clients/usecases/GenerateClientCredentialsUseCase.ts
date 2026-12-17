import { inject, injectable } from 'inversify';

import { ERROR_MESSAGES } from '@constants/errorMessages';
import { DomainError } from '@domain/shared/errors/DomainError';
import User from '@domain/user/entities/User';

import type { IClientsRepository } from '@domain/clients/repository/IClientsRepository';
import type { IUUIDv4Service } from '@domain/shared/interfaces/services/IUUIDv4Service';

export type GenerateClientCredentialsInput = {
  id: string; // 앱 주인(로그인한 사용자)
  client_id?: boolean; // true면 새로 만든다
  client_secret?: boolean;
  api_key?: boolean;
};
export type ClientCredentials = { client_id: string; client_secret: string; api_key: string };

/**
 * 앱 자격 증명(client_id, client_secret, api_key) 생성
 * 요청에서 true로 표시한 것만 새로 만들어 저장하고, 현재 세 값을 모두 돌려준다.
 */
@injectable()
class GenerateClientCredentialsUseCase {
  constructor(
    @inject('IClientsRepository') private clientsRepository: IClientsRepository,
    @inject('IUUIDv4Service') private uuidService: IUUIDv4Service,
  ) {}

  async execute(input: GenerateClientCredentialsInput): Promise<ClientCredentials> {
    const userId = User.validateUserId(input.id);
    this.validateFlags(input);

    const updates: { client_id?: string; client_secret?: string; api_key?: string } = {};
    if (input.client_id) {
      updates.client_id = `${this.uuidService.generate().substring(0, 15)}-${userId.getValue()}`;
    }
    if (input.client_secret) {
      updates.client_secret = this.uuidService.generate().substring(0, 20);
    }
    if (input.api_key) {
      updates.api_key = this.uuidService.generate();
    }

    const clients = await this.clientsRepository.update(userId, updates);
    if (!clients) {
      throw new Error(ERROR_MESSAGES.SERVER.ISSUE);
    }

    return {
      client_id: clients.client_id.getValue() || '',
      client_secret: clients.client_secret.getValue() || '',
      api_key: clients.api_key || '',
    };
  }

  private validateFlags(input: GenerateClientCredentialsInput): void {
    if (!input.client_id && !input.client_secret && !input.api_key) {
      throw new DomainError('UNAUTHENTICATED', ERROR_MESSAGES.NOT_FOUND.CREDENTIAL);
    }
    if (typeof input.client_id !== 'boolean') {
      throw new DomainError('INVALID', ERROR_MESSAGES.VALIDATION.FORMAT.CLIENT_ID);
    }
    if (typeof input.client_secret !== 'boolean') {
      throw new DomainError('INVALID', ERROR_MESSAGES.VALIDATION.FORMAT.CLIENT_SECRET);
    }
    if (typeof input.api_key !== 'boolean') {
      throw new DomainError('INVALID', ERROR_MESSAGES.VALIDATION.FORMAT.API_KEY);
    }
  }
}

export default GenerateClientCredentialsUseCase;
