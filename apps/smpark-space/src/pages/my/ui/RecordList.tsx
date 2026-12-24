'use client';

import Link from 'next/link';

import { useRecords } from '@/entities/record';
import { MoveRecords } from '@/features/move-records';

import { summarize } from '../lib/summarize';

import type { IChapterSummary, ITopicIndex } from '../lib/summarize';

const TEXT = 'leading-7 text-muted break-keep';
const LINK = 'text-link underline underline-offset-4 hover:text-text';

const ChapterCard = ({ topic, chapter }: { topic: string; chapter: IChapterSummary }) => {
  const { quiz } = chapter;
  return (
    <Link
      href={`/topics/${topic}/${chapter.slug}`}
      className='block rounded-2xl border border-border bg-surface-2/60 p-5 hover:border-primary'
    >
      <h3 className='text-lg font-bold break-keep'>
        {chapter.order}장. {chapter.title}
      </h3>
      <ul className='mt-1 flex flex-wrap gap-x-4 text-[15px] leading-7 text-body'>
        <li>
          답 {chapter.answers} / {chapter.questions}
        </li>
        {quiz && (
          <li>
            빈칸 {quiz.total}칸 중 {quiz.first}칸을 한 번에
          </li>
        )}
        {chapter.hasMemo && <li>메모 있음</li>}
      </ul>
      {quiz && quiz.missed.length > 0 && (
        <p className='mt-1 text-sm leading-6 text-muted break-keep'>
          다시 볼 이름: {quiz.missed.map((blank) => blank.answer).join(', ')}
        </p>
      )}
    </Link>
  );
};

export const RecordList = ({ topics }: { topics: ITopicIndex[] }) => {
  const account = useRecords();
  const { place, records, isError, refetch } = account;

  if (!records) {
    return isError ? (
      <p role='alert' className={TEXT}>
        기록을 불러오지 못했어요.{' '}
        <button type='button' onClick={() => refetch()} className={LINK}>
          다시 불러오기
        </button>
      </p>
    ) : (
      <p className={TEXT}>불러오는 중…</p>
    );
  }

  const groups = summarize(topics, records);

  return (
    <>
      <p className={TEXT}>
        {place === 'account'
          ? '로그인한 계정에 저장한 기록입니다. 다른 기기에서도 같은 방법으로 로그인하면 이어서 볼 수 있어요.'
          : '이 브라우저에 저장한 기록입니다. 방문 기록을 지우면 함께 사라지고, 다른 기기에서는 보이지 않아요.'}
      </p>
      <MoveRecords account={account} />
      {groups.length === 0 && (
        <p className={`mt-8 ${TEXT}`}>
          아직 기록이 없어요.{' '}
          <Link href='/topics' className={LINK}>
            분야에서 장을 골라
          </Link>{' '}
          질문에 답을 써 보세요.
        </p>
      )}
      {groups.map((topic) => (
        <section key={topic.slug} aria-label={topic.title} className='mt-10'>
          <h2 className='mb-3 text-xl font-bold'>{topic.title}</h2>
          <ul className='flex flex-col gap-3'>
            {topic.chapters.map((chapter) => (
              <li key={chapter.slug}>
                <ChapterCard topic={topic.slug} chapter={chapter} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
};
