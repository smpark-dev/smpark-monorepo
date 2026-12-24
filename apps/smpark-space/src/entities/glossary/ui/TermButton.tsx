'use client';

import Link from 'next/link';
import { useEffect, useId, useRef, useState } from 'react';

import type { GlossaryEntry } from '../model/types';

interface ITermButtonProps {
  entry: GlossaryEntry;
  children: React.ReactNode;
}

const EDGE = 12;

// 풀이는 용어의 왼쪽 끝에 맞춰 뜬다. 용어가 줄 끝에 있으면 화면 밖으로 잘리므로 넘친 만큼 당긴다
const keepOnScreen = (panel: HTMLElement | null) => {
  if (!panel) return;
  const { left, right } = panel.getBoundingClientRect();
  const overflow = right - (document.documentElement.clientWidth - EDGE);
  if (overflow > 0) panel.style.translate = `${-Math.min(overflow, left - EDGE)}px`;
};

// 누르면 쉬운 풀이와 발음이 뜨는 용어
export const TermButton = ({ entry, children }: ITermButtonProps) => {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const wrapperRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!open) return;

    const close = (event: MouseEvent | KeyboardEvent) => {
      if (event instanceof KeyboardEvent && event.key !== 'Escape') return;
      if (event instanceof MouseEvent && wrapperRef.current?.contains(event.target as Node)) return;
      setOpen(false);
    };
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', close);

    return () => {
      document.removeEventListener('mousedown', close);
      document.removeEventListener('keydown', close);
    };
  }, [open]);

  return (
    <span ref={wrapperRef} className='relative inline'>
      <button
        type='button'
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((prev) => !prev)}
        className='border-b border-dashed border-link text-inherit hover:bg-primary/15 rounded-sm'
      >
        {children}
      </button>
      {open && (
        <span
          ref={keepOnScreen}
          id={panelId}
          role='note'
          className='absolute left-0 top-full z-20 mt-2 block w-[min(22rem,80vw)] rounded-xl border border-border bg-surface p-4 text-left shadow-[0_10px_30px_rgba(0,0,0,0.35)]'
        >
          <span className='flex flex-wrap items-baseline gap-2'>
            <strong className='text-base text-text'>{entry.term}</strong>
            {(entry.en || entry.reading) && (
              <span className='text-[13px] text-link'>
                {[entry.en, entry.reading && `발음: ${entry.reading}`].filter(Boolean).join(' · ')}
              </span>
            )}
          </span>
          <span className='mt-2 block text-[15px] leading-7 text-body break-keep'>
            {entry.plain}
          </span>
          {entry.example && (
            <span className='mt-1.5 block text-sm leading-6 text-muted break-keep'>
              {entry.example}
            </span>
          )}
          {entry.chapter && (
            // 읽던 곳을 잃지 않게 새 탭에서 연다
            <Link
              href={`/topics/${entry.chapter}`}
              target='_blank'
              prefetch={false}
              className='mt-2 inline-block text-sm font-normal text-link underline underline-offset-4 hover:text-text'
            >
              이 장에서 자세히 보기
            </Link>
          )}
        </span>
      )}
    </span>
  );
};
