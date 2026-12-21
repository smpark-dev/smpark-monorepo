'use client';

import { useEffect, useId, useRef, useState } from 'react';

import { glossary } from '@content/glossary';

// 본문 속 용어. 누르면 쉬운 풀이와 발음이 뜬다.
// <Term id="resolver">리졸버</Term> 처럼 쓰고, 풀이는 content/glossary.ts에 한 번만 적는다.
export const Term = ({ id, children }: { id: string; children: React.ReactNode }) => {
  const entry = glossary[id];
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

  // 사전에 없는 id면 그냥 글자로 둔다(콘텐츠 테스트가 미리 잡는다)
  if (!entry) return <>{children}</>;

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
        </span>
      )}
    </span>
  );
};
