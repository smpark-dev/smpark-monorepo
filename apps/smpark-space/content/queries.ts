// 브라우저 코드가 이 파일을 불러오면 빌드가 실패한다. 모든 장의 데이터가 브라우저로 가는 것을 막는다
import 'server-only';

import { topics } from '@content/index';

import type { Chapter, Question, Topic } from '@/entities/study';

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

// "꼭 나옴" 질문을 분야별로 모은다. 하나도 없는 분야는 빠진다
export const getMustQuestions = (): {
  topic: Topic;
  items: { chapter: Chapter; question: Question }[];
}[] =>
  topics
    .map((topic) => ({
      topic,
      items: topic.chapters.flatMap((chapter) =>
        chapter.questions
          .filter((question) => question.must)
          .map((question) => ({ chapter, question })),
      ),
    }))
    .filter((group) => group.items.length > 0);
