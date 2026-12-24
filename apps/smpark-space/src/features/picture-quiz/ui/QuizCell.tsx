'use client';

import { useQuiz } from './QuizContext';

interface IBox {
  x: number;
  y: number;
  w: number;
  h: number;
}

interface IQuizCellProps {
  // 그림 안에서 칸을 가리키는 이름. 좁은 그림과 넓은 그림의 같은 칸은 이름도 같다
  id: string;
  // 가릴 이름과, 그 칸의 제목(빈칸을 말로 가리킬 때 쓴다)
  answer: string;
  title: string;
  // 칸 전체(손가락으로 누르기 쉽게 이름 자리보다 넓게 받는다)와 이름이 들어갈 자리
  cell: IBox;
  slot: IBox;
  // 원래 그림의 이름 글자
  children: React.ReactNode;
}

// 그림 속 이름 하나. 빈칸 채우기를 켜면 이름 대신 빈칸을 보여 준다.
export const QuizCell = ({ id, answer, title, cell, slot, children }: IQuizCellProps) => {
  const quiz = useQuiz();
  if (!quiz?.playing || !quiz.isAsked(id)) return <>{children}</>;

  const filled = quiz.state.filled[id];
  if (filled) {
    // 한 번에 맞힌 이름은 원래의 파란색, 다시 볼 이름은 강조색
    return <g className={filled.first ? undefined : '[&_text]:fill-accent'}>{children}</g>;
  }

  const selected = quiz.state.selected?.id === id;
  const select = (target: SVGGElement) => {
    quiz.select({ id, answer });
    // 이름 보기가 화면 아래를 덮으므로, 고른 칸을 화면 위쪽(4분의 1 높이)으로 옮긴다
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollBy({
      top: target.getBoundingClientRect().top - window.innerHeight / 4,
      behavior: calm ? 'auto' : 'smooth',
    });
  };

  return (
    <g
      role='button'
      tabIndex={0}
      data-blank
      aria-label={`빈칸: ${title}`}
      aria-pressed={selected}
      onClick={(event) => select(event.currentTarget)}
      onKeyDown={(event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        select(event.currentTarget);
      }}
      className='group cursor-pointer outline-hidden'
    >
      <rect x={cell.x} y={cell.y} width={cell.w} height={cell.h} fill='transparent' />
      <rect
        x={slot.x}
        y={slot.y}
        width={slot.w}
        height={slot.h}
        rx={5}
        strokeWidth={selected ? 2.2 : 1.3}
        strokeDasharray={selected ? undefined : '4 3'}
        className={`stroke-link group-hover:fill-primary/25 group-focus-visible:stroke-accent ${
          selected ? 'fill-primary/30' : 'fill-surface'
        }`}
      />
    </g>
  );
};
