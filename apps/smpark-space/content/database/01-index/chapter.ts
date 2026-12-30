import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const LUKE = {
  title: 'Use The Index, Luke — SQL 인덱싱 안내서',
  url: 'https://use-the-index-luke.com/',
};
const LUKE_ANATOMY = {
  title: 'Use The Index, Luke — 인덱스의 구조',
  url: 'https://use-the-index-luke.com/sql/anatomy',
};
const PG_INDEX = {
  title: 'PostgreSQL 문서 — Indexes',
  url: 'https://www.postgresql.org/docs/current/indexes.html',
};
const PG_MULTI = {
  title: 'PostgreSQL 문서 — Multicolumn Indexes',
  url: 'https://www.postgresql.org/docs/current/indexes-multicolumn.html',
};
const MYSQL_INDEX = {
  title: 'MySQL 문서 — How MySQL Uses Indexes',
  url: 'https://dev.mysql.com/doc/refman/8.4/en/mysql-indexes.html',
};
const INNODB_CLUSTERED = {
  title: 'MySQL 문서 — Clustered and Secondary Indexes',
  url: 'https://dev.mysql.com/doc/refman/8.4/en/innodb-index-types.html',
};
const PG_EXPLAIN = {
  title: 'PostgreSQL 문서 — Using EXPLAIN',
  url: 'https://www.postgresql.org/docs/current/using-explain.html',
};

export const dbIndex: Chapter = {
  slug: 'index',
  order: 1,
  title: '인덱스 — 두꺼운 책의 찾아보기',
  summary:
    'B-트리 인덱스가 빠른 이유와 쓰기 비용, 카디널리티, 복합 인덱스의 컬럼 순서, 인덱스를 못 타는 쿼리, 실행 계획',
  importance: 'core',
  goals: [
    '인덱스가 빠른 이유를 B-트리로 설명할 수 있습니다.',
    '인덱스의 비용과 어떤 컬럼에 걸지 말할 수 있습니다.',
    '복합 인덱스의 컬럼 순서와 인덱스를 못 타는 경우를 설명할 수 있습니다.',
  ],
  minutes: 18,
  prerequisites: 'SELECT, WHERE를 써 본 경험',
  Note,
  deep: {
    summary: '회원 100만 명을 넣고, 데이터베이스가 책을 몇 쪽이나 넘기는지 세어 봅니다',
    minutes: 14,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'why-index-fast',
      level: 'basic',
      frequent: true,
      must: true,
      question: '인덱스란 무엇이고, 왜 조회가 빨라지나요?',
      answer: `인덱스는 테이블의 특정 컬럼 값을 정렬해 두고 각 값이 어느 행에 있는지를 가리키는 별도의 자료구조입니다. 인덱스가 없으면 조건에 맞는 행을 찾기 위해 모든 행을 읽는 풀 테이블 스캔을 해야 합니다.

대부분의 관계형 데이터베이스는 B+트리 인덱스를 씁니다. 한 노드에 정렬된 키를 많이 담아 트리의 높이가 낮기 때문에, 수백만 행이 있어도 몇 단계만 내려가면 원하는 값을 찾을 수 있고 디스크 읽기 횟수가 크게 줄어듭니다. 또 리프 노드가 정렬된 순서로 연결되어 있어 범위 검색, 정렬, 최솟값·최댓값 조회도 효율적으로 처리합니다.`,
      keywords: [
        '정렬된 별도 자료구조',
        '풀 테이블 스캔 회피',
        'B+트리',
        '낮은 높이 = 적은 디스크 읽기',
        '범위 검색·정렬에 강함',
      ],
      followUps: ['index-cost', 'composite-order'],
      sources: [LUKE_ANATOMY, PG_INDEX],
    },
    {
      id: 'index-cost',
      level: 'basic',
      frequent: true,
      question: '인덱스를 많이 만들면 안 되는 이유는? 어떤 컬럼에 거는 것이 좋나요?',
      answer: `인덱스는 별도의 저장 공간을 차지하고, 행을 삽입·수정·삭제할 때마다 관련된 모든 인덱스도 함께 갱신해야 하므로 쓰기 성능이 떨어집니다. 인덱스가 많으면 옵티마이저가 고려할 선택지가 늘어 비효율적인 계획을 고르는 경우도 생깁니다.

그래서 실제로 자주 쓰이는 WHERE 조건, 조인 컬럼, 정렬 컬럼에 걸고, 서로 다른 값이 많은 카디널리티가 높은 컬럼일수록 효과가 큽니다. 성별처럼 값의 종류가 적은 컬럼은 인덱스로 걸러도 많은 행이 남아 효과가 작습니다. 쓰기가 매우 많고 조회가 적은 테이블은 인덱스를 최소화하고, 사용되지 않는 인덱스는 주기적으로 찾아 정리합니다.`,
      keywords: [
        '저장 공간',
        '쓰기마다 인덱스 갱신',
        '옵티마이저 혼란',
        '자주 쓰는 조건·조인·정렬 컬럼',
        '카디널리티 높은 컬럼',
        '안 쓰는 인덱스 정리',
      ],
      sources: [PG_INDEX, MYSQL_INDEX],
    },
    {
      id: 'composite-order',
      level: 'practical',
      frequent: true,
      must: true,
      question: '복합 인덱스에서 컬럼 순서는 왜 중요한가요?',
      answer: `복합 인덱스는 첫 번째 컬럼으로 정렬한 뒤, 같은 값 안에서 두 번째 컬럼으로 정렬하는 식으로 만들어집니다. 그래서 인덱스는 왼쪽 컬럼부터 조건이 주어질 때 효율적으로 쓰이고, 첫 컬럼 없이 두 번째 컬럼만으로 검색하면 정렬 순서를 활용하기 어렵습니다.

일반적으로 등호로 비교하는 컬럼을 앞에, 범위 조건이나 정렬에 쓰는 컬럼을 뒤에 둡니다. 예를 들어 (user_id, created_at) 인덱스는 특정 사용자의 주문을 날짜 범위로 찾거나 최신순으로 정렬할 때 정렬 작업 없이 처리할 수 있습니다. 범위 조건이 나온 컬럼 뒤의 컬럼은 탐색 범위를 좁히는 데 쓰이기 어렵기 때문에, 실제 쿼리 패턴을 보고 순서를 정하고 EXPLAIN으로 확인합니다.`,
      keywords: [
        '왼쪽 컬럼부터 정렬',
        '선두 컬럼 없으면 비효율',
        '등호 컬럼 앞, 범위·정렬 컬럼 뒤',
        '(user_id, created_at) 예',
        '범위 이후 컬럼 제한',
        '쿼리 패턴 기준',
      ],
      followUps: ['index-not-used', 'clustered-covering'],
      sources: [PG_MULTI, LUKE],
    },
    {
      id: 'index-not-used',
      level: 'practical',
      question: '인덱스를 만들었는데 쿼리가 인덱스를 쓰지 않는 경우는?',
      answer: `인덱스 컬럼에 함수나 연산을 적용하면 정렬된 원래 값과 비교할 수 없어 인덱스를 쓰지 못합니다. YEAR(created_at) = 2026 대신 날짜 범위 조건으로 바꿔야 합니다. LIKE '%검색어'처럼 앞부분이 와일드카드인 검색, 컬럼과 비교 값의 타입이 달라 암묵적 형 변환이 일어나는 경우, 복합 인덱스의 선두 컬럼이 조건에 없는 경우, 서로 다른 컬럼을 OR로 묶은 경우도 흔한 원인입니다.

또 조건에 맞는 행이 테이블의 상당 부분이면 옵티마이저가 인덱스를 거쳐 행을 하나씩 찾는 것보다 전체를 읽는 것이 빠르다고 판단해 일부러 쓰지 않기도 하고, 통계 정보가 오래되어 잘못 판단하기도 합니다. EXPLAIN으로 실제 계획을 확인하고 필요하면 통계를 갱신합니다.`,
      keywords: [
        '컬럼 가공(함수·연산)',
        "LIKE '%...'",
        '암묵적 형 변환',
        '선두 컬럼 누락',
        'OR 조건',
        '높은 선택 비율·오래된 통계',
        'EXPLAIN',
      ],
      sources: [PG_EXPLAIN, MYSQL_INDEX],
    },
    {
      id: 'clustered-covering',
      level: 'advanced',
      question:
        '클러스터드 인덱스와 커버링 인덱스란? 기본 키로 무작위 UUID를 쓰면 어떤 문제가 있나요?',
      answer: `클러스터드 인덱스는 테이블의 실제 행이 그 인덱스의 순서대로 저장되는 인덱스로, MySQL InnoDB에서는 기본 키가 클러스터드 인덱스입니다. 보조 인덱스의 리프에는 행의 기본 키 값이 저장되어, 보조 인덱스로 찾은 뒤 기본 키로 다시 행을 찾아갑니다. 커버링 인덱스는 쿼리에 필요한 모든 컬럼이 인덱스에 포함되어, 테이블 행을 읽지 않고 인덱스만으로 결과를 만들 수 있는 경우로 조회를 크게 빠르게 합니다.

InnoDB에서 무작위 UUID를 기본 키로 쓰면 새 행이 클러스터드 인덱스의 임의 위치에 삽입되어 페이지 분할과 단편화가 잦아지고 쓰기 성능과 캐시 효율이 떨어집니다. 또 모든 보조 인덱스에 긴 기본 키가 저장되어 인덱스가 커집니다. 그래서 자동 증가 정수나 시간 순서를 가진 UUIDv7 같은 값을 쓰는 것이 좋습니다.`,
      keywords: [
        '클러스터드 = 행이 인덱스 순서로 저장',
        'InnoDB 기본 키',
        '보조 인덱스 → 기본 키로 재탐색',
        '커버링 = 인덱스만으로 응답',
        '무작위 UUID = 페이지 분할·단편화',
        '보조 인덱스 비대·UUIDv7',
      ],
      sources: [INNODB_CLUSTERED, LUKE],
    },
  ],
};
