import { inject, injectable } from 'inversify';

import { TYPES } from '@constants/di';
import { ERROR_MESSAGES } from '@constants/errorMessages';
import { ACCESS_TOKEN_AUDIENCE } from '@constants/token';
import { DomainError } from '@domain/shared/errors/DomainError';

import type { IEnvService } from '@domain/shared/interfaces/services/IEnvService';
import type {
  IJsonWebTokenService,
  JwtClaims,
} from '@domain/shared/interfaces/services/IJsonWebTokenService';
import type { IScope } from '@domain/shared/value-objects/BaseScope';

export type AccessTokenClaims = JwtClaims & { scope?: IScope; client_id?: string };

/**
 * 앱이 보낸 access 토큰을 우리 공개키로 검증하고 내용을 꺼낸다(RS256, 발급자, 받을 서버, 만료).
 * 사용자 정보와 채팅 관리자 확인이 함께 쓴다.
 */
@injectable()
class AccessTokenReader {
  constructor(
    @inject(TYPES.IJsonWebTokenService) private jsonWebTokenService: IJsonWebTokenService,
    @inject(TYPES.IEnvService) private envService: IEnvService,
  ) {}

  read(accessToken: string | undefined): AccessTokenClaims {
    if (!accessToken) {
      throw new DomainError('UNAUTHENTICATED', ERROR_MESSAGES.VALIDATION.MISSING.TOKEN);
    }
    try {
      return this.jsonWebTokenService.verifyAccessToken(
        accessToken,
        this.envService.getOAuthAccessKey().publicKeyPem,
        { issuer: this.envService.getIssuer(), audience: ACCESS_TOKEN_AUDIENCE },
      );
    } catch {
      // 서명·발급자·받을 서버·만료 중 무엇이 틀렸는지는 밝히지 않는다
      throw new DomainError('UNAUTHENTICATED', ERROR_MESSAGES.VALIDATION.FORMAT.TOKEN);
    }
  }
}

export default AccessTokenReader;
