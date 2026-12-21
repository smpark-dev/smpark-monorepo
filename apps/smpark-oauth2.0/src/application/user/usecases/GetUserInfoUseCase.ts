import { inject, injectable } from 'inversify';

import { TYPES } from '@constants/di';
import { ERROR_MESSAGES } from '@constants/errorMessages';
import { ACCESS_TOKEN_AUDIENCE } from '@constants/token';
import { DomainError } from '@domain/shared/errors/DomainError';
import User from '@domain/user/entities/User';

import type { IEnvService } from '@domain/shared/interfaces/services/IEnvService';
import type {
  IJsonWebTokenService,
  JwtClaims,
} from '@domain/shared/interfaces/services/IJsonWebTokenService';
import type { IScope } from '@domain/shared/value-objects/BaseScope';
import type { IUserRepository } from '@domain/user/interfaces/repository/IUserRepository';

// 응답: sub는 항상, 나머지는 사용자가 그 앱에 동의한 항목만
export type UserInfo = { sub: string; id?: string; email?: string; name?: string };

/**
 * 사용자 정보 (GET /oauth/userinfo, OIDC UserInfo와 같은 방식)
 * 1. access 토큰을 우리 공개키로 검증한다(RS256, 발급자, 받을 서버, 만료)
 * 2. 토큰 주인을 찾는다
 * 3. 토큰에 담긴 동의 범위(scope)에 해당하는 항목만 돌려준다
 *
 * 예전에는 리소스 서버가 인증 서버의 users 컬렉션을 직접 읽어서 이 일을 했다(공유 DB 결합).
 * 사용자 정보는 사용자를 관리하는 인증 서버가 주는 것이 맞다.
 */
@injectable()
class GetUserInfoUseCase {
  constructor(
    @inject(TYPES.IJsonWebTokenService) private jsonWebTokenService: IJsonWebTokenService,
    @inject(TYPES.IEnvService) private envService: IEnvService,
    @inject(TYPES.IUserRepository) private userRepository: IUserRepository,
  ) {}

  async execute(accessToken: string | undefined): Promise<UserInfo> {
    if (!accessToken) {
      throw new DomainError('UNAUTHENTICATED', ERROR_MESSAGES.VALIDATION.MISSING.TOKEN);
    }

    let claims: JwtClaims & { scope?: IScope };
    try {
      claims = this.jsonWebTokenService.verifyAccessToken(
        accessToken,
        this.envService.getOAuthAccessKey().publicKeyPem,
        { issuer: this.envService.getIssuer(), audience: ACCESS_TOKEN_AUDIENCE },
      );
    } catch {
      // 서명·발급자·받을 서버·만료 중 무엇이 틀렸는지는 밝히지 않는다
      throw new DomainError('UNAUTHENTICATED', ERROR_MESSAGES.VALIDATION.FORMAT.TOKEN);
    }

    const user = claims.sub
      ? await this.userRepository.findById(User.validateUserId(claims.sub))
      : null;
    if (!user) {
      throw new DomainError('UNAUTHENTICATED', ERROR_MESSAGES.NOT_FOUND.USER);
    }

    const scope = claims.scope ?? ({} as Partial<IScope>);
    const all = {
      id: user.id.getValue(),
      email: user.email.getValue(),
      name: user.name.getValue(),
    };
    const consented = (['id', 'email', 'name'] as const).filter((field) => scope[field]);
    return {
      sub: user.id.getValue(),
      ...Object.fromEntries(consented.map((field) => [field, all[field]])),
    };
  }
}

export default GetUserInfoUseCase;
