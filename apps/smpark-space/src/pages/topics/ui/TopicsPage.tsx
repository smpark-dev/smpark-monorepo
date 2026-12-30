import Link from 'next/link';

import { Eyebrow } from '@/shared/ui';
import { ReadingLayout } from '@/widgets/reading-layout';
import { countQuestions, getTopics } from '@content/queries';

const TopicsPage = () => {
  const topics = getTopics();

  return (
    <ReadingLayout>
      <Eyebrow>study topics</Eyebrow>
      <h1 className='mt-3 mb-1 font-josefin text-5xl font-thin uppercase tracking-[0.5rem] max-sm:text-3xl max-sm:font-extralight max-sm:tracking-[0.3rem]'>
        Topics
      </h1>
      <p className='mb-2 text-xl font-bold'>분야</p>
      <p className='mb-8 leading-7 text-muted break-keep'>
        분야를 고르고, 챕터 노트를 읽은 뒤 단계별 질문에 직접 답해 보세요.
      </p>
      <Link
        href='/must'
        className='mb-8 block rounded-2xl border border-accent bg-surface-2/60 p-6 hover:border-primary'
      >
        <span className='block text-xl font-bold'>꼭 나오는 질문만 모아 보기</span>
        <span className='mt-2 block leading-7 text-body break-keep'>
          면접이 가깝다면 여기부터. 분야별 단골 질문과 꼬리 질문을 한곳에 모았습니다.
        </span>
      </Link>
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
      <p className='mt-8 text-sm text-muted break-keep'>분야마다 장은 계속 늘어납니다.</p>
    </ReadingLayout>
  );
};

export default TopicsPage;
