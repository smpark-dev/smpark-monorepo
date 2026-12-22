'use client';

import { signOut, useSession } from 'next-auth/react';
import { useEffect } from 'react';

import { REFRESH_TOKEN_ERROR } from '../config/refreshTokenError';

/**
 * 토큰 갱신에 실패한 세션(만료, 폐기, 재사용 감지)을 로그아웃시키고 로그인 화면으로 보낸다.
 * 세션 쿠키는 남아 있어도 토큰이 없어서 API를 쓸 수 없는 상태이기 때문이다.
 */
export const SessionErrorWatcher = () => {
  const { data: session } = useSession();

  useEffect(() => {
    if (session?.error === REFRESH_TOKEN_ERROR) {
      signOut({ callbackUrl: '/login' });
    }
  }, [session?.error]);

  return null;
};
