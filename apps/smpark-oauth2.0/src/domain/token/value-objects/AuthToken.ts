import { ERROR_MESSAGES } from '@constants/errorMessages';
import { DomainError } from '@domain/shared/errors/DomainError';

import type { IEnvService } from '@domain/shared/interfaces/services/IEnvService';
import type { IJsonWebTokenService } from '@domain/shared/interfaces/services/IJsonWebTokenService';
import type { IScope } from '@domain/shared/value-objects/BaseScope';

export type TokenType = 'ACCESS' | 'REFRESH';

export interface ITokenPayload {
  sub: string;
  iss?: string;
  name?: string;
  aud?: string;
  scope?: IScope;
}
export interface ITokenOptions {
  accessToken: {
    jwtSecretKey: string;
    expiresIn: number;
  };
  refreshToken: {
    jwtSecretKey: string;
    expiresIn: number;
  };
}

class AuthToken {
  #token: string;

  constructor(token: string | undefined | null) {
    this.#token = token?.trim() || '';
  }

  static validate(token: string | undefined | null): AuthToken {
    if (!token || token.trim() === '') {
      throw new DomainError('INVALID', ERROR_MESSAGES.VALIDATION.MISSING.TOKEN);
    }

    return new AuthToken(token);
  }

  static create(
    payload: ITokenPayload,
    options: ITokenOptions,
    envService: IEnvService,
    tokenGenerator: IJsonWebTokenService,
    // refresh 토큰 고유 id(jti). 같은 초에 같은 내용으로 만들어도 토큰 문자열이 달라지게 한다
    refreshTokenId?: string,
  ) {
    const refreshPayload = refreshTokenId ? { ...payload, jti: refreshTokenId } : payload;
    return {
      accessToken: new AuthToken(
        tokenGenerator.generateToken(
          payload,
          options.accessToken.jwtSecretKey,
          options.accessToken.expiresIn,
        ),
      ),
      refreshToken: new AuthToken(
        tokenGenerator.generateToken(
          refreshPayload,
          options.refreshToken.jwtSecretKey,
          options.refreshToken.expiresIn,
        ),
      ),
      expiresAt: Date.now() + Number(envService.getOAuthAccessTokenExpiresIn()) * 1000,
    };
  }

  // 로그인 토큰용 옵션: 비밀키만 로그인 전용 키를 쓰고, 만료 시간은 OAuth 토큰과 같다
  static createLoginOptions(envService: IEnvService): ITokenOptions {
    return {
      accessToken: {
        jwtSecretKey: envService.getLoginAccessSecret(),
        expiresIn: Number(envService.getOAuthAccessTokenExpiresIn()),
      },
      refreshToken: {
        jwtSecretKey: envService.getLoginRefreshSecret(),
        expiresIn: Number(envService.getOAuthRefreshTokenExpiresIn()),
      },
    };
  }

  static createOptions(envService: IEnvService): ITokenOptions {
    return {
      accessToken: {
        jwtSecretKey: envService.getOAuthAccessSecret(),
        expiresIn: Number(envService.getOAuthAccessTokenExpiresIn()),
      },
      refreshToken: {
        jwtSecretKey: envService.getOAuthRefreshSecret(),
        expiresIn: Number(envService.getOAuthRefreshTokenExpiresIn()),
      },
    };
  }

  getValue(): string {
    return this.#token;
  }
}

export default AuthToken;
