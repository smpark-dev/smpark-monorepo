'use client';

import { RecordField, useChapterRecords } from '@/entities/record';
import { Eyebrow } from '@/shared/ui';

// 로그인한 사람만 볼 수 있는 이 장의 메모. 계정에 저장할 수 있을 때만 보인다.
export const ChapterMemo = () => {
  const { place } = useChapterRecords();
  if (place !== 'account') return null;

  return (
    <section aria-labelledby='memo-title' className='mt-16'>
      <Eyebrow>my note</Eyebrow>
      <h2 id='memo-title' className='scroll-mt-24 mt-2 mb-2 text-[26px] font-bold'>
        내 메모
      </h2>
      <p className='leading-7 text-muted break-keep'>
        이 장을 내 경험과 이어 적어 보세요. 로그인한 나에게만 보입니다.
      </p>
      <RecordField
        id='chapter-memo'
        item='memo'
        label='메모'
        placeholder='예: 내가 만든 서비스에서는 이 부분을 이렇게 했다'
        rows={8}
        maxLength={20000}
      />
    </section>
  );
};
