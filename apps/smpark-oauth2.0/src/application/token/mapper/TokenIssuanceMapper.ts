import AuthToken from '@domain/token/value-objects/AuthToken';

class TokenIssuanceMapper {
  static toOAuthTokens(token: {
    accessToken: AuthToken;
    refreshToken: AuthToken;
    expiresAt: number;
  }) {
    return {
      accessToken: token.accessToken.getValue(),
      refreshToken: token.refreshToken.getValue(),
      expiresAt: token.expiresAt,
    };
  }
}
export default TokenIssuanceMapper;
