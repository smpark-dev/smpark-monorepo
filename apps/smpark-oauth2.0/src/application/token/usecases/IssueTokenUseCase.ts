import { inject, injectable } from 'inversify';
import { JwtPayload } from 'jsonwebtoken';

import { ERROR_MESSAGES } from '@constants/errorMessages';
import { DEFAULT_SCOPE } from '@constants/scopes';
import Clients from '@domain/clients/entities/Clients';
import Code from '@domain/code/entities/Code';
import { DomainError } from '@domain/shared/errors/DomainError';
import BaseId from '@domain/shared/value-objects/BaseId';
import Token from '@domain/token/entities/Token';
import User from '@domain/user/entities/User';

import type { IClientsRepository } from '@domain/clients/repository/IClientsRepository';
import type { ICodeRepository } from '@domain/code/interfaces/repository/ICodeRepository';
import type { IGrantRepository } from '@domain/grant/interfaces/repository/IGrantRepository';
import type { IEnvService } from '@domain/shared/interfaces/services/IEnvService';
import type { IJsonWebTokenService } from '@domain/shared/interfaces/services/IJsonWebTokenService';
import type { IUUIDv4Service } from '@domain/shared/interfaces/services/IUUIDv4Service';
import type { ITokenRepository } from '@domain/token/interfaces/repository/ITokenRepository';
import type { ITokenPayload } from '@domain/token/value-objects/AuthToken';
import type { IUserRepository } from '@domain/user/interfaces/repository/IUserRepository';

export type IssueTokenInput = {
  client_id: string; // Basic 인증 헤더에서 꺼낸 값
  client_secret: string;
  grant_type?: 'authorization_code' | 'refresh_token';
  code?: string; // authorization_code일 때
  redirect_uri?: string; // authorization_code일 때
  refresh_token?: string; // refresh_token일 때
};
export type IssueTokenOutput = { accessToken: string; refreshToken: string; expiresAt: number };

/**
 * 토큰 발급 (POST /oauth/token)
 * 1. 앱 인증 (client_id + client_secret)
 * 2. 누구의 토큰인지 확인
 *    - authorization_code: code를 꺼내면서 지운다(한 번만, 결함 #8) → 만료·redirect_uri 확인
 *    - refresh_token: 저장된 토큰인지, 만료 안 됐는지, 이 앱에게 발급한 것인지(결함 #7)
 * 3. 사용자가 동의한 범위로 access/refresh 토큰을 만들어 저장하고 돌려준다
 */
@injectable()
class IssueTokenUseCase {
  constructor(
    @inject('IClientsRepository') private clientsRepository: IClientsRepository,
    @inject('ICodeRepository') private codeRepository: ICodeRepository,
    @inject('ITokenRepository') private tokenRepository: ITokenRepository,
    @inject('IUserRepository') private userRepository: IUserRepository,
    @inject('IJsonWebTokenService') private jsonWebTokenService: IJsonWebTokenService,
    @inject('IEnvService') private envService: IEnvService,
    @inject('IUUIDv4Service') private uuidService: IUUIDv4Service,
    @inject('IGrantRepository') private grantRepository: IGrantRepository,
  ) {}

  async execute(input: IssueTokenInput): Promise<IssueTokenOutput> {
    // 1. 앱 인증
    const clients = await this.clientsRepository.findByClients(Clients.validateCredential(input));
    if (!clients) {
      throw new DomainError('UNAUTHENTICATED', ERROR_MESSAGES.NOT_FOUND.CREDENTIAL);
    }
    const clientId = clients.client_id.getValue();

    // 2. 누구의 토큰인가
    const userId =
      input.grant_type === 'refresh_token'
        ? await this.userIdFromRefreshToken(input.refresh_token, clientId)
        : await this.userIdFromCode(input, clients);

    // 3. 토큰 발급
    return this.issueTokens(userId, clientId);
  }

  private async userIdFromCode(input: IssueTokenInput, clients: Clients): Promise<BaseId> {
    // 꺼내는 순간 DB에서 지워진다. 요청한 앱의 code일 때만 꺼낸다.
    const consumed = await this.codeRepository.consume(
      Code.validateCode(input.code),
      clients.client_id,
    );
    if (!consumed) {
      throw new DomainError('INVALID', ERROR_MESSAGES.NOT_FOUND.CODE);
    }
    if (Code.validateExpiresAt(consumed.code.expiresAt.getValue()).isExpired()) {
      throw new DomainError('UNAUTHENTICATED', ERROR_MESSAGES.VALIDATION.EXPIRED.CODE);
    }
    if (input.redirect_uri !== clients.redirect_uri.getValue()) {
      throw new DomainError('UNAUTHENTICATED', ERROR_MESSAGES.VALIDATION.MISMATCH.REDIRECT_URI);
    }
    return consumed.userId;
  }

  private async userIdFromRefreshToken(
    refreshToken: string | undefined,
    clientId: string,
  ): Promise<BaseId> {
    const token = Token.validateToken(refreshToken).getValue();
    const userId = await this.tokenRepository.findByRefreshToken(token);
    if (!userId) {
      throw new DomainError('INVALID', ERROR_MESSAGES.NOT_FOUND.TOKEN);
    }

    const decoded = this.jsonWebTokenService.verifyTokenIgnoreExpiration<
      ITokenPayload & JwtPayload
    >(token, this.envService.getOAuthRefreshSecret());
    if (!decoded.exp || decoded.exp <= Math.floor(Date.now() / 1000)) {
      throw new DomainError('UNAUTHENTICATED', ERROR_MESSAGES.VALIDATION.EXPIRED.TOKEN);
    }
    // refresh 토큰은 발급받은 앱(aud = client_id)만 쓸 수 있다 (RFC 6749 6절)
    if (decoded.aud !== clientId) {
      throw new DomainError('INVALID', ERROR_MESSAGES.VALIDATION.MISMATCH.CLIENT_ID);
    }
    return userId;
  }

  private async issueTokens(userId: BaseId, clientId: string): Promise<IssueTokenOutput> {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new DomainError('UNAUTHENTICATED', ERROR_MESSAGES.NOT_FOUND.USER);
    }

    // 토큰 범위 = 사용자가 "이 앱"에 동의한 범위
    const granted = await this.grantRepository.findByUserAndClient(
      user.id,
      Clients.validateClientsId(clientId),
    );
    const agreedScope = granted ?? User.createScope(DEFAULT_SCOPE);
    const tokens = Token.generateToken(
      {
        iss: this.envService.getIssuer(),
        sub: user.id.getValue(),
        aud: clientId, // 이 앱에게 발급한 토큰
        scope: agreedScope.getValue(),
        name: user.name.getValue(),
      },
      Token.createOptions(this.envService),
      this.envService,
      this.jsonWebTokenService,
    );

    const isSaved = await this.tokenRepository.upsert(
      user.id,
      Token.create({
        tokenId: this.uuidService.generate(),
        accessToken: tokens.accessToken.getValue(),
        refreshToken: tokens.refreshToken.getValue(),
        tokenGrantedScopes: agreedScope.getValue(),
      }),
    );
    if (!isSaved) {
      throw new Error(ERROR_MESSAGES.SERVER.ISSUE);
    }

    return {
      accessToken: tokens.accessToken.getValue(),
      refreshToken: tokens.refreshToken.getValue(),
      expiresAt: tokens.expiresAt,
    };
  }
}

export default IssueTokenUseCase;
