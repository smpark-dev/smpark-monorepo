/**
 * 검증을 마친 토큰에서 꺼낸 표준 항목(RFC 7519). 라이브러리(jsonwebtoken)의 타입 대신 우리 타입을 쓴다:
 * 안쪽 계층(유스케이스)이 바깥 라이브러리를 몰라야, 라이브러리를 바꿔도 이 파일과 구현만 바뀐다.
 */
export interface JwtClaims {
  iss?: string;
  sub?: string;
  aud?: string | string[];
  exp?: number;
  nbf?: number;
  iat?: number;
  jti?: string;
}

// access 토큰은 RS256(개인키 서명 + kid)으로 서명한다. 없으면 HS256(공유 비밀키)이다.
export interface ISignOptions {
  algorithm: 'RS256';
  keyId: string;
}

export interface IJsonWebTokenService {
  generateToken(
    payload: object,
    jwtSecretKey: string,
    expiresIn: number,
    signOptions?: ISignOptions,
  ): string;
  verifyTokenStrict<T>(token: string, jwtSecretKey: string): T;
  verifyTokenIgnoreExpiration<T>(token: string, jwtSecretKey: string): T;
  // 우리가 발급한 access 토큰(RS256) 검증: 공개키로 서명, 발급자, 받을 서버(aud), 만료를 확인한다
  verifyAccessToken<T>(
    token: string,
    publicKeyPem: string,
    expected: { issuer: string; audience: string },
  ): T;
  calculateJwtExpiresAt(jwtExpiresIn: number): number;
}
