import { REFRESH_REUSE_GRACE_SECONDS } from '@constants/token';
import { IEnvService } from '@domain/shared/interfaces/services/IEnvService';
import AuthToken, { ITokenOptions, ITokenPayload } from '@domain/token/value-objects/AuthToken';

import type { IJsonWebTokenService } from '@domain/shared/interfaces/services/IJsonWebTokenService';

/**
 * refresh 토큰을 쓸 때의 상태
 * - FIRST_USE: 처음 사용
 * - GRACE: 이미 썼지만 유예 시간 안(동시 요청으로 보고 허용)
 * - REUSED: 유예 시간이 지나 다시 사용(탈취로 본다)
 */
export type RefreshTokenUse = 'FIRST_USE' | 'GRACE' | 'REUSED';

class Token {
  static createLoginOptions(envService: IEnvService): ITokenOptions {
    return AuthToken.createLoginOptions(envService);
  }

  static createOptions(envService: IEnvService): ITokenOptions {
    return AuthToken.createOptions(envService);
  }

  static generateToken(
    payload: ITokenPayload,
    options: ITokenOptions,
    envService: IEnvService,
    tokenGenerator: IJsonWebTokenService,
    refreshTokenId?: string,
  ): { accessToken: AuthToken; refreshToken: AuthToken; expiresAt: number } {
    return AuthToken.create(payload, options, envService, tokenGenerator, refreshTokenId);
  }

  static validateToken(token?: string | null): AuthToken {
    return AuthToken.validate(token);
  }

  /**
   * refresh 토큰 회전 규칙: 이 토큰을 언제 처음 썼는지(usedAt)로 이번 사용을 판단한다.
   * usedAt이 없으면 처음 사용, 유예 시간 안이면 허용, 그 뒤면 재사용(탈취 의심)이다.
   */
  static checkRefreshUse(usedAt: Date | null, now: Date): RefreshTokenUse {
    if (!usedAt) {
      return 'FIRST_USE';
    }
    const elapsedSeconds = (now.getTime() - usedAt.getTime()) / 1000;
    return elapsedSeconds <= REFRESH_REUSE_GRACE_SECONDS ? 'GRACE' : 'REUSED';
  }
}

export default Token;
