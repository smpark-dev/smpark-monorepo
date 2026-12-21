import crypto from 'crypto';

import { inject, injectable } from 'inversify';

import { TYPES } from '@constants/di';
import { ERROR_MESSAGES } from '@constants/errorMessages';
import ClientSecret from '@domain/clients/value-objects/ClientSecret';
import { DomainError } from '@domain/shared/errors/DomainError';
import User from '@domain/user/entities/User';

import type {
  ClientCredentialUpdates,
  IClientsRepository,
} from '@domain/clients/repository/IClientsRepository';
import type {
  ISecurityLogger,
  RequestMeta,
} from '@domain/shared/interfaces/services/ISecurityLogger';
import type { IUUIDv4Service } from '@domain/shared/interfaces/services/IUUIDv4Service';

export type GenerateClientCredentialsInput = {
  id: string; // 앱 주인(로그인한 사용자)
  client_id?: boolean; // true면 새로 만든다
  client_secret?: boolean;
  api_key?: boolean;
};
export type ClientCredentials = {
  client_id: string;
  client_secret: string; // 이번에 새로 만든 경우에만 값이 있다(서버는 원문을 저장하지 않는다)
  has_client_secret: boolean;
  api_key: string;
};

/**
 * 앱 자격 증명(client_id, client_secret, api_key) 생성
 * 요청에서 true로 표시한 것만 새로 만들어 저장한다.
 * client_secret은 해시로만 저장하므로, 원문은 지금 만든 응답에서 한 번만 돌려준다(이후에는 볼 수 없다).
 */
@injectable()
class GenerateClientCredentialsUseCase {
  constructor(
    @inject(TYPES.IClientsRepository) private clientsRepository: IClientsRepository,
    @inject(TYPES.IUUIDv4Service) private uuidService: IUUIDv4Service,
    @inject(TYPES.ISecurityLogger) private securityLogger: ISecurityLogger,
  ) {}

  async execute(
    input: GenerateClientCredentialsInput,
    meta: RequestMeta = {},
  ): Promise<ClientCredentials> {
    const userId = User.validateUserId(input.id);
    this.validateFlags(input);

    const updates: ClientCredentialUpdates = {};
    if (input.client_id) {
      updates.client_id = `${this.uuidService.generate().substring(0, 15)}-${userId.getValue()}`;
    }
    // 256비트 무작위 값(예전: uuid 앞 20자 ≈ 64비트). base64url이라 URL·헤더에 그대로 쓸 수 있다
    const newSecret = input.client_secret ? crypto.randomBytes(32).toString('base64url') : '';
    if (newSecret) {
      updates.client_secret = ClientSecret.validate(newSecret);
    }
    if (input.api_key) {
      updates.api_key = this.uuidService.generate();
    }

    const clients = await this.clientsRepository.update(userId, updates);
    if (!clients) {
      throw new Error(ERROR_MESSAGES.SERVER.ISSUE);
    }
    if (newSecret) {
      // 원문은 남기지 않는다. 누가 언제 바꿨는지만 남긴다
      this.securityLogger.log('client_secret_issued', {
        ownerId: userId.getValue(),
        clientId: clients.client_id.getValue(),
        ip: meta.ip,
      });
    }

    return {
      client_id: clients.client_id.getValue() || '',
      client_secret: newSecret,
      has_client_secret: clients.hasClientSecret,
      api_key: clients.api_key || '',
    };
  }

  private validateFlags(input: GenerateClientCredentialsInput): void {
    if (!input.client_id && !input.client_secret && !input.api_key) {
      throw new DomainError('INVALID', ERROR_MESSAGES.NOT_FOUND.CREDENTIAL);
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
