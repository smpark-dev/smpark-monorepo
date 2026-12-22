import { ApiError } from '@errors/ApiError';

import type { AppState } from '@app';
import type Koa from 'koa';

/**
 * 정해 둔 앱에 발급한 토큰만 받는다(validateToken 다음에 쓴다).
 * 이 인증 서버에는 누구나 앱을 등록할 수 있고, 어느 앱의 토큰이든 aud는 이 서버다.
 * 확인하지 않으면 "이름과 이메일"에만 동의한 다른 앱이 그 토큰으로 개인 메모까지 읽는다.
 */
export const requireClient =
  (clientId: string) =>
  async (ctx: Koa.Context, next: Koa.Next): Promise<void> => {
    if ((ctx.state as AppState).tokenPayload.client_id !== clientId) {
      throw new ApiError(403, 'insufficient_scope', 'This client cannot access study records');
    }
    await next();
  };
