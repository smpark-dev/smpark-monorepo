import Link from 'next/link';

import { IMPORTANCE } from '@/entities/study';
import { Eyebrow } from '@/shared/ui';
import { ReadingLayout } from '@/widgets/reading-layout';

import type { Chapter, Topic } from '@/entities/study';

// 꼭 나오는 질문이 있는 장에만 개수를 덧붙인다
const mustCount = (chapter: Chapter) => {
  const count = chapter.questions.filter((question) => question.must).length;

  return count > 0 ? ` · 꼭 나옴 ${count}개` : '';
};

const TopicPage = ({ topic }: { topic: Topic }) => {
  return (
    <ReadingLayout>
      <nav aria-label='현재 위치' className='text-sm text-muted'>
        <Link href='/topics' className='hover:text-link'>
          분야
        </Link>
        <span aria-hidden='true'> › </span>
        <span>{topic.title}</span>
      </nav>
      <Eyebrow className='mt-6'>topic · {topic.slug}</Eyebrow>
      <h1 className='text-3xl font-bold mt-2 mb-3 max-sm:text-2xl'>{topic.title}</h1>
      <p className='mb-3 leading-7 text-muted break-keep'>{topic.description}</p>
      <p className='mb-8 text-sm text-muted break-keep'>
        중요도: <strong className='text-text'>필수</strong>(면접 단골, 꼭 알아야 함) ·{' '}
        <strong className='text-text'>자주 나옴</strong> ·{' '}
        <strong className='text-text'>알아 두면 좋음</strong>. 바쁘면 필수부터 읽으세요.
      </p>
      <ol className='flex flex-col gap-4'>
        {topic.chapters.map((chapter) => (
          <li key={chapter.slug}>
            <Link
              href={`/topics/${topic.slug}/${chapter.slug}`}
              className='block border border-border rounded-2xl bg-surface-2/60 p-6 hover:border-primary'
            >
              <div className='mb-1 flex flex-wrap items-center gap-2'>
                <span className='font-inconsolata text-xs font-bold uppercase tracking-[0.25rem] text-link'>
                  chapter {String(chapter.order).padStart(2, '0')}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${IMPORTANCE[chapter.importance].className}`}
                >
                  {IMPORTANCE[chapter.importance].label}
                </span>
              </div>
              <h2 className='text-xl font-bold mb-2 break-keep'>{chapter.title}</h2>
              <p className='leading-7 text-body break-keep'>{chapter.summary}</p>
              <p className='mt-3 text-sm text-muted'>
                질문 {chapter.questions.length}개{mustCount(chapter)}
              </p>
            </Link>
          </li>
        ))}
      </ol>
    </ReadingLayout>
  );
};

export default TopicPage;
