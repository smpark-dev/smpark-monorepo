'use client';

import Link from 'next/link';
import { signOut, useSession } from 'next-auth/react';

const BUTTON_CLASS =
  'inline-flex items-center min-h-11 px-5 rounded-full border border-primary text-[15px] hover:bg-primary/15 max-sm:px-2.5 max-sm:text-sm';

// 헤더 오른쪽: 로그인 안 했으면 "로그인", 했으면 "로그아웃"
export const AuthNavButton = () => {
  const { status } = useSession();

  if (status === 'authenticated') {
    return (
      <button type='button' onClick={() => signOut({ callbackUrl: '/' })} className={BUTTON_CLASS}>
        로그아웃
      </button>
    );
  }

  return (
    <Link href='/login' className={BUTTON_CLASS}>
      로그인
    </Link>
  );
};
