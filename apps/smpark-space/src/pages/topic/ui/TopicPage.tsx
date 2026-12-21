import Link from 'next/link';

import { ReadingLayout } from '@/widgets/reading-layout';

import type { Topic } from '@/entities/study';

const TopicPage = ({ topic }: { topic: Topic }) => {
  return (
    <ReadingLayout>
      <nav aria-label='현재 위치' className='text-sm text-muted'>
        <Link href='/topics' className='hover:text-accent'>
          분야
        </Link>
        <span aria-hidden='true'> › </span>
        <span>{topic.title}</span>
      </nav>
      <h1 className='text-3xl font-bold mt-3 mb-3 max-sm:text-2xl'>{topic.title}</h1>
      <p className='mb-8 leading-7 text-muted break-keep'>{topic.description}</p>
      <ol className='flex flex-col gap-4'>
        {topic.chapters.map((chapter) => (
          <li key={chapter.slug}>
            <Link
              href={`/topics/${topic.slug}/${chapter.slug}`}
              className='block border border-border rounded-2xl bg-surface-2/60 p-6 hover:border-primary'
            >
              <p className='text-sm text-muted mb-1'>{chapter.order}장</p>
              <h2 className='text-xl font-bold mb-2 break-keep'>{chapter.title}</h2>
              <p className='leading-7 text-body break-keep'>{chapter.summary}</p>
              <p className='mt-3 text-sm text-muted'>질문 {chapter.questions.length}개</p>
            </Link>
          </li>
        ))}
      </ol>
    </ReadingLayout>
  );
};

export default TopicPage;
