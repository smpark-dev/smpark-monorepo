'use client';

import { useTheme } from '@/shared/lib';

// 다크 ↔ 라이트 전환 버튼. 선택은 브라우저에 저장되어 다음 방문에도 유지된다.
export const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const nextLabel = theme === 'dark' ? '밝은 화면으로 바꾸기' : '어두운 화면으로 바꾸기';

  return (
    <button
      type='button'
      onClick={toggleTheme}
      aria-label={nextLabel}
      title={nextLabel}
      className='w-11 h-11 max-sm:w-10 flex items-center justify-center rounded-full border border-border hover:border-primary'
    >
      {theme === 'dark' ? (
        // 해: 누르면 밝아진다
        <svg
          width='20'
          height='20'
          viewBox='0 0 24 24'
          fill='none'
          stroke='currentColor'
          strokeWidth='2'
          aria-hidden='true'
        >
          <circle cx='12' cy='12' r='4' />
          <path d='M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4' />
        </svg>
      ) : (
        // 달: 누르면 어두워진다
        <svg
          width='20'
          height='20'
          viewBox='0 0 24 24'
          fill='none'
          stroke='currentColor'
          strokeWidth='2'
          aria-hidden='true'
        >
          <path d='M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z' />
        </svg>
      )}
    </button>
  );
};
