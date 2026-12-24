import { parseQuizResult } from '@/entities/record';

import type { IQuizResult, IStudyRecord } from '@/entities/record';

export interface ITopicIndex {
  slug: string;
  title: string;
  chapters: { slug: string; title: string; order: number; questions: number }[];
}

export interface IChapterSummary {
  slug: string;
  title: string;
  order: number;
  questions: number;
  answers: number;
  quiz: IQuizResult | null;
  hasMemo: boolean;
}

// 기록이 있는 장만 분야 순서대로 모은다. 지금은 없어진 장의 기록은 보여 주지 않는다
export const summarize = (topics: ITopicIndex[], records: IStudyRecord[]) =>
  topics
    .map((topic) => ({
      slug: topic.slug,
      title: topic.title,
      chapters: topic.chapters.flatMap((chapter): IChapterSummary[] => {
        const mine = records.filter(
          (record) => record.topic === topic.slug && record.chapter === chapter.slug,
        );
        if (mine.length === 0) return [];
        return [
          {
            ...chapter,
            answers: mine.filter((record) => record.item.startsWith('answer:')).length,
            quiz: parseQuizResult(mine.find((record) => record.item === 'quiz')?.value),
            hasMemo: mine.some((record) => record.item === 'memo'),
          },
        ];
      }),
    }))
    .filter((topic) => topic.chapters.length > 0);
