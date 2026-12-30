import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const BST = {
  title: 'Princeton Algorithms — Binary Search Trees',
  url: 'https://algs4.cs.princeton.edu/32bst/',
};
const BALANCED = {
  title: 'Princeton Algorithms — Balanced Search Trees',
  url: 'https://algs4.cs.princeton.edu/33balanced/',
};
const PQ = {
  title: 'Princeton Algorithms — Priority Queues',
  url: 'https://algs4.cs.princeton.edu/24pq/',
};
const JAVA_PQ = {
  title: 'Java 문서 — PriorityQueue',
  url: 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/PriorityQueue.html',
};
const VISUALGO = {
  title: 'VisuAlgo — 자료구조와 알고리즘 그림',
  url: 'https://visualgo.net/en',
};

export const treeHeap: Chapter = {
  slug: 'tree-heap',
  order: 6,
  title: '트리와 힙 — 스무고개로 사람 찾기',
  summary: '트리 순회, 이진 탐색 트리와 균형, B-트리를 쓰는 까닭, 힙과 상위 K개, 트라이',
  importance: 'core',
  goals: [
    '트리의 순회 순서와 각각의 쓰임을 말할 수 있습니다.',
    '이진 탐색 트리가 느려지는 때와 균형을 잡는 까닭을 설명할 수 있습니다.',
    '힙이 무엇을 보장하고 무엇을 보장하지 않는지 말할 수 있습니다.',
  ],
  minutes: 20,
  prerequisites: '1장(시간 복잡도), 4장(스택과 큐)',
  Note,
  deep: {
    summary:
      '넣는 순서만 바꿔 30층과 10,000층 나무를 만들고, 배열로 된 힙이 움직이는 모습을 따라갑니다.',
    minutes: 11,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'bst-basic',
      level: 'basic',
      frequent: true,
      must: true,
      question: '이진 탐색 트리는 무엇이고, 시간 복잡도는 어떻게 되나요?',
      answer: `노드마다 왼쪽 아래에는 더 작은 값, 오른쪽 아래에는 더 큰 값만 있는 이진 트리입니다. 찾을 때 작으면 왼쪽, 크면 오른쪽으로 내려가므로 찾기, 넣기, 빼기가 모두 트리의 높이만큼 걸립니다.

고르게 퍼져 있으면 높이가 log n이라 O(log n)이지만, 정렬된 값을 차례로 넣으면 한 줄로 늘어져 O(n)이 됩니다. 그래서 실제로는 넣고 뺄 때 높이를 맞추는 균형 이진 탐색 트리를 씁니다. 중위 순회하면 정렬된 순서로 읽을 수 있습니다.`,
      keywords: [
        '왼쪽은 작고 오른쪽은 크다',
        '높이만큼',
        '평균 O(log n)',
        '한 줄이면 O(n)',
        '중위 순회는 정렬 순서',
      ],
      followUps: ['balanced-tree', 'bst-vs-heap'],
      sources: [BST, VISUALGO],
    },
    {
      id: 'tree-traversal',
      level: 'basic',
      question: '트리의 전위, 중위, 후위 순회는 어떻게 다르고 언제 쓰나요?',
      answer: `나를 언제 보느냐가 다릅니다. 전위는 나, 왼쪽, 오른쪽 순서로 구조를 그대로 베낄 때 씁니다. 중위는 왼쪽, 나, 오른쪽 순서로 이진 탐색 트리를 정렬된 순서로 읽습니다. 후위는 왼쪽, 오른쪽, 나 순서로 폴더 크기처럼 자식의 결과가 있어야 부모를 구할 수 있을 때 씁니다.

셋 다 재귀나 스택으로 하고, 위층부터 한 층씩 보는 레벨 순회는 큐로 합니다. 모두 노드를 한 번씩 보므로 O(n)입니다.`,
      keywords: [
        '나를 보는 때',
        '전위는 복사',
        '중위는 정렬 순서',
        '후위는 자식 먼저',
        '레벨 순회는 큐',
      ],
      sources: [BST, VISUALGO],
    },
    {
      id: 'bst-vs-heap',
      level: 'practical',
      frequent: true,
      question: '힙은 무엇이고, 이진 탐색 트리와 어떻게 다른가요?',
      answer: `힙은 부모가 자식보다 작거나 같다는(최소 힙) 약속만 지키는 완전 이진 트리입니다. 맨 위가 늘 가장 작아 O(1)에 보고, 넣고 꺼내는 일은 O(log n)입니다. 빈틈없이 채우므로 포인터 없이 배열로 만들 수 있습니다.

이진 탐색 트리는 왼쪽과 오른쪽의 순서까지 지켜 아무 값이나 찾고 정렬된 순서로 읽을 수 있습니다. 힙은 왼쪽과 오른쪽 사이에 순서가 없어 특정 값을 찾으려면 O(n)입니다. 가장 작은 것만 거듭 꺼내면 힙, 찾기나 범위가 필요하면 균형 이진 탐색 트리를 씁니다.`,
      keywords: [
        '부모와 자식만 순서',
        '맨 위 O(1)·꺼내기 O(log n)',
        '배열로 구현',
        '아무 값 찾기는 O(n)',
        '우선순위 큐',
      ],
      followUps: ['top-k'],
      sources: [PQ, BST, JAVA_PQ],
    },
    {
      id: 'flat-to-tree',
      level: 'practical',
      question: 'parentId가 있는 댓글 목록을 트리로 바꾸려면 어떻게 하나요?',
      answer: `먼저 목록을 한 번 돌며 id에서 댓글로 가는 Map을 만들고 각 댓글에 빈 children 배열을 붙입니다. 다시 한 번 돌며 parentId가 있으면 Map에서 부모를 찾아 그 children에 넣고, 없으면 최상위 목록에 넣습니다. 두 번만 돌므로 O(n)입니다. 부모마다 전체를 filter하면 O(n²)이 됩니다.

부모가 지워져 없을 때 어떻게 보일지 정해야 하고, 서로가 부모인 잘못된 데이터가 있으면 화면에 나오지 않거나 끝없이 돌 수 있으니 저장할 때 막습니다. 깊이가 한없이 깊어지지 않게 한도를 둡니다.`,
      keywords: [
        'id → 댓글 Map',
        '두 번 돌아 O(n)',
        'filter 반복은 O(n²)',
        '없는 부모',
        '순환과 깊이 한도',
      ],
      sources: [VISUALGO],
    },
    {
      id: 'top-k',
      level: 'practical',
      frequent: true,
      question: '100만 개의 값에서 가장 큰 10개를 어떻게 뽑나요?',
      answer: `크기 10인 최소 힙을 씁니다. 처음 10개를 넣고, 그 뒤의 값은 힙의 맨 위, 곧 지금까지의 상위 10개 중 가장 작은 값과 견줍니다. 더 크면 맨 위를 빼고 넣고, 아니면 버립니다. 시간은 O(n log K), 메모리는 O(K)입니다.

전체를 정렬하면 O(n log n)이고 값을 모두 들고 있어야 합니다. 이 방법은 값이 계속 흘러 들어와도 쓸 수 있습니다. 데이터가 DB에 있다면 정렬 인덱스와 LIMIT으로 푸는 것이 먼저이고, 데이터가 작다면 그냥 정렬해도 충분합니다.`,
      keywords: [
        '크기 K인 최소 힙',
        '꼴찌와 견주기',
        'O(n log K)',
        '스트림에도 가능',
        'DB면 인덱스와 LIMIT',
      ],
      sources: [PQ, JAVA_PQ],
    },
    {
      id: 'balanced-tree',
      level: 'advanced',
      question: '균형 이진 탐색 트리는 왜 필요하고, DB는 왜 B-트리를 쓰나요?',
      answer: `이진 탐색 트리는 넣는 순서에 따라 한쪽으로 치우쳐 O(n)이 될 수 있습니다. 날짜나 자동 증가 번호처럼 차례로 커지는 값이 흔해 실제로 잘 일어납니다. AVL 트리나 레드-블랙 트리는 넣고 뺄 때 회전으로 높이를 log n 수준으로 지킵니다. Java의 TreeMap이 레드-블랙 트리입니다.

DB는 데이터가 디스크에 있어 비교 횟수보다 디스크를 읽는 횟수가 중요합니다. B-트리는 한 노드에 값을 수백 개 담아 가지를 넓히므로 층이 몇 개뿐이고, 디스크 한 덩어리에 노드 하나가 맞습니다. 흔히 쓰는 B+트리는 맨 아래층을 옆으로 이어 범위 검색도 빠릅니다.`,
      keywords: [
        '치우치면 O(n)',
        '회전으로 높이 유지',
        '레드-블랙 트리',
        '디스크 읽기 횟수',
        'B+트리의 옆 연결',
      ],
      sources: [BALANCED, BST],
    },
    {
      id: 'implement-heap',
      level: 'practical',
      frequent: true,
      question: '힙에 값을 넣고 빼는 과정을 설명하고 직접 구현해 보세요.',
      answer: `완전 이진 트리라 배열 하나로 만듭니다. i번의 자식은 2i+1과 2i+2번, 부모는 (i-1)을 2로 나눈 몫입니다.

넣을 때는 맨 끝에 붙이고 부모보다 작으면 자리를 바꾸며 올라갑니다. 뺄 때는 맨 위를 꺼내고 맨 끝 값을 맨 위로 옮긴 뒤, 두 자식 가운데 더 작은 쪽과 바꾸며 내려갑니다.

높이만큼만 움직이므로 둘 다 O(log n)이고, 맨 위를 보는 것은 O(1)입니다. 자바에는 PriorityQueue, 파이썬에는 heapq가 있지만 자바스크립트에는 없어 직접 짭니다.`,
      keywords: ['배열로 표현', '2i+1, 2i+2', '올라가기 / 내려가기', '더 작은 자식', 'O(log n)'],
      followUps: ['bst-vs-heap', 'top-k'],
      sources: [{ title: 'Python — heapq', url: 'https://docs.python.org/3/library/heapq.html' }],
    },
  ],
};
