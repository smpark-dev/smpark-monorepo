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
