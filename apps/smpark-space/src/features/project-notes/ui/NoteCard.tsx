import Link from 'next/link';

import { NoteText } from './NoteText';

import type { TextParser } from '../lib/parseText';
import type { IProjectNote } from '../model/types';

interface INoteCardProps {
  note: IProjectNote;
  parse: TextParser;
  // '분야/장' → 화면에 보일 장 이름. 주면 이어지는 장으로 가는 링크를 보여 준다
  chapterTitles?: Record<string, string>;
}

const TEXT = 'text-base leading-8 text-body break-keep';
const SUMMARY =
  'flex cursor-pointer list-none items-start gap-3 rounded-xl [&::-webkit-details-marker]:hidden';

const Mark = ({ children }: { children: React.ReactNode }) => (
  <span aria-hidden='true' className='shrink-0 font-josefin text-[15px] leading-8 text-link'>
    {children}
  </span>
);

const Chevron = ({ className }: { className: string }) => (
  <svg
    viewBox='0 0 16 16'
    aria-hidden='true'
    className={`mt-2 size-4 shrink-0 fill-none stroke-muted stroke-2 transition-transform motion-reduce:transition-none ${className}`}
  >
    <path d='m4 6 4 4 4-4' />
  </svg>
);

// 질문만 보이고, 누르면 답이 펼쳐진다. 꼬리 질문도 한 번 더 접혀 있어 먼저 답해 볼 수 있다
export const NoteCard = ({ note, parse, chapterTitles }: INoteCardProps) => {
  // 이 답에서 이미 풀이를 단 용어
  const seen = new Set<string>();
  const chapters = note.chapters.filter((chapter) => chapterTitles?.[chapter]);

  return (
    <details className='group/note rounded-2xl border border-border bg-surface open:border-primary/60'>
      <summary className={`${SUMMARY} px-5 py-4 hover:bg-primary/5 max-sm:px-4`}>
        <Mark>Q</Mark>
        <h3 className='flex-1 text-[17px] font-bold leading-8 break-keep'>{note.question}</h3>
        <Chevron className='group-open/note:rotate-180' />
      </summary>
      <div className='flex flex-col gap-3 border-t border-border px-5 pb-5 pt-4 max-sm:px-4'>
        {note.answer.map((block) => {
          const text = <NoteText pieces={parse(block.text, seen)} />;
          if (block.question) {
            return (
              <details
                key={block.text}
                className='group/tail rounded-xl bg-surface-2/70 px-4 py-2.5'
              >
                <summary className={SUMMARY}>
                  <Mark>+</Mark>
                  <span className='flex-1 leading-8 break-keep'>
                    <span className='sr-only'>꼬리 질문: </span>
                    {block.question}
                  </span>
                  <Chevron className='group-open/tail:rotate-180' />
                </summary>
                <p className={`pb-1 pl-6 pt-1 ${TEXT}`}>{text}</p>
              </details>
            );
          }
          return (
            <p key={block.text} className={TEXT}>
              {block.label && (
                <span className='mr-2 rounded-md bg-accent/15 px-2 py-0.5 text-[13px] font-bold text-accent'>
                  {block.label}
                </span>
              )}
              {text}
            </p>
          );
        })}
        {chapters.length > 0 && (
          <p className='text-sm leading-7 text-muted'>
            이어지는 장:{' '}
            {chapters.map((chapter, index) => (
              <span key={chapter}>
                {index > 0 && ', '}
                <Link
                  href={`/topics/${chapter}`}
                  className='text-link underline underline-offset-4 hover:text-text'
                >
                  {chapterTitles?.[chapter]}
                </Link>
              </span>
            ))}
          </p>
        )}
      </div>
    </details>
  );
};
