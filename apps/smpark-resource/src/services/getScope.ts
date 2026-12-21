import createError from 'http-errors';

import ClientsRepository from '@repository/UserRepository';

import type { AccessTokenPayload } from '@services/verifyAccessToken';

type Scope = {
  id: string;
  email: string;
  name: string;
  [key: string]: string;
};

// decoded: validateToken 미들웨어가 검증을 마친 access 토큰 내용
export const getScope = async (
  decoded: AccessTokenPayload,
  client: ClientsRepository,
): Promise<Partial<Scope>> => {
  const result = await client.findById(decoded.sub);

  if (!result) {
    throw createError(500, 'DB 데이터 누락');
  }

  const resultScope: Partial<Scope> = {};

  const userInfo: Record<string, string> = {
    id: result.id,
    email: result.email,
    name: result.name,
  };

  Object.keys(decoded.scope ?? {}).forEach((key) => {
    if (decoded.scope?.[key]) {
      resultScope[key] = userInfo[key];
    }
  });

  return resultScope;
};
