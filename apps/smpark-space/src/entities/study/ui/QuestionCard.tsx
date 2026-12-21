'use client';

import { useState } from 'react';

import { levelLabel } from '../lib/levels';

import type { Question, QuestionLevel } from '../model/types';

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
  const [myAnswer, setMyAnswer] = useState('');
  const [copied, setCopied] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const answerId = `${question.id}-answer`;
  const modelAnswerId = `${question.id}-model-answer`;

  const copyPrompt = async () => {
    await navigator.clipboard.writeText(buildReviewPrompt(question, myAnswer));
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
        {question.frequent && (
          <span className='rounded-full bg-accent/15 px-3 py-0.5 font-bold text-accent'>
            자주 나옴
          </span>
        )}
      </div>
      <h3 className='text-xl font-bold leading-8 break-keep'>{question.question}</h3>

      <label htmlFor={answerId} className='mt-4 block text-sm text-muted'>
        내 답 써 보기 <span className='text-muted/80'>(저장은 로그인 기능과 함께 추가돼요)</span>
      </label>
      <textarea
        id={answerId}
        rows={4}
        value={myAnswer}
        onChange={(event) => setMyAnswer(event.target.value)}
        placeholder='위 내용을 떠올리며 내 말로 써 보세요'
        className='mt-2 w-full resize-y rounded-xl border border-border bg-bg/60 px-4 py-3 text-[15px] leading-7 text-text placeholder:text-muted/70'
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

          {question.myProject && (
            <div>
              <p className='mb-1 text-sm font-bold text-muted'>내 프로젝트에서는</p>
              <p className='leading-7 text-body break-keep'>{question.myProject}</p>
            </div>
          )}

          {question.followUps && question.followUps.length > 0 && (
            <div>
              <p className='mb-1 text-sm font-bold text-muted'>꼬리 질문</p>
              <ul className='list-disc pl-6 leading-8'>
                {question.followUps.map((id) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      className='text-link underline underline-offset-4 hover:text-accent'
                    >
                      {followUpTitles[id]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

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
                      className='text-link underline underline-offset-4 hover:text-accent'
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
