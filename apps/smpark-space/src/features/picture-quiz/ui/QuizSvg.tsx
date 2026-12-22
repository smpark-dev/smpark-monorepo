'use client';

import { useQuiz } from './QuizContext';

interface IQuizSvgProps {
  viewBox: string;
  // 그림을 말로 설명한 문장(화면 읽기 프로그램용). 정답이 들어 있다
  label: string;
  className: string;
  children: React.ReactNode;
}

// 평소에는 그림 하나로, 빈칸을 채울 때는 누를 수 있는 칸의 묶음으로 읽히게 한다
export const QuizSvg = ({ viewBox, label, className, children }: IQuizSvgProps) => {
  const playing = useQuiz()?.playing;
  return (
    <svg
      viewBox={viewBox}
      role={playing ? 'group' : 'img'}
      aria-label={playing ? '빈칸을 채우는 그림' : label}
      className={className}
    >
      {children}
    </svg>
  );
};
