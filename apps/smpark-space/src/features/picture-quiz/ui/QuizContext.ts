'use client';

import { createContext, useContext } from 'react';

import type { IBlank, IQuizState } from '../model/quiz';

interface IQuizContext {
  playing: boolean;
  // 이번에 풀 칸인지. 틀린 칸만 다시 풀 때 나머지는 이름을 보여 준다
  isAsked: (id: string) => boolean;
  state: IQuizState;
  select: (blank: IBlank) => void;
}

export const QuizContext = createContext<IQuizContext | null>(null);

export const useQuiz = () => useContext(QuizContext);
