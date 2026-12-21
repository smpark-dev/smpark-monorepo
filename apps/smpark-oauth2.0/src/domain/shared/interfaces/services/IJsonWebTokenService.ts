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
  calculateJwtExpiresAt(jwtExpiresIn: number): number;
}
