import Link from 'next/link';

import type { Chapter, Topic } from '@/entities/study';

const NeighborLink = ({
  topic,
  chapter,
  label,
  className = '',
}: {
  topic: Topic;
  chapter: Chapter;
  label: string;
  className?: string;
}) => (
  <Link
    href={`/topics/${topic.slug}/${chapter.slug}`}
    className={`block rounded-xl border border-border bg-surface-2/60 p-5 hover:border-primary ${className}`}
  >
    <span className='block text-sm text-muted'>{label}</span>
    <span className='mt-1 block font-bold break-keep'>
      {chapter.order}장. {chapter.title}
    </span>
  </Link>
);

// 장을 다 읽은 자리에서 앞뒤 장이나 목록으로 간다. 맨 위까지 되돌아가지 않아도 되게 한다
export const ChapterNav = ({ topic, chapter }: { topic: Topic; chapter: Chapter }) => {
  const index = topic.chapters.findIndex((item) => item.slug === chapter.slug);
  const previous = topic.chapters[index - 1];
  const next = topic.chapters[index + 1];

  return (
    <nav aria-label='다른 장으로' className='mt-16 border-t border-border pt-8'>
      <div className='grid grid-cols-2 gap-4 max-sm:grid-cols-1'>
        {previous && <NeighborLink topic={topic} chapter={previous} label='← 이전 장' />}
        {next && (
          <NeighborLink
            topic={topic}
            chapter={next}
            label='다음 장 →'
            className='col-start-2 text-right max-sm:col-start-1'
          />
        )}
      </div>
      <p className='mt-6 text-center'>
        <Link
          href={`/topics/${topic.slug}`}
          className='inline-flex min-h-11 items-center px-4 text-link underline underline-offset-4 hover:text-text'
        >
          {topic.title} 목록으로
        </Link>
      </p>
    </nav>
  );
};
