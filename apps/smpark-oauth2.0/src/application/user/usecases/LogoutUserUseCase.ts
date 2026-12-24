import { inject, injectable } from 'inversify';

import { TYPES } from '@constants/di';
import { LOGIN_TOKEN_AUDIENCE } from '@constants/token';
import User from '@domain/user/entities/User';

import type { IEnvService } from '@domain/shared/interfaces/services/IEnvService';
import type {
  IJsonWebTokenService,
  JwtClaims,
} from '@domain/shared/interfaces/services/IJsonWebTokenService';
import type { ITokenRedisRepository } from '@domain/token/interfaces/repository/ITokenRedisRepository';

/**
 * 로그아웃: 로그인 쿠키(smpark-auth)의 주인을 찾아 Redis의 로그인 refresh 토큰을 지운다.
 *
 * 예전에는 쿠키와 세션만 지우고 Redis의 refresh 토큰은 남겨 뒀다.
 * 그러면 로그아웃 전에 누군가 로그인 쿠키를 복사해 뒀을 때, 쿠키가 만료돼도
 * CheckLoginTokenUseCase가 남은 refresh 토큰으로 새 로그인 토큰을 발급해 줘서 로그아웃이 무의미했다.
 *
 * 쿠키가 없거나 위조·변조됐으면 지울 대상이 없으므로 조용히 넘어간다(로그아웃 자체는 항상 성공).
 */
@injectable()
class LogoutUserUseCase {
  constructor(
    @inject(TYPES.IJsonWebTokenService) private jsonWebTokenService: IJsonWebTokenService,
    @inject(TYPES.IEnvService) private envService: IEnvService,
    @inject(TYPES.ITokenRedisRepository) private tokenRedisRepository: ITokenRedisRepository,
  ) {}

  async execute(loginAccessToken?: string): Promise<void> {
    if (!loginAccessToken) {
      return;
    }

    let decoded: JwtClaims;
    try {
      // 만료된 쿠키로도 로그아웃할 수 있어야 하므로 만료는 무시하고, 서명은 확인한다
      decoded = this.jsonWebTokenService.verifyTokenIgnoreExpiration<JwtClaims>(
        loginAccessToken,
        this.envService.getLoginAccessSecret(),
      );
    } catch {
      return;
    }
    if (decoded.aud !== LOGIN_TOKEN_AUDIENCE || !decoded.sub) {
      return;
    }

    await this.tokenRedisRepository.delete(User.validateUserId(decoded.sub));
  }
}

export default LogoutUserUseCase;
