import type { ChapterImportance, QuestionLevel } from '../model/types';

export const LEVELS: { value: QuestionLevel; label: string }[] = [
  { value: 'basic', label: '기초' },
  { value: 'practical', label: '실무' },
  { value: 'advanced', label: '심화' },
];

export const levelLabel = (level: QuestionLevel) =>
  LEVELS.find((item) => item.value === level)?.label ?? level;

export const IMPORTANCE: Record<ChapterImportance, { label: string; className: string }> = {
  // 코랄은 강조 전용이라 중요도 표시에만 쓴다. 배경색 위 글자는 테마 바탕색으로 대비를 맞춘다
  core: { label: '필수', className: 'bg-accent text-bg' },
  frequent: { label: '자주 나옴', className: 'border border-accent text-accent' },
  good: { label: '알아 두면 좋음', className: 'border border-border text-muted' },
};
