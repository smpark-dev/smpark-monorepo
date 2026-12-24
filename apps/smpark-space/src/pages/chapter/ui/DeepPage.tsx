import Link from 'next/link';

import { TrackReading } from '@/features/reading-history';
import { Eyebrow } from '@/shared/ui';
import { ReadingLayout } from '@/widgets/reading-layout';

import { ChapterToc } from './ChapterToc';

import type { Chapter, ChapterDeep, Topic } from '@/entities/study';

const ARTICLE_ID = 'chapter-deep';

interface IDeepPageProps {
  topic: Topic;
  chapter: Chapter;
  deep: ChapterDeep;
}

// 장의 "원리 파고들기". 쉬운 설명 뒤에서 실제로 오가는 것(패킷, 코드, 측정값)을 보여 준다
export const DeepPage = ({ topic, chapter, deep }: IDeepPageProps) => {
  const chapterHref = `/topics/${topic.slug}/${chapter.slug}`;

  return (
    <ReadingLayout aside={<ChapterToc articleId={ARTICLE_ID} />}>
      <TrackReading
        chapter={`${topic.slug}/${chapter.slug}/deep`}
        title={`${topic.title} ${chapter.order}장 원리 파고들기. ${chapter.title}`}
      />
      <nav aria-label='현재 위치' className='text-sm text-muted'>
        <Link href={`/topics/${topic.slug}`} className='hover:text-link'>
          {topic.title}
        </Link>
        <span aria-hidden='true'> › </span>
        <Link href={chapterHref} className='hover:text-link'>
          {chapter.order}장
        </Link>
        <span aria-hidden='true'> › </span>
        <span>원리 파고들기</span>
      </nav>
      <div className='mt-6'>
        <Eyebrow>deep dive</Eyebrow>
      </div>
      <h1 className='mt-2 mb-2 text-[38px] font-bold leading-tight break-keep max-sm:text-[28px]'>
        {chapter.title}, 원리 파고들기
      </h1>
      <p className='text-[17px] leading-8 text-muted break-keep'>{deep.summary}</p>
      <p className='mt-2 text-sm text-muted'>
        읽는 시간 약 {deep.minutes}분 · 먼저 읽을 것:{' '}
        <Link href={chapterHref} className='text-link underline underline-offset-4'>
          {chapter.order}장. {chapter.title}
        </Link>
      </p>
      <article id={ARTICLE_ID}>
        <deep.Note />
      </article>
      <p className='mt-14'>
        <Link href={chapterHref} className='text-link underline underline-offset-4'>
          {chapter.order}장으로 돌아가기
        </Link>
      </p>
    </ReadingLayout>
  );
};
