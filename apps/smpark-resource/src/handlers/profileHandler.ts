import { getConsentedProfile } from '@services/scopeService';

import type { AppState } from '@app';
import type { IUserRepository } from '@repository/IUserRepository';
import type Koa from 'koa';

// GET /auth/scope: 동의한 항목만 담은 사용자 정보 (NextAuth의 userinfo 주소)
export const createProfileHandler =
  (users: IUserRepository) => async (ctx: Koa.ParameterizedContext<AppState>) => {
    ctx.body = await getConsentedProfile(ctx.state.tokenPayload, users);
  };
