import { inject, injectable } from 'inversify';

import { TYPES } from '@constants/di';
import { ERROR_MESSAGES } from '@constants/errorMessages';
import { LOGIN_TOKEN_AUDIENCE } from '@constants/token';
import Token from '@domain/token/entities/Token';
import AuthToken from '@domain/token/value-objects/AuthToken';
import User from '@domain/user/entities/User';

import type { IEnvService } from '@domain/shared/interfaces/services/IEnvService';
import type { IJsonWebTokenService } from '@domain/shared/interfaces/services/IJsonWebTokenService';
import type { ITokenRedisRepository } from '@domain/token/interfaces/repository/ITokenRedisRepository';

export type LoginTokens = { accessToken: AuthToken; refreshToken: AuthToken };

/**
 * 로그인 토큰(smpark-auth 쿠키) 만들기
 * 로그인(LoginUserUseCase)과 만료 시 재발급(CheckLoginTokenUseCase)이 함께 쓰는 공통 단계라
 * 유스케이스끼리 서로 부르지 않도록 이 클래스로 뺐다.
 * refresh 토큰은 Redis에 저장해 두고, 로그아웃하면 지운다.
 */
@injectable()
class LoginTokenIssuer {
  constructor(
    @inject(TYPES.ITokenRedisRepository) private redisTokenRepository: ITokenRedisRepository,
    @inject(TYPES.IEnvService) private envService: IEnvService,
    @inject(TYPES.IJsonWebTokenService) private jsonWebTokenService: IJsonWebTokenService,
  ) {}

  async issue(user: User): Promise<LoginTokens> {
    const payload = {
      iss: this.envService.getIssuer(),
      sub: user.id.getValue(),
      name: user.name.getValue(),
      aud: LOGIN_TOKEN_AUDIENCE, // 로그인용 토큰이라는 표시(외부 앱용 토큰과 구분, 결함 #3)
    };
    const tokens = Token.generateToken(
      payload,
      Token.createLoginOptions(this.envService), // 로그인 전용 비밀키(OAuth 키로는 검증되지 않게)
      this.envService,
      this.jsonWebTokenService,
    );

    const isSaved = await this.redisTokenRepository.save(
      user.id,
      tokens.refreshToken,
      Number(this.envService.getOAuthRefreshTokenExpiresIn()),
    );
    if (!isSaved) {
      throw new Error(ERROR_MESSAGES.SERVER.ISSUE);
    }

    return tokens;
  }
}

export default LoginTokenIssuer;
