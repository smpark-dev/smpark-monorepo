import { createValidateToken } from '@middleware/validateToken';
import { claimsSpaceIssuer } from '@services/verifySpaceToken';

import type { AccessTokenPayload } from '@services/verifyAccessToken';
import type Koa from 'koa';

type VisitorAuth = {
  // 인증 서버의 access 토큰 검증. 어느 앱의 토큰인지는 서비스가 방과 견준다
  validateToken: Koa.Middleware;
  // space의 앱 번호와 증명서 검증. 설정이 없으면 smpark 계정만 받는다
  clientId?: string;
  verifySpaceToken?: (token: string) => Promise<AccessTokenPayload>;
};

/**
 * 로그인한 방문자가 누구인지 확인한다.
 * - smpark 계정: 인증 서버의 access 토큰
 * - 구글·깃허브: space 서버가 서명한 증명서. space만 만들 수 있으므로 space의 방에만 쓴다
 */
export const createAuthenticateVisitor = ({
  validateToken,
  clientId,
  verifySpaceToken,
}: VisitorAuth): Koa.Middleware => {
  const validateSpaceToken =
    verifySpaceToken &&
    createValidateToken(async (token) => ({
      ...(await verifySpaceToken(token)),
      client_id: clientId,
    }));

  return (ctx, next) =>
    validateSpaceToken && claimsSpaceIssuer(ctx.get('Authorization'))
      ? validateSpaceToken(ctx, next)
      : validateToken(ctx, next);
};
