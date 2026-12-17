import { inject, injectable } from 'inversify';

import { ERROR_MESSAGES } from '@constants/errorMessages';
import Clients from '@domain/clients/entities/Clients';
import Code from '@domain/code/entities/Code';
import { CustomError } from '@domain/shared/errors/CustomError';
import User from '@domain/user/entities/User';

import type { ICodeRepository } from '@domain/code/interfaces/repository/ICodeRepository';
import type { IEnvService } from '@domain/shared/interfaces/services/IEnvService';
import type { IUUIDv4Service } from '@domain/shared/interfaces/services/IUUIDv4Service';

export type IssueAuthorizationCodeInput = { id: string; client_id: string; redirect_uri: string };
export type IssueAuthorizationCodeOutput = { code: string; redirect_uri: string };

/**
 * 인가 코드(code) 발급
 * 동의를 마쳤거나 이미 동의한 사용자에게 code를 만들어 저장하고, 앱으로 보낼 값을 돌려준다.
 * (code는 토큰 요청 때 한 번만 꺼내 쓸 수 있다: IssueTokenUseCase / CodeRepository.consume)
 */
@injectable()
class IssueAuthorizationCodeUseCase {
  constructor(
    @inject('ICodeRepository') private codeRepository: ICodeRepository,
    @inject('IUUIDv4Service') private uuidService: IUUIDv4Service,
    @inject('IEnvService') private envService: IEnvService,
  ) {}

  async execute(input: IssueAuthorizationCodeInput): Promise<IssueAuthorizationCodeOutput> {
    const userId = User.validateUserId(input.id);
    const clientId = Clients.validateClientsId(input.client_id);

    const authorizationCode = Code.createAuthorizeCode(this.uuidService).getValue();
    const expiresAt = Code.calculateExpiryTime(Number(this.envService.getOAuthCodeExpiresIn()));
    const code = Code.create(authorizationCode, clientId.getValue(), expiresAt, input.redirect_uri);

    const isSaved = await this.codeRepository.update(code, userId, clientId);
    if (!isSaved) {
      throw new CustomError(500, ERROR_MESSAGES.SERVER.ISSUE);
    }

    return { code: code.code.getValue(), redirect_uri: code.redirectUri.getValue() };
  }
}

export default IssueAuthorizationCodeUseCase;
