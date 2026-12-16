import { injectable, inject } from 'inversify';

import TokenIssuanceMapper from '@application/token/mapper/TokenIssuanceMapper';

import type {
  ICredentialRequest,
  ITokenOAuthIssuanceUseCase,
  ITokenResponse,
} from '@application/token/interfaces/usecases/ITokenOAuthIssuanceUseCase';
import type { ITokenOAuthIssuanceService } from '@domain/token/interfaces/services/ITokenOAuthIssuanceService';

@injectable()
class TokenOAuthIssuanceUseCase implements ITokenOAuthIssuanceUseCase {
  constructor(
    @inject('ITokenOAuthIssuanceService')
    public tokenOAuthIssuanceService: ITokenOAuthIssuanceService,
  ) {}

  async execute(ids?: ICredentialRequest): Promise<ITokenResponse> {
    const tokens = await this.tokenOAuthIssuanceService.issueOAuthToken(ids?.id, ids?.client_id);

    return TokenIssuanceMapper.toOAuthTokens(tokens);
  }
}

export default TokenOAuthIssuanceUseCase;
