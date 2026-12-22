'use client';

import { useEffect, useId, useRef, useState } from 'react';

import { STAR_LEVEL, setStarLevel, useStarLevel, useTheme } from '@/shared/lib';

const describe = (level: number) => {
  if (level === STAR_LEVEL.min) return '없음';
  return level === STAR_LEVEL.normal ? '보통' : `보통의 ${level}%`;
};

// 배경의 별(어두운 테마)이나 햇빛의 세기(밝은 테마)를 바꾸는 단추. 누르면 슬라이드 바가 펼쳐진다.
// 고른 양은 두 테마가 함께 쓴다.
export const StarSlider = () => {
  const level = useStarLevel();
  const name = useTheme().theme === 'dark' ? '별 개수' : '빛 세기';
  const [open, setOpen] = useState(false);
  const id = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return undefined;

    const closeOutside = (event: PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const closeByKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('keydown', closeByKey);

    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('keydown', closeByKey);
    };
  }, [open]);

  return (
    // 휴대폰에서는 펼친 칸을 단추가 아니라 헤더 폭에 맞춘다. 폭 360보다 좁으면 메뉴 글자가 접혀서 단추를 뺀다
    <div ref={wrapperRef} className='[@media(max-width:359px)]:hidden sm:relative'>
      <button
        ref={buttonRef}
        type='button'
        aria-expanded={open}
        aria-controls={id}
        aria-label={`${name} 바꾸기`}
        title={`${name} 바꾸기`}
        onClick={() => setOpen((prev) => !prev)}
        className='flex h-11 w-11 items-center max-sm:w-10 justify-center rounded-full border border-border hover:border-primary'
      >
        <svg width='20' height='20' viewBox='0 0 24 24' fill='currentColor' aria-hidden='true'>
          <path d='M10 4l1.9 5.6L17.5 11.5l-5.6 1.9L10 19l-1.9-5.6L2.5 11.5l5.6-1.9zM18.5 2.5l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9z' />
        </svg>
      </button>
      {open && (
        <div
          id={id}
          className='absolute right-0 top-full z-10 mt-2 w-64 rounded-xl border border-border bg-surface p-4 shadow-[0_10px_30px_rgba(0,0,0,0.35)] max-sm:inset-x-3 max-sm:w-auto'
        >
          <div className='flex items-baseline justify-between gap-3 text-sm'>
            <label htmlFor={`${id}-range`} className='font-bold'>
              {name}
            </label>
            <span className='text-muted'>{describe(level)}</span>
          </div>
          <input
            id={`${id}-range`}
            type='range'
            min={STAR_LEVEL.min}
            max={STAR_LEVEL.max}
            step={STAR_LEVEL.step}
            value={level}
            aria-valuetext={describe(level)}
            onChange={(event) => setStarLevel(Number(event.target.value))}
            className='mt-1 h-11 w-full cursor-pointer accent-link'
          />
          <div aria-hidden='true' className='flex justify-between text-[13px] text-muted'>
            <span>없음</span>
            <span>2배</span>
          </div>
        </div>
      )}
    </div>
  );
};
