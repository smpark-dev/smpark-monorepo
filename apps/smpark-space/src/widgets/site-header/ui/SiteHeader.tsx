import Link from 'next/link';

import { AuthNavButton } from '@/features/auth';
import { StarSlider } from '@/features/star-slider';
import { ThemeToggle } from '@/features/theme-toggle';
import { BrandMark } from '@/shared/ui';

import { RocketTrack } from './RocketTrack';

interface ISiteHeaderProps {
  // 긴 글을 읽는 페이지에서만 지구 → 화성 로켓 길(읽은 정도)을 보여 준다
  withTrack?: boolean;
}

// 모든 페이지 위쪽의 같은 헤더: 세 줄 로고 · (로켓 길) · 분야 · 내 기록 · 별 개수 · 테마 전환 · 로그인
export const SiteHeader = ({ withTrack = false }: ISiteHeaderProps) => {
  return (
    <header className='sticky top-0 z-30 border-b border-border/60 bg-bg/95 backdrop-blur-sm'>
      <div className='mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-3 max-sm:gap-2 max-sm:px-3'>
        <BrandMark />
        {withTrack && (
          <div className='max-w-md flex-1 max-md:hidden'>
            <RocketTrack />
          </div>
        )}
        <nav
          aria-label='주 메뉴'
          className='flex items-center gap-3 whitespace-nowrap max-sm:gap-1'
        >
          <Link
            href='/topics'
            className='inline-flex min-h-11 items-center px-3 text-[15px] hover:text-link max-sm:px-1 max-sm:text-sm'
          >
            분야
          </Link>
          <Link
            href='/my'
            className='inline-flex min-h-11 items-center px-3 text-[15px] hover:text-link max-sm:px-1 max-sm:text-sm'
          >
            내 기록
          </Link>
          <StarSlider />
          <ThemeToggle />
          <AuthNavButton />
        </nav>
      </div>
    </header>
  );
};
