import { requireClient } from '@middleware/requireClient';
import { createValidateToken } from '@middleware/validateToken';
import { claimsSpaceIssuer } from '@services/verifySpaceToken';

import type { AccessTokenPayload } from '@services/verifyAccessToken';
import type Koa from 'koa';

type StudyAuth = {
  // 인증 서버의 access 토큰 검증
  validateToken: Koa.Middleware;
  // 인증 서버의 토큰을 쓸 수 있는 앱(space)
  clientId: string;
  // space가 서명한 증명서 검증. 공개키를 정하지 않았으면 없다
  verifySpaceToken?: (token: string) => Promise<AccessTokenPayload>;
};

/**
 * 공부 기록의 주인을 확인한다.
 * - smpark 계정: 인증 서버의 access 토큰 + 정해 둔 앱인지
 * - 구글·깃허브: space 서버가 서명한 증명서
 */
export const createAuthenticateStudy = ({
  validateToken,
  clientId,
  verifySpaceToken,
}: StudyAuth): Koa.Middleware => {
  const onlyClient = requireClient(clientId);
  const validateSpaceToken = verifySpaceToken && createValidateToken(verifySpaceToken);

  return async (ctx, next) => {
    if (validateSpaceToken && claimsSpaceIssuer(ctx.get('Authorization'))) {
      await validateSpaceToken(ctx, next);
      return;
    }
    await validateToken(ctx, () => onlyClient(ctx, next));
  };
};
