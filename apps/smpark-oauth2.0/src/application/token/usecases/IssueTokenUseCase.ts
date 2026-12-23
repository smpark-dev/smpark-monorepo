import { inject, injectable } from 'inversify';

import { TYPES } from '@constants/di';
import { ERROR_MESSAGES } from '@constants/errorMessages';
import { DEFAULT_SCOPE } from '@constants/scopes';
import { ACCESS_TOKEN_AUDIENCE } from '@constants/token';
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
import type {
  IJsonWebTokenService,
  JwtClaims,
} from '@domain/shared/interfaces/services/IJsonWebTokenService';
import type {
  ISecurityLogger,
  RequestMeta,
} from '@domain/shared/interfaces/services/ISecurityLogger';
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
  code_verifier?: string; // authorization_code일 때(PKCE)
  refresh_token?: string; // refresh_token일 때
};
export type IssueTokenOutput = { accessToken: string; refreshToken: string; expiresAt: number };

/**
 * 토큰 발급 (POST /oauth/token)
 * 1. 앱 인증 (client_id + client_secret)
 * 2. 누구의 토큰인지 확인
 *    - authorization_code: code를 꺼내면서 지운다(한 번만, 결함 #8) → 만료·redirect_uri·PKCE 확인
 *      → 새 로그인 묶음(familyId)을 시작한다
 *    - refresh_token: 이 앱의 저장된 토큰인지, 만료 안 됐는지, 이 앱에게 발급한 것인지(결함 #7)
 *      → 회전: 쓴 토큰은 "사용함"으로 표시하고 같은 묶음으로 새 토큰을 준다.
 *        유예 시간이 지나 다시 쓰면 탈취로 보고 묶음 전체를 폐기한다(재사용 감지)
 * 3. 사용자가 이 앱에 동의한 범위로 access/refresh 토큰을 만들고, refresh 토큰은 해시로 저장한다
 */
@injectable()
class IssueTokenUseCase {
  constructor(
    @inject(TYPES.IClientsRepository) private clientsRepository: IClientsRepository,
    @inject(TYPES.ICodeRepository) private codeRepository: ICodeRepository,
    @inject(TYPES.ITokenRepository) private tokenRepository: ITokenRepository,
    @inject(TYPES.IUserRepository) private userRepository: IUserRepository,
    @inject(TYPES.IJsonWebTokenService) private jsonWebTokenService: IJsonWebTokenService,
    @inject(TYPES.IEnvService) private envService: IEnvService,
    @inject(TYPES.IUUIDv4Service) private uuidService: IUUIDv4Service,
    @inject(TYPES.IGrantRepository) private grantRepository: IGrantRepository,
    @inject(TYPES.ISecurityLogger) private securityLogger: ISecurityLogger,
  ) {}

  async execute(input: IssueTokenInput, meta: RequestMeta = {}): Promise<IssueTokenOutput> {
    // 1. 앱 인증
    const clients = await this.clientsRepository.findByClients(Clients.validateCredential(input));
    if (!clients) {
      this.securityLogger.log('client_auth_failed', {
        endpoint: 'token',
        clientId: input.client_id,
        ip: meta.ip,
      });
      throw new DomainError(
        'UNAUTHENTICATED',
        ERROR_MESSAGES.NOT_FOUND.CREDENTIAL,
        'invalid_client',
      );
    }

    // 지원하는 방식만 받는다. 예전에는 확인하지 않아 다른 값이 code 교환 경로로 흘러갔다
    if (input.grant_type !== 'authorization_code' && input.grant_type !== 'refresh_token') {
      throw new DomainError(
        'INVALID',
        ERROR_MESSAGES.VALIDATION.UNSUPPORTED.GRANT_TYPE,
        input.grant_type ? 'unsupported_grant_type' : 'invalid_request',
      );
    }

    // 2. 누구의 토큰인가(+ 어느 로그인 묶음인가)
    const { userId, familyId } =
      input.grant_type === 'refresh_token'
        ? await this.useRefreshToken(input.refresh_token, clients, meta)
        : {
            userId: await this.userIdFromCode(input, clients),
            familyId: this.uuidService.generate(),
          };

    // 3. 토큰 발급
    return this.issueTokens(userId, clients, familyId);
  }

  private async userIdFromCode(input: IssueTokenInput, clients: Clients): Promise<BaseId> {
    // 꺼내는 순간 DB에서 지워진다. 요청한 앱의 code일 때만 꺼낸다.
    const consumed = await this.codeRepository.consume(
      Code.validateCode(input.code),
      clients.client_id,
    );
    if (!consumed) {
      throw new DomainError('INVALID', ERROR_MESSAGES.NOT_FOUND.CODE, 'invalid_grant');
    }
    if (Code.validateExpiresAt(consumed.code.expiresAt.getValue()).isExpired()) {
      throw new DomainError('INVALID', ERROR_MESSAGES.VALIDATION.EXPIRED.CODE, 'invalid_grant');
    }
    if (input.redirect_uri !== clients.redirect_uri.getValue()) {
      throw new DomainError(
        'INVALID',
        ERROR_MESSAGES.VALIDATION.MISMATCH.REDIRECT_URI,
        'invalid_grant',
      );
    }
    // PKCE: code를 요청한 앱만 아는 code_verifier가 있어야 토큰을 준다(RFC 7636 4.6)
    if (!input.code_verifier) {
      throw new DomainError(
        'INVALID',
        ERROR_MESSAGES.VALIDATION.MISSING.CODE_VERIFIER,
        'invalid_grant',
      );
    }
    if (!consumed.code.codeChallenge.matches(input.code_verifier)) {
      throw new DomainError(
        'INVALID',
        ERROR_MESSAGES.VALIDATION.MISMATCH.CODE_VERIFIER,
        'invalid_grant',
      );
    }
    return consumed.userId;
  }

  private async useRefreshToken(
    refreshToken: string | undefined,
    clients: Clients,
    meta: RequestMeta,
  ): Promise<{ userId: BaseId; familyId: string }> {
    const token = Token.validateToken(refreshToken);
    const now = new Date();

    // 이 앱의 토큰을 찾으면서 "사용함"으로 표시한다(원자적). 다른 앱의 토큰이면 찾지 못한다.
    const used = await this.tokenRepository.markUsed(token, clients.client_id, now);
    if (!used) {
      throw new DomainError('INVALID', ERROR_MESSAGES.NOT_FOUND.TOKEN, 'invalid_grant');
    }

    const decoded = this.jsonWebTokenService.verifyTokenIgnoreExpiration<ITokenPayload & JwtClaims>(
      token.getValue(),
      this.envService.getOAuthRefreshSecret(),
    );
    if (!decoded.exp || decoded.exp <= Math.floor(now.getTime() / 1000)) {
      throw new DomainError('INVALID', ERROR_MESSAGES.VALIDATION.EXPIRED.TOKEN, 'invalid_grant');
    }
    // refresh 토큰은 발급받은 앱(aud = client_id)만 쓸 수 있다 (RFC 6749 6절)
    if (decoded.aud !== clients.client_id.getValue()) {
      throw new DomainError(
        'INVALID',
        ERROR_MESSAGES.VALIDATION.MISMATCH.CLIENT_ID,
        'invalid_grant',
      );
    }

    // 회전: 이미 쓴 토큰이 유예 시간이 지나 다시 오면 탈취로 보고 묶음 전체를 끊는다(RFC 9700 4.14.2)
    if (Token.checkRefreshUse(used.usedAt, now) === 'REUSED') {
      await this.tokenRepository.revokeFamily(used.familyId);
      this.securityLogger.log('refresh_reuse_detected', {
        userId: used.userId.getValue(),
        clientId: clients.client_id.getValue(),
        familyId: used.familyId,
        ip: meta.ip,
      });
      throw new DomainError('INVALID', ERROR_MESSAGES.VALIDATION.REUSED.TOKEN, 'invalid_grant');
    }
    return { userId: used.userId, familyId: used.familyId };
  }

  private async issueTokens(
    userId: BaseId,
    clients: Clients,
    familyId: string,
  ): Promise<IssueTokenOutput> {
    const clientId = clients.client_id.getValue();
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new DomainError('INVALID', ERROR_MESSAGES.NOT_FOUND.USER, 'invalid_grant');
    }

    // 토큰 범위 = 사용자가 "이 앱"에 동의한 범위 가운데, 앱 등록에서 지금 허용한 것.
    // 앱 주인이 제공할 정보를 줄이면 예전에 동의한 사용자의 정보도 더는 나가지 않는다
    const granted = await this.grantRepository.findByUserAndClient(user.id, clients.client_id);
    const agreedScope = (granted ?? User.createScope(DEFAULT_SCOPE)).intersect(
      clients.clientAllowedScopes?.getValue() ?? DEFAULT_SCOPE,
    );
    // access 토큰: aud = 리소스 서버 이름, client_id = 이 앱 (RFC 9068)
    // refresh 토큰: aud = 이 앱(client_id). refresh할 때 같은 앱인지 확인하는 데 쓴다
    const options = Token.createOptions(this.envService);
    options.accessToken.claims = { aud: ACCESS_TOKEN_AUDIENCE, client_id: clientId };
    const tokens = Token.generateToken(
      {
        iss: this.envService.getIssuer(),
        sub: user.id.getValue(),
        aud: clientId,
        scope: agreedScope.getValue(),
        name: user.name.getValue(),
      },
      options,
      this.envService,
      this.jsonWebTokenService,
      this.uuidService.generate(), // refresh 토큰 고유 id(jti)
    );

    // refresh 토큰은 해시로만 저장한다(access 토큰은 저장하지 않는다: 서명으로 검증)
    const refreshExpiresIn = Number(this.envService.getOAuthRefreshTokenExpiresIn());
    await this.tokenRepository.save({
      refreshToken: tokens.refreshToken,
      userId: user.id,
      clientId: Clients.validateClientsId(clientId),
      familyId,
      expiresAt: new Date(Date.now() + refreshExpiresIn * 1000),
    });

    return {
      accessToken: tokens.accessToken.getValue(),
      refreshToken: tokens.refreshToken.getValue(),
      expiresAt: tokens.expiresAt,
    };
  }
}

export default IssueTokenUseCase;
