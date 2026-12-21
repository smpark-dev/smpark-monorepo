import { ApiError } from '@errors/ApiError';

import type { IUserRepository, UserProfile } from '@repository/IUserRepository';
import type { AccessTokenPayload } from '@services/verifyAccessToken';

/**
 * 토큰 주인이 지금도 있는지 확인한다.
 * 토큰은 유효해도(서명·만료 통과) 그 사이 사용자가 지워졌을 수 있다 → 404
 * (예전에는 이 경우 "DB 데이터 누락" 500이었다)
 */
export const requireUser = async (
  payload: AccessTokenPayload,
  users: IUserRepository,
): Promise<UserProfile> => {
  const user = await users.findById(payload.sub);
  if (!user) {
    throw new ApiError(404, 'not_found', 'User not found');
  }
  return user;
};

/**
 * 사용자가 이 앱에 동의한 항목(scope)만 돌려준다.
 * 예: scope가 { id: true, email: false } 이면 { id } 만 준다.
 */
export const getConsentedProfile = async (
  payload: AccessTokenPayload,
  users: IUserRepository,
): Promise<Partial<UserProfile>> => {
  const user = await requireUser(payload, users);
  const scope = payload.scope ?? {};
  const fields = (['id', 'email', 'name'] as const).filter((field) => scope[field]);
  return Object.fromEntries(fields.map((field) => [field, user[field]]));
};
