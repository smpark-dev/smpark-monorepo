'use client';

import { useReducer, useRef, useState } from 'react';

import { parseQuizResult, useChapterRecord } from '@/entities/record';

import { INITIAL_QUIZ, quizReducer, remainingNames, resultOf, stillMissed } from '../model/quiz';

import { QuizContext } from './QuizContext';

import type { IBlank, QuizAction } from '../model/quiz';
import type { IQuizResult } from '@/entities/record';

interface IPictureQuizProps {
  // 그림에서 이름을 가릴 수 있는 칸 모두
  blanks: IBlank[];
  children: React.ReactNode;
}

const PILL =
  'inline-flex min-h-11 items-center rounded-full border px-4 text-[15px] hover:border-primary';

// 장 그림을 감싸 "빈칸 채우기"를 켜고 끈다. 이름 보기는 칸을 골랐을 때만 화면 아래에 붙어 나온다.
export const PictureQuiz = ({ blanks, children }: IPictureQuizProps) => {
  // 이번에 풀 칸들. 풀지 않을 때는 null
  const [asked, setAsked] = useState<IBlank[] | null>(null);
  // 틀린 칸만 다시 풀 때, 그 전의 결과
  const [before, setBefore] = useState<IQuizResult>();
  const [saveFailed, setSaveFailed] = useState(false);
  const record = useChapterRecord('quiz');
  const [state, dispatch] = useReducer(quizReducer, INITIAL_QUIZ);
  const pictureRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const { selected, tried, filled, message } = state;
  const done = Object.keys(filled).length;
  const first = Object.values(filled).filter((item) => item.first).length;
  const playing = asked !== null;
  const names = (asked ?? blanks).map((blank) => blank.answer);
  const finished = playing && done === names.length;
  const last = parseQuizResult(record.value);
  const missed = stillMissed(blanks, last);

  // 키보드로 이어서 풀 수 있게, 채운 칸 다음의 빈칸으로 초점을 옮긴다
  const focusNext = () => {
    // 화면 폭에 맞지 않아 숨은 그림의 빈칸은 뺀다
    const blanks = [
      ...(pictureRef.current?.querySelectorAll<SVGGElement>('[data-blank]') ?? []),
    ].filter((blank) => blank.getClientRects().length > 0);
    const now = blanks.findIndex((blank) => blank.getAttribute('aria-pressed') === 'true');
    const next = blanks[now + 1] ?? blanks.find((_, index) => index !== now);
    (next ?? panelRef.current)?.focus({ preventScroll: true });
  };

  // 마지막 칸까지 채웠으면 결과를 저장한다
  const fill = (action: QuizAction) => {
    const next = quizReducer(state, action);
    dispatch(action);
    if (!asked || Object.keys(next.filled).length < asked.length) return;
    const result = resultOf(asked, next.filled, new Date().toISOString(), before);
    record.save(JSON.stringify(result)).catch(() => setSaveFailed(true));
  };

  const answer = (name: string) => {
    if (name === selected?.answer) focusNext();
    fill({ type: 'answer', name });
  };

  const reveal = () => {
    focusNext();
    fill({ type: 'reveal' });
  };

  const start = (target: IBlank[] | null, previous?: IQuizResult) => {
    dispatch({ type: 'reset' });
    setAsked(target);
    setBefore(previous);
    setSaveFailed(false);
  };

  return (
    <QuizContext
      value={{
        playing,
        isAsked: (id) => asked?.some((blank) => blank.id === id) ?? false,
        state,
        select: (blank) => {
          dispatch({ type: 'select', blank });
          panelRef.current?.focus({ preventScroll: true });
        },
      }}
    >
      <div className='mb-3 flex flex-wrap items-center justify-between gap-2'>
        <p className='text-sm leading-6 text-muted break-keep'>
          {playing ? '빈칸을 누르고 알맞은 이름을 고르세요.' : '다 읽었다면 이름을 떠올려 보세요.'}
        </p>
        <div className='flex flex-wrap gap-2'>
          {!playing && last && missed.length > 0 && (
            <button
              type='button'
              onClick={() => start(missed, last)}
              className={`${PILL} border-border`}
            >
              틀린 {missed.length}칸만 다시
            </button>
          )}
          <button
            type='button'
            aria-pressed={playing}
            onClick={() => start(playing ? null : blanks)}
            className={`${PILL} ${playing ? 'border-border' : 'border-primary bg-primary/15'}`}
          >
            {playing ? '그만하고 이름 보기' : '빈칸 채우기'}
          </button>
        </div>
      </div>
      {!playing && last && (
        <p className='mb-3 text-sm leading-6 text-muted break-keep'>
          지난 결과({new Date(last.at).toLocaleDateString('ko-KR')}): {last.total}칸 중 {last.first}
          칸을 한 번에 맞혔어요.
        </p>
      )}

      <div ref={pictureRef}>{children}</div>

      {playing && (
        <div
          ref={panelRef}
          tabIndex={-1}
          role='group'
          data-bottom-sheet
          aria-label='이름 고르기'
          onKeyDown={(event) => {
            if (event.key === 'Escape') dispatch({ type: 'close' });
          }}
          className='sticky bottom-2 z-10 mt-3 rounded-xl border border-border bg-surface p-3 shadow-[0_-6px_24px_rgba(0,0,0,0.25)] outline-hidden'
        >
          <div className='flex min-h-6 items-center justify-between gap-3 text-sm'>
            <p aria-live='polite' className='text-text break-keep'>
              {finished
                ? `다 채웠어요. ${names.length}칸 중 ${first}칸을 한 번에 맞혔어요.`
                : message || (selected ? '이 칸의 이름은?' : '빈칸을 눌러 보세요.')}
            </p>
            <span className='shrink-0 text-muted'>
              {done} / {names.length}
            </span>
          </div>
          {finished && first < names.length && (
            <p className='mt-1 text-sm leading-6 text-muted break-keep'>
              <span className='font-bold text-accent'>이 색의 이름</span>은 다시 볼 것입니다.
            </p>
          )}
          {saveFailed && (
            <p role='alert' className='mt-1 text-sm leading-6 text-muted break-keep'>
              결과를 저장하지 못했어요.
            </p>
          )}
          {selected && (
            <>
              <ul className='mt-3 flex max-h-[28vh] flex-wrap gap-2 overflow-y-auto'>
                {remainingNames(names, filled).map((name) => (
                  <li key={name}>
                    <button
                      type='button'
                      disabled={tried.includes(name)}
                      onClick={() => answer(name)}
                      className='min-h-11 rounded-lg border border-border bg-surface-2 px-3 text-[15px] text-text hover:border-primary disabled:line-through disabled:opacity-45'
                    >
                      {name}
                    </button>
                  </li>
                ))}
              </ul>
              <div className='mt-3 flex flex-wrap gap-2'>
                <button type='button' onClick={reveal} className={`${PILL} border-border`}>
                  모르겠어요, 정답 보기
                </button>
                <button
                  type='button'
                  onClick={() => dispatch({ type: 'close' })}
                  className={`${PILL} border-border`}
                >
                  닫기
                </button>
              </div>
            </>
          )}
          {!selected && done > 0 && (
            <button
              type='button'
              onClick={() => start(blanks)}
              className={`${PILL} mt-2 border-border`}
            >
              처음부터 다시
            </button>
          )}
        </div>
      )}
    </QuizContext>
  );
};
