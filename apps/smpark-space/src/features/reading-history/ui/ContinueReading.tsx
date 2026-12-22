'use client';

import Link from 'next/link';

import { hrefOf } from '../lib/history';
import { useVisits } from '../lib/visits';

// 홈에서 마지막으로 읽던 곳으로 가는 길. 저절로 옮기지 않고 고르게 한다
export const ContinueReading = () => {
  const last = useVisits()[0];
  if (!last) return null;

  return (
    <Link
      href={hrefOf(last)}
      className='mt-4 inline-flex min-h-11 max-w-full items-center gap-2 rounded-full border border-primary/60 bg-primary/10 px-5 py-1.5 text-[15px] hover:border-primary'
    >
      <span className='shrink-0 text-link'>이어서 읽기</span>
      <span className='truncate'>{last.title}</span>
    </Link>
  );
};
