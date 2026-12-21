import Link from 'next/link';

import { LEVELS, QuestionCard } from '@/entities/study';
import { ReadingLayout } from '@/widgets/reading-layout';

import type { Chapter, Topic } from '@/entities/study';

const ChapterPage = ({ topic, chapter }: { topic: Topic; chapter: Chapter }) => {
  const { Note } = chapter;
  // 꼬리 질문 링크에 질문 문장을 보여 주기 위한 표
  const titles = Object.fromEntries(chapter.questions.map((item) => [item.id, item.question]));

  return (
    <ReadingLayout>
      <nav aria-label='현재 위치' className='mt-2 text-sm text-line'>
        <Link href='/topics' className='hover:text-secondary'>
          분야
        </Link>
        <span aria-hidden='true'> › </span>
        <Link href={`/topics/${topic.slug}`} className='hover:text-secondary'>
          {topic.title}
        </Link>
        <span aria-hidden='true'> › </span>
        <span>{chapter.order}장</span>
      </nav>
      <h1 className='text-3xl font-bold mt-3 mb-3 break-keep max-sm:text-2xl'>{chapter.title}</h1>
      <p className='leading-7 text-line break-keep'>{chapter.summary}</p>

      <article>
        <Note />
      </article>

      <section aria-labelledby='questions' className='mt-16'>
        <h2 id='questions' className='text-2xl font-bold mb-2'>
          질문
        </h2>
        <p className='mb-6 leading-7 text-line break-keep'>
          먼저 내 말로 답해 본 뒤, 모범 답안을 펼쳐 비교해 보세요.
        </p>
        {LEVELS.map((level) => {
          const questions = chapter.questions.filter((item) => item.level === level.value);
          if (questions.length === 0) return null;

          return (
            <div key={level.value} className='mb-10'>
              <h3 className='text-lg font-bold mb-4 text-line'>{level.label}</h3>
              <div className='flex flex-col gap-4'>
                {questions.map((question) => (
                  <QuestionCard key={question.id} question={question} followUpTitles={titles} />
                ))}
              </div>
            </div>
          );
        })}
      </section>
    </ReadingLayout>
  );
};

export default ChapterPage;
