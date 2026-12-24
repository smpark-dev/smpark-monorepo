export interface IQuizResult {
  // 마지막으로 푼 때(ISO 시각)
  at: string;
  // 처음부터 끝까지 풀었을 때의 칸 수와, 한 번에 맞힌 수
  total: number;
  first: number;
  // 아직 다시 볼 이름들
  missed: { id: string; answer: string }[];
}

const isMissed = (value: unknown): value is IQuizResult['missed'][number] => {
  const { id, answer } = (value ?? {}) as Record<string, unknown>;
  return typeof id === 'string' && typeof answer === 'string';
};

// 저장된 글을 결과로 되돌린다. 모양이 다르면 기록이 없는 것으로 본다
export const parseQuizResult = (value?: string): IQuizResult | null => {
  if (!value) return null;
  try {
    const { at, total, first, missed } = JSON.parse(value) ?? {};
    const isValid =
      typeof at === 'string' &&
      typeof total === 'number' &&
      typeof first === 'number' &&
      Array.isArray(missed) &&
      missed.every(isMissed);
    return isValid ? { at, total, first, missed } : null;
  } catch {
    return null;
  }
};
