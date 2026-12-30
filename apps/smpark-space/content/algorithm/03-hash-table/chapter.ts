import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const HASH_TABLES = {
  title: 'Princeton Algorithms — Hash Tables',
  url: 'https://algs4.cs.princeton.edu/34hash/',
};
const HASH_MAP = {
  title: 'Java 문서 — HashMap',
  url: 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/HashMap.html',
};
const MDN_MAP = {
  title: 'MDN — Map(객체와 비교 포함)',
  url: 'https://developer.mozilla.org/ko/docs/Web/JavaScript/Reference/Global_Objects/Map',
};
const V8_HASH = {
  title: 'V8 — Optimizing hash tables: hiding the hash code',
  url: 'https://v8.dev/blog/hash-code',
};
const PYTHON_COMPLEXITY = {
  title: 'Python Wiki — TimeComplexity',
  url: 'https://wiki.python.org/moin/TimeComplexity',
};

export const hashTable: Chapter = {
  slug: 'hash-table',
  order: 3,
  title: '해시 테이블 — 이름으로 칸을 정하는 택배 보관함',
  summary: '해시 함수와 버킷, 충돌 처리, 적재율과 재해싱, equals와 hashCode, Map과 객체',
  importance: 'core',
  goals: [
    '해시 테이블이 왜 평균 O(1)이고 언제 O(n)이 되는지 설명할 수 있습니다.',
    '충돌을 처리하는 두 가지 방법과 재해싱을 말할 수 있습니다.',
    '이중 반복을 해시 테이블로 줄일 수 있습니다.',
  ],
  minutes: 14,
  prerequisites: '1장(시간 복잡도), 2장(배열과 연결 리스트)',
  Note,
  deep: {
    summary:
      '보관함을 스무 줄로 만들어 몇 명이 몰리는지 세고, 4백만 개를 넣으며 칸을 늘리는 순간의 멈칫을 잽니다.',
    minutes: 11,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'how-hash-table-works',
      level: 'basic',
      frequent: true,
      must: true,
      question: '해시 테이블은 어떻게 동작하고, 왜 빠른가요?',
      answer: `해시 함수로 키를 정수로 바꾸고, 칸 수로 나눈 나머지를 배열의 칸 번호로 씁니다. 넣을 때와 찾을 때 같은 계산을 하므로 처음부터 뒤지지 않고 그 칸으로 바로 갑니다. 그래서 평균 O(1)입니다.

다른 키가 같은 칸으로 갈 수 있어서 키도 함께 저장하고, 칸을 연 뒤 키가 정말 같은지 확인합니다. 키가 한 칸에 몰리면 그 안을 모두 봐야 하므로 최악은 O(n)입니다. 값이 흩어져 있어 정렬된 순서나 범위로 찾는 일에는 맞지 않습니다.`,
      keywords: ['키 → 정수 → 칸 번호', '평균 O(1)', '키도 저장해 확인', '최악 O(n)', '순서 없음'],
      followUps: ['hash-collision', 'hash-vs-tree'],
      sources: [HASH_TABLES, HASH_MAP],
    },
    {
      id: 'hash-collision',
      level: 'basic',
      frequent: true,
      must: true,
      question: '해시 충돌은 무엇이고, 어떻게 해결하나요?',
      answer: `다른 두 키가 같은 칸으로 계산되는 일입니다. 가능한 키는 끝없이 많고 칸은 정해져 있어 피할 수 없습니다.

체이닝은 한 칸에 연결 리스트 등으로 여러 개를 이어 둡니다. 개방 주소법은 그 칸이 차 있으면 정해진 순서로 다음 빈 칸을 찾습니다. 체이닝은 칸 수보다 많이 담아도 천천히 느려지고, 개방 주소법은 메모리가 이어져 있어 빠르지만 많이 찰수록 급격히 느려집니다. Java의 HashMap은 체이닝을 쓰고, 한 칸이 길어지면 트리로 바꿔 최악을 O(log n)으로 줄입니다. 어느 쪽이든 적재율이 높아지면 칸을 늘려 충돌을 줄입니다.`,
      keywords: ['피할 수 없음', '체이닝', '개방 주소법', '트리로 바꾸기', '적재율'],
      followUps: ['equals-hashcode', 'hash-vs-tree'],
      sources: [HASH_TABLES, HASH_MAP],
    },
    {
      id: 'equals-hashcode',
      level: 'practical',
      frequent: true,
      question: 'Java에서 equals를 재정의하면 왜 hashCode도 재정의해야 하나요?',
      answer: `HashMap과 HashSet은 먼저 hashCode로 칸을 고르고, 그 칸 안에서 equals로 같은 키인지 확인합니다. equals만 재정의하면 내용이 같은 두 객체가 서로 다른 해시 값을 가져 다른 칸으로 가고, 넣은 값을 찾지 못하거나 중복이 들어갑니다.

그래서 equals가 같다고 하면 hashCode도 같아야 한다는 규칙이 있습니다. 거꾸로 hashCode가 같아도 equals는 다를 수 있습니다. 두 메서드는 같은 필드로 만들고, 넣은 뒤 바뀔 수 있는 필드는 피합니다. record를 쓰면 둘 다 자동으로 만들어집니다.`,
      keywords: [
        'hashCode로 칸, equals로 확인',
        '같으면 해시도 같아야',
        '같은 필드로',
        '바뀌지 않는 키',
        'record',
      ],
      sources: [HASH_MAP],
    },
    {
      id: 'join-with-map',
      level: 'practical',
      question: '주문 1만 건에 회원 정보 1만 건을 붙이는 코드가 느립니다. 어떻게 고치나요?',
      answer: `주문마다 users.find로 회원을 찾고 있다면 최대 1만 × 1만, 1억 번을 견줍니다. 회원 목록을 한 번 돌며 id를 키로 하는 Map을 만들고, 주문을 돌며 get으로 찾으면 2만 번 정도로 줄어듭니다.

대신 Map을 담을 메모리가 듭니다. 데이터가 DB에 있다면 코드로 붙이기보다 조인이나 id 목록으로 한 번에 가져오는 방법을 먼저 봅니다. id가 한쪽은 숫자, 한쪽은 문자열이면 Map에서 다른 키가 되므로 종류를 맞춥니다.`,
      keywords: [
        'find 반복은 O(n × m)',
        'Map으로 O(n + m)',
        '메모리와 맞바꿈',
        'DB 조인 먼저',
        '키의 종류 맞추기',
      ],
      sources: [MDN_MAP, PYTHON_COMPLEXITY],
    },
    {
      id: 'object-vs-map',
      level: 'practical',
      question: '자바스크립트에서 객체 대신 Map을 쓰는 것이 나은 때는 언제인가요?',
      answer: `키가 실행 중에 정해지고 자주 넣고 뺄 때입니다. 객체의 키는 문자열과 심벌만 되지만 Map은 어떤 값이든 됩니다. 객체는 toString 같은 물려받은 이름이 있어 사용자 입력을 키로 쓰면 충돌하거나 __proto__를 이용한 공격에 노출될 수 있는데, Map에는 그런 문제가 없습니다. 또 size로 개수를 바로 알고 넣은 순서대로 돕니다.

모양이 정해진 데이터나 JSON으로 주고받을 값은 객체가 편합니다. Map의 객체 키는 내용이 아니라 같은 객체인지로 견주므로, 내용으로 찾으려면 문자열이나 숫자로 바꿔 씁니다.`,
      keywords: [
        '실행 중에 정해지는 키',
        '어떤 값이든 키',
        '물려받은 이름 문제',
        '넣은 순서·size',
        'JSON은 객체',
      ],
      sources: [MDN_MAP, V8_HASH],
    },
    {
      id: 'hash-vs-tree',
      level: 'advanced',
      question: 'O(1)인 해시가 있는데 왜 데이터베이스 인덱스는 주로 B-트리를 쓰나요?',
      answer: `해시는 키 하나를 정확히 찾는 일만 빠릅니다. 값이 흩어져 있어 범위 조건, 정렬, 앞부분 일치 검색에 쓸 수 없습니다. DB 질의에는 기간 조회나 최신순 정렬처럼 순서가 필요한 일이 많습니다.

B-트리는 정렬된 채로 저장되어 이런 질의를 모두 돕고, 하나를 찾는 일도 몇 단계면 끝납니다. 가지가 넓어 층이 낮으므로 디스크를 읽는 횟수도 적습니다. 또 해시는 커질 때 전체를 다시 배치해야 해 부담이 큽니다. 같은 까닭으로 메모리에서도 정렬된 순서가 필요하면 HashMap 대신 TreeMap을 씁니다.`,
      keywords: ['해시는 정확히 일치만', '범위·정렬', 'B-트리는 정렬 저장', '낮은 높이', 'TreeMap'],
      sources: [HASH_TABLES, HASH_MAP],
    },
  ],
};
