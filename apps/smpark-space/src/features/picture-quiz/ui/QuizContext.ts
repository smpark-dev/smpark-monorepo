'use client';

import { createContext, useContext } from 'react';

import type { IBlank, IQuizState } from '../model/quiz';

interface IQuizContext {
  playing: boolean;
  state: IQuizState;
  select: (blank: IBlank) => void;
}

export const QuizContext = createContext<IQuizContext | null>(null);

export const useQuiz = () => useContext(QuizContext);
