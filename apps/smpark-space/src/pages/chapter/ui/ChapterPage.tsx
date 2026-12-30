import Link from 'next/link';

import { ChapterRecordsProvider } from '@/entities/record';
import { IMPORTANCE, LEVELS } from '@/entities/study';
import { QuestionCard } from '@/features/answer-question';
import { MoveChapterRecords } from '@/features/move-records';
import { ChapterProjectNotes } from '@/features/project-notes';
import { TrackReading } from '@/features/reading-history';
import { ChapterMemo } from '@/features/write-memo';
import { Eyebrow } from '@/shared/ui';
import { ReadingLayout } from '@/widgets/reading-layout';

import { ChapterNav } from './ChapterNav';
import { ChapterToc } from './ChapterToc';

import type { Chapter, Topic } from '@/entities/study';

const ARTICLE_ID = 'chapter-note';
const QUESTIONS = { id: 'questions', text: '확인 질문' };

const ChapterPage = ({ topic, chapter }: { topic: Topic; chapter: Chapter }) => {
  const { Note } = chapter;
  // 꼬리 질문 링크에 질문 문장을 보여 주기 위한 표
  const titles = Object.fromEntries(chapter.questions.map((item) => [item.id, item.question]));
  // 단계 순서(기초 → 실무 → 심화)대로 번호를 매긴다
  const ordered = LEVELS.flatMap((level) =>
    chapter.questions.filter((item) => item.level === level.value),
  );

  return (
    <ReadingLayout aside={<ChapterToc articleId={ARTICLE_ID} extra={QUESTIONS} />}>
      <TrackReading
        chapter={`${topic.slug}/${chapter.slug}`}
        title={`${topic.title} ${chapter.order}장. ${chapter.title}`}
      />
      <nav aria-label='현재 위치' className='text-sm text-muted'>
        <Link href='/topics' className='hover:text-link'>
          분야
        </Link>
        <span aria-hidden='true'> › </span>
        <Link href={`/topics/${topic.slug}`} className='hover:text-link'>
          {topic.title}
        </Link>
        <span aria-hidden='true'> › </span>
        <span>{chapter.order}장</span>
      </nav>
      <div className='mt-6 flex flex-wrap items-center gap-3'>
        <Eyebrow>
          {topic.slug} · chapter {String(chapter.order).padStart(2, '0')}
        </Eyebrow>
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${IMPORTANCE[chapter.importance].className}`}
        >
          {IMPORTANCE[chapter.importance].label}
        </span>
      </div>
      <h1 className='mt-2 mb-2 text-[38px] font-bold leading-tight break-keep max-sm:text-[28px]'>
        {chapter.title}
      </h1>
      <p className='text-[17px] text-muted break-keep'>{chapter.summary}</p>

      <section aria-label='이 장을 읽으면' className='mt-8 rounded-xl bg-surface-2 px-6 py-5'>
        <p className='mb-2 text-sm font-bold text-text'>이 장을 읽으면</p>
        <ul className='list-disc pl-5 text-base leading-8 text-body'>
          {chapter.goals.map((goal) => (
            <li key={goal} className='break-keep'>
              {goal}
            </li>
          ))}
        </ul>
        <p className='mt-2 text-sm text-muted'>
          읽는 시간 약 {chapter.minutes}분 · 미리 알아야 할 것: {chapter.prerequisites ?? '없음'}
        </p>
      </section>

      <ChapterRecordsProvider topic={topic.slug} chapter={chapter.slug}>
        <article id={ARTICLE_ID}>
          <Note />
        </article>

        <ChapterMemo />

        <section aria-labelledby={QUESTIONS.id} className='mt-16'>
          <Eyebrow>questions</Eyebrow>
          <h2 id={QUESTIONS.id} className='scroll-mt-24 mt-2 mb-2 text-[26px] font-bold'>
            {QUESTIONS.text}
          </h2>
          <p className='mb-6 leading-7 text-muted break-keep'>
            먼저 내 말로 답해 보고, 모범 답안과 비교하세요. 막히면 위 노트로 돌아가도 괜찮아요.
            바쁘면 <strong className='text-text'>꼭 나옴</strong>과 그 꼬리 질문부터 답해 보세요.
          </p>
          <MoveChapterRecords />
          <div className='flex flex-col gap-4'>
            {ordered.map((question, index) => (
              <QuestionCard
                key={question.id}
                question={question}
                number={index + 1}
                followUpTitles={titles}
              />
            ))}
          </div>
        </section>
      </ChapterRecordsProvider>

      <ChapterProjectNotes topic={topic.slug} chapter={chapter.slug} />

      <ChapterNav topic={topic} chapter={chapter} />
    </ReadingLayout>
  );
};

export default ChapterPage;
