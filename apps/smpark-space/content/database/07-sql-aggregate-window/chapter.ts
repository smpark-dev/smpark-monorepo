import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const AGG = {
  title: 'PostgreSQL 문서 — Aggregate Functions(튜토리얼)',
  url: 'https://www.postgresql.org/docs/current/tutorial-agg.html',
};
const AGGF = {
  title: 'PostgreSQL 문서 — Aggregate Functions',
  url: 'https://www.postgresql.org/docs/current/functions-aggregate.html',
};
const WINT = {
  title: 'PostgreSQL 문서 — Window Functions(튜토리얼)',
  url: 'https://www.postgresql.org/docs/current/tutorial-window.html',
};
const WINF = {
  title: 'PostgreSQL 문서 — Window Functions',
  url: 'https://www.postgresql.org/docs/current/functions-window.html',
};
const SUB = {
  title: 'PostgreSQL 문서 — Subquery Expressions',
  url: 'https://www.postgresql.org/docs/current/functions-subquery.html',
};
const WITH = {
  title: 'PostgreSQL 문서 — WITH Queries',
  url: 'https://www.postgresql.org/docs/current/queries-with.html',
};
const SELECT = {
  title: 'PostgreSQL 문서 — SELECT',
  url: 'https://www.postgresql.org/docs/current/sql-select.html',
};
const CMP = {
  title: 'PostgreSQL 문서 — Comparison Functions',
  url: 'https://www.postgresql.org/docs/current/functions-comparison.html',
};

const UPSERT = {
  title: 'PostgreSQL 문서 — INSERT(ON CONFLICT)',
  url: 'https://www.postgresql.org/docs/current/sql-insert.html',
};
const MATVIEW = {
  title: 'PostgreSQL 문서 — Materialized Views',
  url: 'https://www.postgresql.org/docs/current/rules-materializedviews.html',
};

export const sqlAggregateWindow: Chapter = {
  slug: 'sql-aggregate-window',
  order: 7,
  title: 'SQL 집계와 윈도 함수 — 영수증 더미 정리하기',
  summary:
    'GROUP BY와 HAVING, 읽는 순서, NULL의 함정, 윈도 함수, 서브쿼리와 CTE, 미리 세어 두는 요약 표',
  importance: 'frequent',
  goals: [
    'WHERE와 HAVING, GROUP BY를 가려 쓰고 실행 순서로 설명할 수 있습니다.',
    'NULL 때문에 결과가 틀리는 자리를 짚을 수 있습니다.',
    '그룹마다 상위 몇 개를 윈도 함수로 뽑을 수 있습니다.',
    '느린 통계를 요약 표로 바꾸고, 그 숫자를 맞게 지키는 법을 말할 수 있습니다.',
  ],
  minutes: 21,
  prerequisites: '5장(조인과 쿼리 최적화)',
  Note,
  deep: {
    summary: '집계와 NULL, 윈도 함수를 100만 줄에 돌려 시간과 조용히 틀리는 숫자를 확인했습니다.',
    minutes: 14,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'where-having',
      level: 'basic',
      frequent: true,
      question: 'WHERE와 HAVING의 차이는 무엇인가요?',
      answer: `WHERE는 묶기 전에 행을 거르고, HAVING은 GROUP BY로 묶은 뒤 그룹을 거릅니다. SUM이나 COUNT 같은 집계 결과는 묶어야 나오므로 WHERE에는 쓸 수 없고 HAVING에 씁니다.

행 하나만 보고 거를 수 있는 조건은 WHERE에 둡니다. 미리 줄여야 묶을 양이 적고 인덱스도 쓸 수 있기 때문입니다.`,
      keywords: ['묶기 전 행', '묶은 뒤 그룹', '집계 조건은 HAVING', '먼저 줄이면 빠름'],
      followUps: ['execution-order'],
      sources: [AGG, SELECT],
    },
    {
      id: 'execution-order',
      level: 'basic',
      frequent: true,
      question: 'SQL은 어떤 순서로 실행되나요?',
      answer: `뜻으로는 FROM과 JOIN, WHERE, GROUP BY, HAVING, SELECT와 윈도 함수, DISTINCT, ORDER BY, LIMIT 순서입니다. 그래서 SELECT에서 붙인 별명을 WHERE에서는 쓸 수 없고 ORDER BY에서는 쓸 수 있습니다. 윈도 함수 결과로 거르려면 서브쿼리나 CTE로 한 번 감쌉니다.

실제로는 데이터베이스가 결과가 같은 범위에서 순서를 바꿔 더 빠르게 실행합니다. 실제 순서는 실행 계획으로 봅니다.`,
      keywords: ['FROM부터', 'SELECT는 뒤쪽', '별명은 WHERE 불가', '실제 순서는 실행 계획'],
      followUps: ['top-n-per-group'],
      sources: [SELECT],
    },
    {
      id: 'null-traps',
      level: 'practical',
      frequent: true,
      question: 'NULL 때문에 생기는 실수에는 어떤 것이 있나요?',
      answer: `NULL은 모른다는 뜻이라 등호로 견주면 참도 거짓도 아니고, WHERE는 참인 것만 남깁니다. IS NULL로 찾아야 합니다. COUNT에 컬럼을 넣으면 NULL은 세지 않고 AVG도 빼고 나눕니다. 행이 없을 때 SUM은 0이 아니라 NULL입니다.

NOT IN의 목록에 NULL이 하나라도 있으면 결과가 모두 사라지므로 NOT EXISTS를 씁니다. LEFT JOIN한 오른쪽 표의 조건을 WHERE에 쓰면 짝 없는 행이 빠져 INNER JOIN처럼 되므로 ON에 적습니다.`,
      keywords: ['IS NULL', 'COUNT(컬럼)은 건너뜀', 'NOT IN의 함정', 'NOT EXISTS', 'ON에 조건'],
      followUps: ['join-inflation'],
      sources: [CMP, AGGF, SUB],
    },
    {
      id: 'rank-functions',
      level: 'basic',
      question: 'ROW_NUMBER, RANK, DENSE_RANK는 어떻게 다른가요?',
      answer: `값이 같을 때 다릅니다. 50, 30, 30, 20이면 ROW_NUMBER는 1, 2, 3, 4로 겹치지 않게 매기고, RANK는 1, 2, 2, 4로 같은 순위만큼 건너뛰고, DENSE_RANK는 1, 2, 2, 3으로 건너뛰지 않습니다.

그룹마다 한 행만 고를 때는 ROW_NUMBER를, 세 번째로 큰 값처럼 값의 순서를 셀 때는 DENSE_RANK를 씁니다. ROW_NUMBER는 값이 같으면 순서가 정해지지 않으므로 id처럼 겹치지 않는 컬럼을 정렬 끝에 더합니다.`,
      keywords: ['겹치지 않는 번호', '건너뛰는 순위', '건너뛰지 않는 순위', '정렬에 id 추가'],
      followUps: ['top-n-per-group'],
      sources: [WINF],
    },
    {
      id: 'top-n-per-group',
      level: 'practical',
      frequent: true,
      question: '고객마다 가장 최근 주문 한 건을 뽑으려면 어떻게 하나요?',
      answer: `윈도 함수로 고객별로 나누고 주문 시각을 거꾸로 정렬해 ROW_NUMBER를 매긴 뒤, 서브쿼리로 감싸 1번만 고릅니다. GROUP BY와 MAX로는 가장 최근 시각만 나오고 그 주문의 다른 컬럼은 알 수 없어 다시 조인해야 합니다. 시각이 같은 주문이 있으면 두 건이 나올 수도 있습니다.

고객이 적고 주문이 아주 많다면 고객마다 인덱스로 한 건씩 찾는 LATERAL 조인이 더 빠를 수 있습니다. 고객 번호와 주문 시각을 묶은 인덱스를 두고 실행 계획으로 견줍니다.`,
      keywords: [
        'PARTITION BY',
        'ROW_NUMBER = 1',
        '서브쿼리로 감싸기',
        'GROUP BY는 재조인 필요',
        '복합 인덱스',
      ],
      followUps: ['running-total'],
      sources: [WINT, WINF],
    },
    {
      id: 'join-inflation',
      level: 'advanced',
      question: '조인한 뒤 합계를 냈더니 실제보다 큽니다. 왜 그런가요?',
      answer: `한쪽이 여러 줄인 표를 둘 이상 조인하면 줄이 곱해집니다. 주문 하나에 상품 셋과 쿠폰 둘이 있으면 여섯 줄이 되고, 상품 금액이 두 번씩 더해집니다. DISTINCT로 고치면 금액이 같은 다른 상품까지 하나로 쳐서 다시 틀립니다.

상품과 쿠폰을 각각 주문별로 먼저 합쳐 한 줄로 만든 다음 조인합니다. 조인 전후의 행 수를 견주면 곱해졌는지 바로 드러납니다.`,
      keywords: ['행이 곱해짐', 'DISTINCT는 답이 아님', '먼저 집계하고 조인', '행 수 확인'],
      sources: [AGGF, WITH],
    },
    {
      id: 'summary-table',
      level: 'practical',
      frequent: true,
      question: '일 년 치 통계 화면이 너무 느립니다. 어떻게 하겠습니까?',
      answer: `먼저 실행 계획에서 읽는 줄 수를 봅니다. 조건과 인덱스로 줄일 수 있으면 그것부터 합니다. 정말로 일 년 치를 다 읽어야 하는 통계라면 하루나 한 달 단위로 미리 세어 둔 요약 표를 만들고, 화면은 그 표를 읽게 합니다. 오늘 것이 필요하면 오늘 치만 원본에서 세어 더합니다.

요약은 더하지 않고 그날을 새로 세어 덮어씁니다. 그래야 작업이 두 번 돌아도 같습니다. 늦게 취소되거나 고쳐지는 데이터가 있으므로 최근 며칠은 다시 셉니다.

얻는 것은 속도이고, 잃는 것은 실시간성과 단순함입니다. 원본과 숫자를 맞춰 보는 일이 새로 생깁니다. 또 순 방문자처럼 겹치지 않게 센 수는 날마다의 값을 더할 수 없습니다.`,
      keywords: [
        '읽는 줄 수 먼저',
        '하루, 한 달 단위 요약 표',
        'UPSERT로 덮어쓰기',
        '최근 며칠 다시 세기',
        '순 방문자는 못 더함',
      ],
      followUps: ['top-n-per-group'],
      sources: [UPSERT, MATVIEW],
    },
    {
      id: 'running-total',
      level: 'advanced',
      question: '윈도 함수로 누적 합계를 구할 때 주의할 점은 무엇인가요?',
      answer: `ORDER BY만 적으면 기본 범위가 지금 행과 정렬 값이 같은 행까지 모두 포함합니다. 같은 날짜가 두 줄이면 첫 줄부터 그날의 합이 모두 더해집니다. 한 줄씩 쌓으려면 ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW를 적고, 정렬에 겹치지 않는 컬럼을 더합니다.

LAST_VALUE가 자기 자신을 돌려주는 것도 범위가 지금 행에서 끝나기 때문입니다. 범위를 끝까지 넓히거나 거꾸로 정렬해 FIRST_VALUE를 씁니다.`,
      keywords: ['기본 범위는 RANGE', '같은 값까지 포함', 'ROWS로 지정', 'LAST_VALUE 함정'],
      sources: [WINF, WINT],
    },
  ],
};
