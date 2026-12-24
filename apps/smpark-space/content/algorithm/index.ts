import { timeComplexity } from './01-time-complexity/chapter';
import { arrayLinkedList } from './02-array-linked-list/chapter';
import { hashTable } from './03-hash-table/chapter';
import { stackQueue } from './04-stack-queue/chapter';
import { sortingBinarySearch } from './05-sorting-binary-search/chapter';
import { treeHeap } from './06-tree-heap/chapter';
import { graphSearch } from './07-graph-search/chapter';
import { recursionDp } from './08-recursion-dp/chapter';
import { codingTestPatterns } from './09-coding-test-patterns/chapter';

import type { Topic } from '@/entities/study';

// 새 챕터를 만들면 import와 아래 목록에 한 줄씩 추가한다(순서는 chapter.order로 정렬).
const CHAPTERS = [
  timeComplexity,
  arrayLinkedList,
  hashTable,
  stackQueue,
  sortingBinarySearch,
  treeHeap,
  graphSearch,
  recursionDp,
  codingTestPatterns,
];

export const algorithm: Topic = {
  slug: 'algorithm',
  title: '자료구조·알고리즘',
  description:
    '데이터를 어떻게 담고 어떻게 찾을까. 시간 복잡도부터 정렬, 트리, 그래프, 동적 계획법까지. 코딩 테스트의 바탕.',
  chapters: CHAPTERS.sort((a, b) => a.order - b.order),
};
