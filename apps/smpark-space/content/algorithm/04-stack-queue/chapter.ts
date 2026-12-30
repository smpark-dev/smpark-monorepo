import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const STACKS_QUEUES = {
  title: 'Princeton Algorithms — Bags, Queues, and Stacks',
  url: 'https://algs4.cs.princeton.edu/13stacks/',
};
const PRIORITY_QUEUES = {
  title: 'Princeton Algorithms — Priority Queues',
  url: 'https://algs4.cs.princeton.edu/24pq/',
};
const ARRAY_DEQUE = {
  title: 'Java 문서 — ArrayDeque',
  url: 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/ArrayDeque.html',
};
const JAVA_PRIORITY_QUEUE = {
  title: 'Java 문서 — PriorityQueue',
  url: 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/PriorityQueue.html',
};
const MDN_ARRAY = {
  title: 'MDN — Array',
  url: 'https://developer.mozilla.org/ko/docs/Web/JavaScript/Reference/Global_Objects/Array',
};

export const stackQueue: Chapter = {
  slug: 'stack-queue',
  order: 4,
  title: '스택과 큐 — 급식실의 식판과 줄',
  summary: 'LIFO와 FIFO, 원형 큐, 덱, 우선순위 큐, 괄호 검사, 스택 두 개로 큐 만들기',
  importance: 'core',
  goals: [
    '스택과 큐의 차이와 각각이 쓰이는 곳을 말할 수 있습니다.',
    '배열로 큐를 만들 때의 문제와 해결 방법을 설명할 수 있습니다.',
    '괄호 검사와 스택 두 개로 큐 만들기를 직접 쓸 수 있습니다.',
  ],
  minutes: 13,
  prerequisites: '1장(시간 복잡도), 2장(배열과 연결 리스트)',
  Note,
  deep: {
    summary: '재귀가 몇 겹에서 넘치는지, 배열로 만든 큐가 언제 갑자기 느려지는지 재고 고쳐 봅니다.',
    minutes: 11,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'stack-vs-queue',
      level: 'basic',
      frequent: true,
      must: true,
      question: '스택과 큐의 차이와 쓰이는 곳을 말해 주세요.',
      answer: `스택은 마지막에 넣은 것을 먼저 꺼내는 LIFO, 큐는 먼저 넣은 것을 먼저 꺼내는 FIFO입니다.

스택은 방금 하던 일로 돌아가야 할 때 씁니다. 함수의 콜 스택, 실행 취소, 괄호 검사, 깊이 우선 탐색이 예입니다. 큐는 온 순서대로 처리할 때 씁니다. 프린터 대기열, 이벤트 루프의 태스크 큐, 메시지 큐, 너비 우선 탐색이 예입니다. 둘 다 정해진 끝에서만 넣고 빼므로 O(1)입니다.`,
      keywords: ['LIFO', 'FIFO', '콜 스택·실행 취소', '태스크 큐·메시지 큐', 'O(1)'],
      followUps: ['queue-with-array', 'two-stacks-queue'],
      sources: [STACKS_QUEUES],
    },
    {
      id: 'valid-parentheses',
      level: 'practical',
      frequent: true,
      question: '문자열의 괄호 짝이 맞는지 어떻게 확인하나요?',
      answer: `왼쪽부터 읽으며 여는 괄호는 스택에 넣고, 닫는 괄호가 나오면 스택에서 하나를 꺼내 같은 종류인지 봅니다. 다르거나 꺼낼 것이 없으면 틀린 문자열입니다. 끝까지 읽은 뒤 스택이 비어 있어야 맞습니다.

가장 나중에 연 괄호가 가장 먼저 닫혀야 하므로 스택의 순서와 같습니다. 시간은 O(n), 공간은 최악 O(n)입니다. 괄호가 한 종류뿐이면 숫자 하나로 세어도 되지만, 여러 종류면 ([)] 같은 경우를 놓치므로 스택이 필요합니다.`,
      keywords: [
        '여는 괄호는 push',
        '닫으면 pop해 비교',
        '끝에 비어 있는지',
        'O(n)',
        '여러 종류면 개수만으론 부족',
      ],
      sources: [STACKS_QUEUES],
    },
    {
      id: 'queue-with-array',
      level: 'practical',
      question: '자바스크립트 배열의 push와 shift로 큐를 만들면 어떤 문제가 있나요?',
      answer: `shift는 맨 앞을 뺀 뒤 나머지를 한 칸씩 당기므로 원칙적으로 O(n)입니다. 엔진이 작은 배열에서는 빠르게 처리하기도 하지만, 큐가 크면 눈에 띄게 느려지고 전체가 O(n²)이 될 수 있습니다.

한 번 쓰고 마는 탐색이라면 빼지 않고 읽을 위치를 가리키는 숫자만 늘립니다. 오래 쓰는 큐라면 앞자리가 계속 쌓이므로 원형 큐나 연결 리스트로 만들거나, 덱을 제공하는 라이브러리를 씁니다. Java에서는 ArrayDeque를 쓰면 됩니다.`,
      keywords: ['shift는 뒤를 당김', '읽을 위치만 옮기기', '원형 큐', 'ArrayDeque'],
      followUps: ['circular-queue'],
      sources: [MDN_ARRAY, ARRAY_DEQUE],
    },
    {
      id: 'priority-queue-use',
      level: 'practical',
      question: '우선순위 큐는 무엇이고, 언제 쓰나요?',
      answer: `넣은 순서와 상관없이 가장 우선순위가 높은 값이 먼저 나오는 큐입니다. 보통 힙으로 만들어 넣기와 빼기가 O(log n), 맨 위를 보는 일은 O(1)입니다. 매번 정렬하는 것보다 값이 계속 드나들 때 유리합니다.

가장 이른 시각의 작업을 꺼내는 스케줄러, 다익스트라의 가장 가까운 정점 고르기, 큰 값 K개 뽑기에 씁니다. 상위 K개는 크기 K의 최소 힙을 유지하면 전체를 정렬하지 않고 O(n log K)에 구합니다. 급한 일만 계속 들어오면 나머지가 밀리는 기아가 생기므로, 기다린 시간만큼 우선순위를 올려 줍니다.`,
      keywords: ['가장 급한 것 먼저', '힙 O(log n)', '스케줄러·다익스트라', '상위 K개', '기아'],
      sources: [PRIORITY_QUEUES, JAVA_PRIORITY_QUEUE],
    },
    {
      id: 'two-stacks-queue',
      level: 'advanced',
      question: '스택 두 개로 큐를 만들고, 시간 복잡도를 설명해 주세요.',
      answer: `넣는 스택과 꺼내는 스택을 둡니다. 넣을 때는 넣는 스택에 쌓습니다. 꺼낼 때 꺼내는 스택이 비어 있으면 넣는 스택의 값을 모두 옮기고, 거기서 꺼냅니다. 옮기면서 순서가 뒤집혀 먼저 넣은 값이 맨 위로 옵니다.

꺼내는 스택이 비었을 때만 옮겨야 순서가 섞이지 않습니다. 한 번의 꺼내기는 최악 O(n)이지만, 값 하나는 넣기 두 번과 빼기 두 번을 넘지 않으므로 전체로 보면 분할 상환 O(1)입니다.`,
      keywords: [
        '옮기면 순서가 뒤집힘',
        '비었을 때만 옮기기',
        '값마다 많아야 네 번',
        '분할 상환 O(1)',
      ],
      sources: [STACKS_QUEUES],
    },
    {
      id: 'circular-queue',
      level: 'advanced',
      question: '원형 큐는 왜 쓰고, 비었는지와 꽉 찼는지는 어떻게 구분하나요?',
      answer: `크기가 정해진 배열로 큐를 만들면 앞에서 뺀 자리가 비어도 끝이 차서 더 넣지 못합니다. 끝 다음을 나머지 연산으로 처음에 이으면 빈 앞자리를 다시 쓰고, 값을 옮기지 않아 넣기와 빼기가 O(1)입니다.

머리와 꼬리가 같은 자리일 때 비었는지 꽉 찼는지 구분되지 않으므로, 개수를 따로 세거나 한 칸을 늘 비워 둡니다. 네트워크나 소리 데이터의 버퍼에 많이 쓰며, 꽉 찼을 때 새 값을 버릴지, 오래된 값을 덮을지, 넣는 쪽을 기다리게 할지를 쓰임에 맞게 정합니다.`,
      keywords: [
        '빈 앞자리 재사용',
        '나머지 연산',
        '개수 세기 또는 한 칸 비우기',
        '버퍼',
        '꽉 찼을 때의 정책',
      ],
      sources: [STACKS_QUEUES, ARRAY_DEQUE],
    },
  ],
};
