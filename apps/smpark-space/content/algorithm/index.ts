import { timeComplexity } from './01-time-complexity/chapter';
import { arrayLinkedList } from './02-array-linked-list/chapter';
import { hashTable } from './03-hash-table/chapter';
import { stackQueue } from './04-stack-queue/chapter';

import type { Topic } from '@/entities/study';

// 새 챕터를 만들면 import와 아래 목록에 한 줄씩 추가한다(순서는 chapter.order로 정렬).
const CHAPTERS = [timeComplexity, arrayLinkedList, hashTable, stackQueue];

export const algorithm: Topic = {
  slug: 'algorithm',
  title: '자료구조·알고리즘',
  description:
    '데이터를 어떻게 담고 어떻게 찾을까. 시간 복잡도부터 해시 테이블, 스택과 큐까지. 코딩 테스트의 바탕.',
  chapters: CHAPTERS.sort((a, b) => a.order - b.order),
};
