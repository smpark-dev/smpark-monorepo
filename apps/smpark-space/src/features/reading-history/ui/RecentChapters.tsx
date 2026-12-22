'use client';

import Link from 'next/link';

import { hrefOf } from '../lib/history';
import { clearVisits, useVisits } from '../lib/visits';

const DATE = new Intl.DateTimeFormat('ko-KR', {
  month: 'long',
  day: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
});

// 최근에 본 장. 누르면 읽던 제목으로 바로 간다
export const RecentChapters = () => {
  const visits = useVisits();
  if (visits.length === 0) return null;

  return (
    <section aria-labelledby='recent-title' className='mb-12'>
      <div className='flex items-center justify-between gap-3'>
        <h2 id='recent-title' className='text-xl font-bold'>
          최근에 본 장
        </h2>
        <button
          type='button'
          onClick={clearVisits}
          className='inline-flex min-h-11 items-center px-2 text-sm text-muted underline underline-offset-4 hover:text-text'
        >
          목록 지우기
        </button>
      </div>
      <p className='mb-3 text-sm leading-6 text-muted break-keep'>
        이 브라우저에만 남습니다. 누르면 읽던 곳으로 갑니다.
      </p>
      <ul className='divide-y divide-border rounded-2xl border border-border'>
        {visits.map((visit) => (
          <li key={visit.chapter}>
            <Link
              href={hrefOf(visit)}
              className='flex flex-wrap items-baseline justify-between gap-x-4 px-5 py-3.5 hover:bg-primary/5 max-sm:px-4'
            >
              <span className='min-w-0 break-keep'>
                <span className='font-bold'>{visit.title}</span>
                {visit.heading && (
                  <span className='block text-sm leading-6 text-link'>{visit.heading.text}</span>
                )}
              </span>
              <time
                dateTime={new Date(visit.at).toISOString()}
                className='text-[13px] leading-6 text-muted'
              >
                {DATE.format(visit.at)}
              </time>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};
