import { topics } from '@content/index';

import type { Chapter, Topic } from '../model/types';

// 콘텐츠는 빌드할 때 import로 묶인다. DB나 파일 읽기 없이 메모리에서 찾는다.
export const getTopics = (): Topic[] => topics;

export const getTopic = (topicSlug: string): Topic | undefined =>
  topics.find((topic) => topic.slug === topicSlug);

export const getChapter = (
  topicSlug: string,
  chapterSlug: string,
): { topic: Topic; chapter: Chapter } | undefined => {
  const topic = getTopic(topicSlug);
  const chapter = topic?.chapters.find((item) => item.slug === chapterSlug);

  return topic && chapter ? { topic, chapter } : undefined;
};

export const countQuestions = (topic: Topic) =>
  topic.chapters.reduce((sum, chapter) => sum + chapter.questions.length, 0);
