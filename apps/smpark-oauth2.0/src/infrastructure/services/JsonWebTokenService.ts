import { injectable } from 'inversify';
import jwt from 'jsonwebtoken';

import type {
  IJsonWebTokenService,
  ISignOptions,
} from '@domain/shared/interfaces/services/IJsonWebTokenService';

@injectable()
class JsonWebTokenService implements IJsonWebTokenService {
  generateToken(
    payload: object,
    jwtSecretKey: string,
    expiresIn: number,
    signOptions?: ISignOptions,
  ): string {
    // signOptions가 있으면 RS256(개인키) + kid, 없으면 HS256(공유 비밀키)
    return jwt.sign(payload, jwtSecretKey, {
      expiresIn,
      algorithm: signOptions?.algorithm ?? 'HS256',
      ...(signOptions && { keyid: signOptions.keyId }),
    });
  }

  // 이 서버가 직접 검증하는 토큰(refresh, 로그인)은 모두 HS256이다. 다른 방식은 받지 않는다
  verifyTokenStrict<T>(token: string, jwtSecretKey: string): T {
    return jwt.verify(token, jwtSecretKey, { algorithms: ['HS256'] }) as T;
  }

  verifyTokenIgnoreExpiration<T>(token: string, jwtSecretKey: string): T {
    return jwt.verify(token, jwtSecretKey, {
      algorithms: ['HS256'],
      ignoreExpiration: true,
    }) as T;
  }

  // access 토큰은 RS256만 받는다(헤더의 alg를 믿지 않는다). 발급자·받을 서버·만료도 확인한다
  verifyAccessToken<T>(
    token: string,
    publicKeyPem: string,
    expected: { issuer: string; audience: string },
  ): T {
    return jwt.verify(token, publicKeyPem, {
      algorithms: ['RS256'],
      issuer: expected.issuer,
      audience: expected.audience,
    }) as T;
  }

  calculateJwtExpiresAt(jwtExpiresIn: number): number {
    const currentTimestamp = Math.floor(Date.now() / 1000); // 현재 시간 (초 단위)
    const jwtExpiresAt = currentTimestamp + jwtExpiresIn; // 만료 시점 계산
    return jwtExpiresAt;
  }
}

export default JsonWebTokenService;
