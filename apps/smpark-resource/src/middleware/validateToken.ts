import Koa from 'koa';

import env from '@configs/env';
import { createAccessTokenVerifier, remoteJwks } from '@services/verifyAccessToken';

import type { AccessTokenPayload } from '@services/verifyAccessToken';

type Verify = (token: string) => Promise<AccessTokenPayload>;

// 토큰 문제는 401 + WWW-Authenticate로 알린다(RFC 6750 3절)
const reject = (ctx: Koa.Context, error: string, description: string) => {
  ctx.status = 401;
  ctx.set('WWW-Authenticate', `Bearer error="${error}", error_description="${description}"`);
  ctx.body = { error, error_description: description };
};

/**
 * Authorization: Bearer <access 토큰>을 검증하고, 통과하면 ctx.state.tokenPayload에 내용을 넣는다.
 * verify는 테스트에서 바꿔 끼울 수 있게 인자로 받는다.
 */
export const createValidateToken = (verify: Verify) => async (ctx: Koa.Context, next: Koa.Next) => {
  const authHeader = ctx.header?.authorization;
  if (!authHeader) {
    reject(ctx, 'invalid_request', 'Authorization header is missing');
    return;
  }

  const [scheme, token] = authHeader.split(' ');
  if (scheme?.toLowerCase() !== 'bearer' || !token) {
    reject(ctx, 'invalid_request', 'Invalid token format');
    return;
  }

  try {
    ctx.state.tokenPayload = await verify(token);
  } catch {
    // 서명·발급자·만료 중 무엇이 틀렸는지는 밝히지 않는다
    reject(ctx, 'invalid_token', 'Invalid or expired token');
    return;
  }
  await next();
};

// 서버 시작 시 한 번만 만든다(JWKS 캐시를 요청 사이에 공유)
let defaultMiddleware: ReturnType<typeof createValidateToken> | undefined;
const validateToken = (ctx: Koa.Context, next: Koa.Next) => {
  defaultMiddleware ??= createValidateToken(
    createAccessTokenVerifier(remoteJwks(env.oauthJwksUri), env.oauthIssuer),
  );
  return defaultMiddleware(ctx, next);
};

export default validateToken;
