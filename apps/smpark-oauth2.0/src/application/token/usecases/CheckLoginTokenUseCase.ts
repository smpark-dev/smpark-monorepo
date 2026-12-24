import { inject, injectable } from 'inversify';

import LoginTokenIssuer from '@application/token/services/LoginTokenIssuer';
import { TYPES } from '@constants/di';
import { ERROR_MESSAGES } from '@constants/errorMessages';
import { LOGIN_TOKEN_AUDIENCE, REISSUE_STATE } from '@constants/token';
import { DomainError } from '@domain/shared/errors/DomainError';
import User from '@domain/user/entities/User';

import type { IEnvService } from '@domain/shared/interfaces/services/IEnvService';
import type {
  IJsonWebTokenService,
  JwtClaims,
} from '@domain/shared/interfaces/services/IJsonWebTokenService';
import type { ITokenRedisRepository } from '@domain/token/interfaces/repository/ITokenRedisRepository';
import type { ITokenPayload } from '@domain/token/value-objects/AuthToken';
import type { IUserRepository } from '@domain/user/interfaces/repository/IUserRepository';

export type LoginTokenCheckState = (typeof REISSUE_STATE)[keyof typeof REISSUE_STATE];
export type LoginTokenCheckResult = {
  state: LoginTokenCheckState; // pass: 그대로 통과 / update: 새로 발급 / fail: 로그인 필요
  data: { accessToken: string; userId: string } | null;
};

type DecodedToken = ITokenPayload & JwtClaims;

// exp(초 단위)가 없거나 지났으면 만료
const isExpired = (exp?: number): boolean => !exp || exp <= Math.floor(Date.now() / 1000);

/**
 * 로그인 쿠키(smpark-auth) 확인 — 인증 미들웨어들이 요청마다 부른다.
 * 1. 외부 앱용 토큰(aud가 로그인용이 아님)은 거절 (결함 #3)
 * 2. 아직 유효하면 통과
 * 3. 만료됐으면 Redis의 refresh 토큰이 유효할 때만 새로 발급, 아니면 로그인 필요 (결함 #4)
 */
@injectable()
class CheckLoginTokenUseCase {
  constructor(
    @inject(TYPES.IJsonWebTokenService) private jsonWebTokenService: IJsonWebTokenService,
    @inject(TYPES.IEnvService) private envService: IEnvService,
    @inject(TYPES.IUserRepository) private userRepository: IUserRepository,
    @inject(TYPES.ITokenRedisRepository) private tokenRedisRepository: ITokenRedisRepository,
    @inject(LoginTokenIssuer) private loginTokenIssuer: LoginTokenIssuer,
  ) {}

  async execute(accessToken: string): Promise<LoginTokenCheckResult> {
    const decoded = this.jsonWebTokenService.verifyTokenIgnoreExpiration<DecodedToken>(
      accessToken,
      this.envService.getLoginAccessSecret(),
    );

    // 로그인 전용 키로 검증한다. 혹시 키가 같게 설정돼도 외부 앱용 토큰(aud = client_id)은 로그인으로 인정하지 않는다
    if (decoded.aud !== LOGIN_TOKEN_AUDIENCE) {
      return { state: REISSUE_STATE.FAIL, data: null };
    }

    // 아직 유효하면 그대로 통과한다
    if (!isExpired(decoded.exp)) {
      return { state: REISSUE_STATE.PASS, data: { accessToken, userId: decoded.sub } };
    }

    // 만료됐으면 refresh 토큰이 유효할 때만 새로 발급하고, 아니면 로그인 화면으로 보낸다
    const user = await this.userRepository.findById(User.validateUserId(decoded.sub));
    if (!user) {
      throw new DomainError('INVALID', ERROR_MESSAGES.NOT_FOUND.USER);
    }

    const refreshToken = await this.tokenRedisRepository.find(user.id);
    if (!refreshToken) {
      return { state: REISSUE_STATE.FAIL, data: null };
    }
    const refreshDecoded = this.jsonWebTokenService.verifyTokenIgnoreExpiration<DecodedToken>(
      refreshToken,
      this.envService.getLoginRefreshSecret(),
    );
    if (isExpired(refreshDecoded.exp)) {
      return { state: REISSUE_STATE.FAIL, data: null };
    }

    const tokens = await this.loginTokenIssuer.issue(user);
    return {
      state: REISSUE_STATE.UPDATE,
      data: { accessToken: tokens.accessToken.getValue(), userId: user.id.getValue() },
    };
  }
}

export default CheckLoginTokenUseCase;
