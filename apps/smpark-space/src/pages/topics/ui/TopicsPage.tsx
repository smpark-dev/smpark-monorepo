import Link from 'next/link';

import { countQuestions, getTopics } from '@/entities/study';
import { ReadingLayout } from '@/widgets/reading-layout';

const TopicsPage = () => {
  const topics = getTopics();

  return (
    <ReadingLayout>
      <h1 className='font-josefin text-4xl font-light tracking-[0.15rem] mb-3 max-sm:text-3xl'>
        분야
      </h1>
      <p className='mb-8 leading-7 text-muted break-keep'>
        분야를 고르고, 챕터 노트를 읽은 뒤 단계별 질문에 직접 답해 보세요.
      </p>
      <ul className='flex flex-col gap-4'>
        {topics.map((topic) => (
          <li key={topic.slug}>
            <Link
              href={`/topics/${topic.slug}`}
              className='block border border-border rounded-2xl bg-surface-2/60 p-6 hover:border-primary'
            >
              <h2 className='text-xl font-bold mb-2'>{topic.title}</h2>
              <p className='leading-7 text-body break-keep'>{topic.description}</p>
              <p className='mt-3 text-sm text-muted'>
                챕터 {topic.chapters.length}개 · 질문 {countQuestions(topic)}개
              </p>
            </Link>
          </li>
        ))}
      </ul>
      <p className='mt-8 text-sm text-muted break-keep'>
        운영체제, JavaScript, 프론트엔드, 백엔드는 차례로 추가됩니다.
      </p>
    </ReadingLayout>
  );
};

export default TopicsPage;
