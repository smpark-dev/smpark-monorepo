import Link from 'next/link';

import { AuthNavButton } from '@/features/auth';
import { ThemeToggle } from '@/features/theme-toggle';

// 모든 페이지 위쪽에 같은 헤더를 둔다: 글자 로고 · 분야 · 테마 전환 · 로그인
export const SiteHeader = () => {
  return (
    <header className='bg-bg/85 backdrop-blur border-b border-border/60'>
      <div className='max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3 px-6 py-3 max-sm:px-3'>
        <Link
          href='/'
          className='font-josefin font-light text-2xl tracking-[0.2rem] max-sm:text-lg max-sm:tracking-[0.1rem]'
        >
          smpark&apos;s space
        </Link>
        <nav aria-label='주 메뉴' className='flex items-center gap-3 max-sm:gap-1.5'>
          <Link
            href='/topics'
            className='inline-flex items-center min-h-11 px-3 text-[15px] hover:text-accent max-sm:px-2'
          >
            분야
          </Link>
          <ThemeToggle />
          <AuthNavButton />
        </nav>
      </div>
    </header>
  );
};
