import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const MERGE = {
  title: 'Princeton Algorithms — Mergesort',
  url: 'https://algs4.cs.princeton.edu/22mergesort/',
};
const QUICK = {
  title: 'Princeton Algorithms — Quicksort',
  url: 'https://algs4.cs.princeton.edu/23quicksort/',
};
const V8_SORT = {
  title: 'V8 — Getting things sorted in V8(팀소트)',
  url: 'https://v8.dev/blog/array-sort',
};
const MDN_SORT = {
  title: 'MDN — Array.prototype.sort()',
  url: 'https://developer.mozilla.org/ko/docs/Web/JavaScript/Reference/Global_Objects/Array/sort',
};
const BINARY = {
  title: 'cp-algorithms — Binary search',
  url: 'https://cp-algorithms.com/num_methods/binary_search.html',
};

export const sortingBinarySearch: Chapter = {
  slug: 'sorting-binary-search',
  order: 5,
  title: '정렬과 이진 탐색 — 도서관 반납 책 정리하기',
  summary: '병합 정렬과 퀵 정렬, 안정 정렬, 팀소트, 이진 탐색과 답을 반씩 줄이는 방법',
  importance: 'core',
  goals: [
    '병합 정렬과 퀵 정렬의 차이와 각각의 약점을 설명할 수 있습니다.',
    '안정 정렬이 필요한 때를 예로 들 수 있습니다.',
    '이진 탐색을 틀리지 않고 쓰고, 정렬된 배열 밖의 문제에도 쓸 수 있습니다.',
  ],
  minutes: 15,
  prerequisites: '1장(시간 복잡도), 2장(배열)',
  Note,
  deep: {
    summary:
      '데이터의 모양을 바꿔 정렬을 재고, 이미 정렬된 책이 5.8초 걸리는 까닭과 이진 탐색에서 틀리는 곳을 봅니다.',
    minutes: 12,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'merge-vs-quick',
      level: 'basic',
      frequent: true,
      must: true,
      question: '병합 정렬과 퀵 정렬의 차이를 설명해 주세요.',
      answer: `병합 정렬은 반으로 나눠 각각 정렬한 뒤 앞에서부터 견주며 합칩니다. 어떤 데이터든 O(n log n)이 보장되고 안정 정렬이지만, 합칠 때 O(n)의 메모리가 더 듭니다.

퀵 정렬은 기준값인 피벗을 골라 작은 것과 큰 것으로 가르기를 되풀이합니다. 그 자리에서 정렬해 메모리가 적고 평균 O(n log n)으로 빠르지만, 피벗이 매번 한쪽 끝 값이면 최악 O(n²)이고 보통 안정 정렬이 아닙니다. 피벗을 임의로 고르거나 셋 중 중간값을 써서 최악을 피합니다.`,
      keywords: [
        '나눠서 합치기',
        'O(n log n) 보장·O(n) 메모리',
        '피벗으로 가르기',
        '최악 O(n²)',
        '안정 여부',
      ],
      followUps: ['stable-sort', 'sort-lower-bound'],
      sources: [MERGE, QUICK],
    },
    {
      id: 'binary-search-basic',
      level: 'basic',
      frequent: true,
      question: '이진 탐색은 무엇이고, 어떤 조건이 필요한가요?',
      answer: `정렬된 배열의 가운데 값과 견줘 답이 없는 절반을 버리기를 되풀이하는 방법입니다. 한 번에 절반씩 줄어 O(log n)이고, 100만 개도 약 20번이면 찾습니다.

데이터가 정렬되어 있고, 가운데를 바로 읽을 수 있어야 합니다. 그래서 연결 리스트에는 맞지 않습니다. 한 번만 찾는다면 정렬하는 비용이 더 크므로 그냥 훑는 편이 낫고, 여러 번 찾을 때 정렬해 두는 값을 뽑습니다.`,
      keywords: [
        '정렬되어 있어야',
        '절반씩 버리기',
        'O(log n)',
        '배열처럼 바로 읽기',
        '여러 번 찾을 때',
      ],
      followUps: ['binary-search-answer'],
      sources: [BINARY],
    },
    {
      id: 'stable-sort',
      level: 'practical',
      frequent: true,
      question: '안정 정렬이란 무엇이고, 언제 필요한가요?',
      answer: `기준 값이 같은 항목들이 정렬한 뒤에도 원래 순서를 지키는 정렬입니다. 주문을 시간순으로 정렬한 다음 고객별로 정렬했을 때, 같은 고객의 주문이 여전히 시간순이면 안정 정렬입니다.

여러 기준으로 차례차례 정렬하는 화면이나 데이터 처리에서 필요합니다. 병합 정렬과 삽입 정렬은 안정적이고 퀵 정렬과 힙 정렬은 보통 아닙니다. 자바스크립트의 sort는 ES2019부터 안정 정렬이 보장됩니다. 안정 정렬에 기대지 않으려면 비교 함수 하나에 여러 기준을 차례로 넣으면 됩니다.`,
      keywords: [
        '같은 값의 원래 순서',
        '차례로 정렬할 때',
        '병합·삽입은 안정',
        'ES2019부터 보장',
        '비교 함수에 여러 기준',
      ],
      sources: [MDN_SORT, V8_SORT, MERGE],
    },
    {
      id: 'js-sort-pitfall',
      level: 'practical',
      question: '자바스크립트에서 [10, 9, 1].sort()의 결과는 무엇이고, 왜 그런가요?',
      answer: `[1, 10, 9]입니다. 비교 함수를 주지 않으면 값을 문자열로 바꿔 앞글자부터 견주기 때문입니다. 숫자를 정렬하려면 sort((a, b) => a - b)처럼 음수, 0, 양수를 돌려주는 비교 함수를 줍니다. a < b 같은 참·거짓을 돌려주면 올바르게 정렬되지 않을 수 있습니다.

또 sort는 원래 배열을 직접 바꿉니다. React의 상태처럼 원본을 지켜야 하면 toSorted를 쓰거나 베낀 뒤 정렬합니다. 사람이 읽는 글자는 localeCompare나 Intl.Collator로 견줍니다.`,
      keywords: ['문자열로 비교', '(a, b) => a - b', '원본을 바꾼다', 'toSorted', 'localeCompare'],
      sources: [MDN_SORT],
    },
    {
      id: 'binary-search-answer',
      level: 'advanced',
      question: '정렬된 배열이 없는데도 이진 탐색을 쓸 수 있는 경우를 설명해 주세요.',
      answer: `답이 될 값의 범위를 알고, 어떤 값을 넣었을 때 "되는지 안 되는지"가 한 지점에서 한 번만 바뀌면 쓸 수 있습니다. 예를 들어 짐을 5일 안에 옮기는 트럭의 최소 용량은, 어떤 용량으로 되면 더 큰 용량으로도 됩니다. 가운데 용량으로 실어 보고 되면 줄이고 안 되면 늘립니다.

되는지 확인하는 데 O(n)이 들면 전체는 O(n log 범위)입니다. "최솟값의 최대", "적어도 얼마여야" 같은 표현이 실마리입니다. git bisect가 버그가 들어온 커밋을 찾는 방법도 같은 생각입니다.`,
      keywords: ['되는지가 한 번만 바뀜', '답의 범위를 반씩', 'O(n log 범위)', 'git bisect'],
      sources: [BINARY],
    },
    {
      id: 'sort-lower-bound',
      level: 'advanced',
      question: '비교 정렬은 왜 O(n log n)보다 빠를 수 없고, 더 빠른 정렬은 언제 가능한가요?',
      answer: `n개를 늘어놓는 경우는 n!가지이고, 한 번 견주면 남은 경우가 많아야 절반으로 줄어듭니다. 하나로 좁히려면 최소 log₂(n!)번이 필요하며, 이것이 n log n에 비례합니다.

견주지 않는 방법은 이 한계를 받지 않습니다. 값의 범위가 작은 정수라면 값마다 개수를 세는 계수 정렬로 O(n + 범위)에, 자릿수가 정해져 있으면 기수 정렬로 정렬합니다. 값의 범위가 크거나 아무 기준으로나 견줘야 하면 쓸 수 없습니다.`,
      keywords: [
        '경우의 수 n!',
        '비교 한 번에 절반',
        'log₂(n!) ≈ n log n',
        '계수·기수 정렬',
        '값의 범위가 작을 때',
      ],
      sources: [MERGE, QUICK],
    },
  ],
};
