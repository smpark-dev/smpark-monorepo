import { ERROR_MESSAGES } from '@constants/errorMessages';
import { DomainError } from '@domain/shared/errors/DomainError';

import type { IEnvService } from '@domain/shared/interfaces/services/IEnvService';
import type {
  IJsonWebTokenService,
  ISignOptions,
} from '@domain/shared/interfaces/services/IJsonWebTokenService';
import type { IScope } from '@domain/shared/value-objects/BaseScope';

export type TokenType = 'ACCESS' | 'REFRESH';

export interface ITokenPayload {
  sub: string;
  iss?: string;
  name?: string;
  aud?: string;
  // 어느 앱에 준 토큰인지(OAuth access 토큰 전용, RFC 9068)
  client_id?: string;
  scope?: IScope;
}
export interface ITokenOptions {
  accessToken: {
    // HS256이면 공유 비밀키, RS256이면 개인키(PEM)
    jwtSecretKey: string;
    expiresIn: number;
    signOptions?: ISignOptions;
    // access 토큰에만 덧씌울 항목(예: aud를 리소스 서버 이름으로). refresh 토큰에는 넣지 않는다
    claims?: Partial<ITokenPayload>;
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
    const accessPayload = { ...payload, ...options.accessToken.claims };
    const refreshPayload = refreshTokenId ? { ...payload, jti: refreshTokenId } : payload;
    return {
      accessToken: new AuthToken(
        tokenGenerator.generateToken(
          accessPayload,
          options.accessToken.jwtSecretKey,
          options.accessToken.expiresIn,
          options.accessToken.signOptions,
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

  // OAuth 토큰용 옵션: access 토큰은 RS256(개인키)으로 서명한다.
  // 리소스 서버는 공개키(JWKS)만으로 검증하므로 서명 키를 나눠 가질 필요가 없다.
  static createOptions(envService: IEnvService): ITokenOptions {
    const accessKey = envService.getOAuthAccessKey();
    return {
      accessToken: {
        jwtSecretKey: accessKey.privateKeyPem,
        expiresIn: Number(envService.getOAuthAccessTokenExpiresIn()),
        signOptions: { algorithm: 'RS256', keyId: accessKey.keyId },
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
