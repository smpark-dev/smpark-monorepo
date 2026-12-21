import type { QuestionLevel } from '../model/types';

export const LEVELS: { value: QuestionLevel; label: string }[] = [
  { value: 'basic', label: '기초' },
  { value: 'practical', label: '실무' },
  { value: 'advanced', label: '심화' },
];

export const levelLabel = (level: QuestionLevel) =>
  LEVELS.find((item) => item.value === level)?.label ?? level;
