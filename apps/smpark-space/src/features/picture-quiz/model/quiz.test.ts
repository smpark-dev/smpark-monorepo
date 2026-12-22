import { INITIAL_QUIZ, quizReducer, remainingNames } from './quiz';

import type { IQuizState, QuizAction } from './quiz';

const XSS = { id: 'a', answer: 'XSS' };
const CSRF = { id: 'b', answer: 'CSRF' };
const run = (...actions: QuizAction[]): IQuizState => actions.reduce(quizReducer, INITIAL_QUIZ);

describe('그림 빈칸 채우기', () => {
  it('맞히면 칸이 채워지고 고른 칸이 풀린다', () => {
    const state = run({ type: 'select', blank: XSS }, { type: 'answer', name: 'XSS' });

    expect(state.filled).toEqual({ a: { answer: 'XSS', first: true } });
    expect(state.selected).toBeNull();
  });

  it('틀리면 칸은 비어 있고, 나중에 맞혀도 한 번에 맞힌 것으로 치지 않는다', () => {
    const wrong = run({ type: 'select', blank: XSS }, { type: 'answer', name: 'CSRF' });
    expect(wrong.filled).toEqual({});
    expect(wrong.tried).toEqual(['CSRF']);

    // 같은 칸을 다시 눌러도 틀린 기록은 남는다
    const again = quizReducer(wrong, { type: 'select', blank: XSS });
    const right = quizReducer(again, { type: 'answer', name: 'XSS' });
    expect(right.filled.a.first).toBe(false);
  });

  it('정답을 보면 채워지지만 한 번에 맞힌 것으로 치지 않는다', () => {
    const state = run({ type: 'select', blank: XSS }, { type: 'reveal' });

    expect(state.filled.a).toEqual({ answer: 'XSS', first: false });
  });

  it('칸을 고르지 않고 이름을 누르거나, 채운 칸을 누르면 아무 일도 없다', () => {
    expect(run({ type: 'answer', name: 'XSS' })).toEqual(INITIAL_QUIZ);

    const done = run({ type: 'select', blank: XSS }, { type: 'answer', name: 'XSS' });
    expect(quizReducer(done, { type: 'select', blank: XSS })).toBe(done);
  });

  it('같은 이름은 쓰인 칸을 모두 채워야 보기에서 빠진다', () => {
    const names = ['XSS', '쿠키', 'XSS', 'CSRF'];
    expect([...remainingNames(names, {})].sort()).toEqual(['CSRF', 'XSS', '쿠키']);

    const one = { a: { answer: 'XSS', first: true } };
    expect(remainingNames(names, one)).toContain('XSS');
    expect(remainingNames(names, { ...one, c: { answer: 'XSS', first: true } })).not.toContain(
      'XSS',
    );
  });

  it('처음부터를 누르면 모두 비워진다', () => {
    const state = run({ type: 'select', blank: CSRF }, { type: 'reveal' }, { type: 'reset' });

    expect(state).toEqual(INITIAL_QUIZ);
  });
});
