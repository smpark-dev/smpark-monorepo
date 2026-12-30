import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const ARRAY_LIST = {
  title: 'Java 문서 — ArrayList',
  url: 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/ArrayList.html',
};
const LINKED_LIST = {
  title: 'Java 문서 — LinkedList',
  url: 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/LinkedList.html',
};
const MDN_ARRAY = {
  title: 'MDN — Array',
  url: 'https://developer.mozilla.org/ko/docs/Web/JavaScript/Reference/Global_Objects/Array',
};
const V8_ELEMENTS = {
  title: 'V8 — Elements kinds in V8',
  url: 'https://v8.dev/blog/elements-kinds',
};
const LISTS = {
  title: 'Princeton Algorithms — Bags, Queues, and Stacks(연결 리스트와 배열)',
  url: 'https://algs4.cs.princeton.edu/13stacks/',
};
const MDN_MAP = {
  title: 'MDN — Map',
  url: 'https://developer.mozilla.org/ko/docs/Web/JavaScript/Reference/Global_Objects/Map',
};

export const arrayLinkedList: Chapter = {
  slug: 'array-linked-list',
  order: 2,
  title: '배열과 연결 리스트 — 단체 손님 방 배정하기',
  summary: '메모리에 놓이는 모양, 동적 배열, 넣고 빼는 비용, 지역성, LRU 캐시',
  importance: 'core',
  goals: [
    '배열과 연결 리스트의 장단점을 메모리에 놓인 모양으로 설명할 수 있습니다.',
    '동적 배열이 자리를 늘리는 방법을 말할 수 있습니다.',
    '실제로 배열을 먼저 쓰는 까닭과 연결 리스트가 맞는 곳을 말할 수 있습니다.',
  ],
  minutes: 13,
  prerequisites: '1장(시간 복잡도)',
  Note,
  deep: {
    summary:
      '똑같이 O(n)인데 110배 차이 나는 까닭을 재 보고, 배열이 이사하는 순간과 LRU 캐시를 봅니다.',
    minutes: 11,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'array-vs-linked-list',
      level: 'basic',
      frequent: true,
      must: true,
      question: '배열과 연결 리스트의 차이를 설명해 주세요.',
      answer: `배열은 같은 크기의 칸이 메모리에 이어져 있어 시작 주소에서 계산하면 n번째 값을 O(1)에 읽습니다. 대신 중간에 넣거나 빼면 뒤의 값을 모두 옮겨 O(n)입니다.

연결 리스트는 값마다 다음 값의 주소를 들고 흩어져 있습니다. 자리를 이미 알면 주소만 바꿔 O(1)에 넣고 뺍니다. 대신 n번째를 찾으려면 처음부터 따라가 O(n)이고, 주소를 저장할 메모리가 더 듭니다. 실제로는 이어진 메모리가 CPU 캐시에 유리해 배열이 빠른 경우가 많으므로 배열을 기본으로 씁니다.`,
      keywords: [
        '이어진 메모리',
        '계산해서 O(1) 읽기',
        '중간 삽입 O(n)',
        '포인터만 바꿈',
        '캐시 지역성',
      ],
      followUps: ['linked-list-insert', 'cache-locality'],
      sources: [LISTS, ARRAY_LIST, LINKED_LIST],
    },
    {
      id: 'dynamic-array-grow',
      level: 'basic',
      question: 'ArrayList나 자바스크립트 배열은 어떻게 크기가 계속 늘어나나요?',
      answer: `안에 크기가 정해진 배열을 두고, 꽉 차면 더 큰 배열을 새로 만들어 모두 옮깁니다. 매번 한 칸씩이 아니라 지금 크기에 비례해 늘리므로 옮기는 일이 드물고, 끝에 더하기는 분할 상환 O(1)입니다.

담을 개수를 미리 알면 처음부터 용량을 정해 옮기는 일을 없앨 수 있습니다. 자바스크립트 엔진은 값의 종류나 빈자리에 따라 안쪽 모양을 바꾸며, 아주 띄엄띄엄 넣으면 해시 테이블 같은 모양이 되어 느려집니다.`,
      keywords: ['더 큰 배열로 복사', '비례해서 늘리기', '분할 상환 O(1)', '초기 용량'],
      sources: [ARRAY_LIST, V8_ELEMENTS],
    },
    {
      id: 'linked-list-insert',
      level: 'practical',
      frequent: true,
      question: '연결 리스트는 중간 삽입이 O(1)이라는데, 항상 배열보다 빠른가요?',
      answer: `아닙니다. O(1)인 것은 넣을 자리의 노드를 이미 알고 있을 때입니다. "500번째에 넣어라"라면 그 자리까지 따라가는 데 O(n)이 들어, 전체로는 배열과 같은 O(n)입니다.

게다가 배열의 이동은 이어진 메모리를 한꺼번에 복사하는 일이라 빠르고, 연결 리스트를 따라가는 일은 흩어진 메모리를 하나씩 읽어 느립니다. 그래서 노드의 위치를 따로 기억하고 있고 자주 끼우고 빼는 경우, 예를 들어 해시 테이블과 함께 쓰는 LRU 캐시에서 장점이 살아납니다.`,
      keywords: ['자리를 알 때만 O(1)', '찾아가는 데 O(n)', '배열 이동은 빠른 복사', 'LRU 캐시'],
      followUps: ['lru-cache'],
      sources: [LINKED_LIST, LISTS],
    },
    {
      id: 'remove-while-iterating',
      level: 'practical',
      question: '배열을 돌면서 조건에 맞는 값을 지웠더니 몇 개가 남습니다. 왜 그런가요?',
      answer: `앞에서부터 돌면서 지우면 뒤의 값이 한 칸씩 당겨집니다. 3번을 지우면 4번이 3번 자리로 오는데, 반복은 다음 번호인 4번으로 넘어가 당겨진 값을 건너뜁니다.

남길 것만 고르는 filter로 새 배열을 만드는 것이 가장 안전합니다. 지울 때마다 뒤를 당기면 최악 O(n²)이지만 filter는 O(n)입니다. 원래 배열을 고쳐야 한다면 뒤에서부터 돌거나, 남길 값을 앞으로 모으고 길이를 줄입니다. Java에서는 돌면서 목록을 직접 지우면 ConcurrentModificationException이 나므로 removeIf나 Iterator의 remove를 씁니다.`,
      keywords: ['뒤가 당겨져 건너뜀', 'filter로 O(n)', '뒤에서부터 돌기', 'removeIf'],
      sources: [MDN_ARRAY, ARRAY_LIST],
    },
    {
      id: 'lru-cache',
      level: 'advanced',
      frequent: true,
      question: 'LRU 캐시를 넣기와 찾기 모두 O(1)로 만들려면 어떻게 하나요?',
      answer: `해시 테이블과 이중 연결 리스트를 함께 씁니다. 해시 테이블은 키에서 노드의 위치로 바로 가게 하고, 이중 연결 리스트는 최근에 쓴 순서를 지킵니다. 값을 읽거나 쓰면 그 노드를 빼서 맨 앞으로 옮기고, 한도를 넘으면 맨 뒤 노드를 지우며 해시 테이블에서도 뺍니다.

이중이어야 하는 까닭은 노드를 뺄 때 앞 노드의 연결도 고쳐야 하기 때문입니다. 뒤에서 버릴 때 해시 테이블의 항목도 지워야 하므로 노드에 키를 함께 저장합니다. 자바스크립트의 Map은 넣은 순서를 기억하므로, 읽을 때 지웠다가 다시 넣고 넘치면 첫 번째 키를 지우는 방법으로 짧게 만들 수 있습니다.`,
      keywords: [
        '해시 테이블 + 이중 연결 리스트',
        '쓰면 맨 앞으로',
        '넘치면 맨 뒤 제거',
        '노드에 키 저장',
        'Map의 넣은 순서',
      ],
      sources: [MDN_MAP, LISTS],
    },
    {
      id: 'cache-locality',
      level: 'advanced',
      question: '둘 다 O(n)인데 배열을 훑는 것이 연결 리스트보다 빠른 까닭은 무엇인가요?',
      answer: `CPU는 메모리를 한 값씩이 아니라 캐시 라인이라는 덩어리로 가져옵니다. 배열은 값이 이어져 있어 하나를 읽으면 다음 값들도 이미 캐시에 있고, 다음에 읽을 곳을 미리 짐작해 가져오기도 쉽습니다.

연결 리스트의 노드는 흩어져 있어 값마다 메인 메모리까지 다녀올 수 있고, 다음 주소는 지금 노드를 읽어야만 알 수 있어 미리 가져오기도 어렵습니다. 다만 배열에 객체의 주소만 담겨 있으면 실제 객체는 흩어져 있을 수 있어 차이가 줄어듭니다. 그래서 수치 계산에는 값을 그대로 이어 담는 형식화 배열을 씁니다.`,
      keywords: ['캐시 라인', '공간 지역성', '미리 가져오기', '흩어진 노드', '형식화 배열'],
      sources: [V8_ELEMENTS, MDN_ARRAY],
    },
  ],
};
