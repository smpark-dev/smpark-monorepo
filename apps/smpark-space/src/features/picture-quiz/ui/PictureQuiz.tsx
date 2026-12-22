'use client';

import { useReducer, useRef, useState } from 'react';

import { INITIAL_QUIZ, quizReducer, remainingNames } from '../model/quiz';

import { QuizContext } from './QuizContext';

interface IPictureQuizProps {
  // 그림에 나오는 이름 모두(칸 수만큼, 겹쳐도 그대로)
  names: string[];
  children: React.ReactNode;
}

const PILL =
  'inline-flex min-h-11 items-center rounded-full border px-4 text-[15px] hover:border-primary';

// 장 그림을 감싸 "빈칸 채우기"를 켜고 끈다. 이름 보기는 칸을 골랐을 때만 화면 아래에 붙어 나온다.
export const PictureQuiz = ({ names, children }: IPictureQuizProps) => {
  const [playing, setPlaying] = useState(false);
  const [state, dispatch] = useReducer(quizReducer, INITIAL_QUIZ);
  const pictureRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const { selected, tried, filled, message } = state;
  const done = Object.keys(filled).length;
  const first = Object.values(filled).filter((item) => item.first).length;
  const finished = done === names.length;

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

  const answer = (name: string) => {
    if (name === selected?.answer) focusNext();
    dispatch({ type: 'answer', name });
  };

  const reveal = () => {
    focusNext();
    dispatch({ type: 'reveal' });
  };

  const toggle = () => {
    dispatch({ type: 'reset' });
    setPlaying((prev) => !prev);
  };

  return (
    <QuizContext
      value={{
        playing,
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
        <button
          type='button'
          aria-pressed={playing}
          onClick={toggle}
          className={`${PILL} ${playing ? 'border-border' : 'border-primary bg-primary/15'}`}
        >
          {playing ? '그만하고 이름 보기' : '빈칸 채우기'}
        </button>
      </div>

      <div ref={pictureRef}>{children}</div>

      {playing && (
        <div
          ref={panelRef}
          tabIndex={-1}
          role='group'
          aria-label='이름 고르기'
          onKeyDown={(event) => {
            if (event.key === 'Escape') dispatch({ type: 'close' });
          }}
          className='sticky bottom-2 z-10 mt-3 rounded-xl border border-border bg-surface p-3 shadow-[0_-6px_24px_rgba(0,0,0,0.25)] outline-none'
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
              onClick={() => dispatch({ type: 'reset' })}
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
