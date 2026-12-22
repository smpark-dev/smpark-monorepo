import type { IQuizResult } from '@/entities/record';

// 빈칸 채우기의 규칙. 화면과 떼어 두어 따로 검사한다.
export interface IBlank {
  // 칸마다 다른 값
  id: string;
  // 정답(가려진 이름)
  answer: string;
}

export interface IQuizState {
  // 지금 고른 칸
  selected: IBlank | null;
  // 고른 칸에서 이미 틀린 이름들
  tried: string[];
  // 채운 칸. first는 틀리거나 정답을 보지 않고 한 번에 맞혔는지
  filled: Record<string, { answer: string; first: boolean }>;
  // 마지막으로 고른 이름이 어땠는지 알려 주는 말
  message: string;
}

export type QuizAction =
  | { type: 'select'; blank: IBlank }
  | { type: 'close' }
  | { type: 'answer'; name: string }
  | { type: 'reveal' }
  | { type: 'reset' };

export const INITIAL_QUIZ: IQuizState = { selected: null, tried: [], filled: {}, message: '' };

const fill = (state: IQuizState, blank: IBlank, first: boolean, message: string): IQuizState => ({
  selected: null,
  tried: [],
  filled: { ...state.filled, [blank.id]: { answer: blank.answer, first } },
  message,
});

export const quizReducer = (state: IQuizState, action: QuizAction): IQuizState => {
  const { selected } = state;
  switch (action.type) {
    case 'select':
      // 이미 채운 칸이나 지금 고른 칸을 다시 눌러도 그대로 둔다(틀린 기록이 지워지지 않게)
      if (state.filled[action.blank.id] || selected?.id === action.blank.id) return state;
      return { ...state, selected: action.blank, tried: [], message: '' };
    case 'close':
      return { ...state, selected: null, tried: [], message: '' };
    case 'answer':
      if (!selected || state.tried.includes(action.name)) return state;
      if (action.name === selected.answer) {
        return fill(state, selected, state.tried.length === 0, `맞았어요: ${selected.answer}`);
      }
      return {
        ...state,
        tried: [...state.tried, action.name],
        message: `${action.name}은(는) 이 칸이 아니에요`,
      };
    case 'reveal':
      if (!selected) return state;
      return fill(state, selected, false, `정답: ${selected.answer}`);
    case 'reset':
      return INITIAL_QUIZ;
    default:
      return state;
  }
};

// 아직 쓸 곳이 남은 이름들. 같은 이름이 여러 칸에 있으면 모두 채울 때까지 남긴다.
// 그림의 순서가 드러나지 않게 가나다순으로 준다.
export const remainingNames = (names: string[], filled: IQuizState['filled']): string[] => {
  const used = Object.values(filled).map((item) => item.answer);
  const countIn = (list: string[], name: string) => list.filter((item) => item === name).length;
  return [...new Set(names)]
    .filter((name) => countIn(used, name) < countIn(names, name))
    .sort((a, b) => a.localeCompare(b, 'ko'));
};

const missedIn = (blanks: IBlank[], filled: IQuizState['filled']): IBlank[] =>
  blanks.filter(({ id }) => !filled[id]?.first).map(({ id, answer }) => ({ id, answer }));

// 다 푼 결과. 틀린 칸만 다시 풀었으면(before가 있으면) 처음 점수는 두고 다시 볼 이름만 줄인다
export const resultOf = (
  blanks: IBlank[],
  filled: IQuizState['filled'],
  at: string,
  before?: IQuizResult,
): IQuizResult => {
  const missed = missedIn(blanks, filled);
  return before
    ? { ...before, at, missed }
    : { at, total: blanks.length, first: blanks.length - missed.length, missed };
};

// 지난번에 틀린 칸 가운데 지금 그림에도 그대로 있는 것. 그림이 바뀌면 없어진 칸은 뺀다
export const stillMissed = (blanks: IBlank[], result: IQuizResult | null): IBlank[] =>
  blanks.filter((blank) =>
    result?.missed.some((missed) => missed.id === blank.id && missed.answer === blank.answer),
  );
