'use client';

import { useState } from 'react';

import { RecordField, useChapterRecord } from '@/entities/record';
import { levelLabel } from '@/entities/study';

import type { Question, QuestionLevel } from '@/entities/study';

interface IQuestionCardProps {
  question: Question;
  // 챕터 안에서의 번호(Q1, Q2 …)
  number: number;
  // 꼬리 질문 id → 질문 문장(같은 챕터 안에서 찾아 넘긴다)
  followUpTitles: Record<string, string>;
}

const LEVEL_CLASS: Record<QuestionLevel, string> = {
  basic: 'bg-level-basic text-white',
  practical: 'bg-level-practical text-[#1a1a1a]',
  advanced: 'bg-level-advanced text-white',
};

// AI에게 붙여 넣을 검증 요청문
const buildReviewPrompt = (question: Question, myAnswer: string) =>
  [
    `면접 질문: ${question.question}`,
    `꼭 들어가야 할 핵심 키워드: ${question.keywords.join(', ')}`,
    `내 답: ${myAnswer.trim() || '(아직 안 씀)'}`,
    '',
    '면접관 입장에서 내 답을 검토해 주세요. 빠진 개념, 틀린 설명, 더 알아듣기 쉽게 말하는 방법을 알려 주세요.',
  ].join('\n');

// 질문 하나: 내 답 써 보기 → 모범 답안 펼쳐 비교 → AI 검증용 복사
export const QuestionCard = ({ question, number, followUpTitles }: IQuestionCardProps) => {
  const item = `answer:${question.id}` as const;
  const { value: saved = '' } = useChapterRecord(item);
  // 아직 저장되지 않은, 방금 쓴 글
  const [typed, setTyped] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const answerId = `${question.id}-answer`;
  const modelAnswerId = `${question.id}-model-answer`;

  const copyPrompt = async () => {
    await navigator.clipboard.writeText(buildReviewPrompt(question, typed ?? saved));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <article
      id={question.id}
      className='scroll-mt-24 rounded-2xl border border-border bg-surface p-6 max-sm:p-4'
    >
      <div className='mb-3 flex flex-wrap items-center gap-2 text-[13px]'>
        <span className='font-josefin text-[15px] text-muted'>Q{number}</span>
        <span className={`rounded-full px-3 py-0.5 font-bold ${LEVEL_CLASS[question.level]}`}>
          {levelLabel(question.level)}
        </span>
        {question.must ? (
          <span className='rounded-full bg-accent px-3 py-0.5 font-bold text-bg'>꼭 나옴</span>
        ) : (
          question.frequent && (
            <span className='rounded-full bg-accent/15 px-3 py-0.5 font-bold text-accent'>
              자주 나옴
            </span>
          )
        )}
      </div>
      <h3 className='text-xl font-bold leading-8 break-keep'>{question.question}</h3>

      {question.followUps && question.followUps.length > 0 && (
        <div className='mt-4'>
          <p className={`text-sm font-bold ${question.must ? 'text-accent' : 'text-muted'}`}>
            꼬리 질문
          </p>
          <ul className='list-disc pl-5 leading-7 text-body'>
            {question.followUps.map((id) => (
              <li key={id} className='py-1 break-keep'>
                <a
                  href={`#${id}`}
                  className='underline decoration-muted/50 underline-offset-4 hover:text-link'
                >
                  {followUpTitles[id]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <RecordField
        id={answerId}
        item={item}
        label='내 답 써 보기'
        placeholder='위 내용을 떠올리며 내 말로 써 보세요'
        rows={4}
        maxLength={5000}
        onChange={setTyped}
      />

      <div className='mt-3 flex flex-wrap gap-2'>
        <button
          type='button'
          aria-expanded={showAnswer}
          aria-controls={modelAnswerId}
          onClick={() => setShowAnswer((prev) => !prev)}
          className='inline-flex min-h-11 items-center rounded-full border border-primary bg-primary/15 px-5 text-[15px] hover:bg-primary/25'
        >
          {showAnswer ? '모범 답안 접기' : '모범 답안 보기'}
        </button>
        <button
          type='button'
          onClick={copyPrompt}
          className='inline-flex min-h-11 items-center rounded-full border border-border px-5 text-[15px] hover:border-primary'
        >
          {copied ? '복사했어요. AI 채팅에 붙여 넣으세요' : 'AI 검증용으로 복사'}
        </button>
      </div>

      {showAnswer && (
        <div id={modelAnswerId} className='mt-5 flex flex-col gap-5 border-t border-border pt-5'>
          <div>
            {question.answer.split('\n\n').map((paragraph) => (
              <p
                key={paragraph.slice(0, 24)}
                className='my-3 text-base leading-8 text-body break-keep'
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div>
            <p className='mb-2 text-sm font-bold text-muted'>핵심 키워드 — 내 답에 들어 있었나?</p>
            <ul className='flex flex-wrap gap-2'>
              {question.keywords.map((keyword) => (
                <li key={keyword} className='rounded-md bg-primary/15 px-2.5 py-1 text-sm'>
                  {keyword}
                </li>
              ))}
            </ul>
          </div>

          {question.sources && question.sources.length > 0 && (
            <div>
              <p className='mb-1 text-sm font-bold text-muted'>근거</p>
              <ul className='list-disc pl-6 text-sm leading-7'>
                {question.sources.map((source) => (
                  <li key={source.url}>
                    <a
                      href={source.url}
                      target='_blank'
                      rel='noreferrer'
                      className='text-link underline underline-offset-4 hover:text-text'
                    >
                      {source.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </article>
  );
};
