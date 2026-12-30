import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const PG_JOIN = {
  title: 'PostgreSQL 문서 — Joins Between Tables',
  url: 'https://www.postgresql.org/docs/current/tutorial-join.html',
};
const PG_TABLE_EXPR = {
  title: 'PostgreSQL 문서 — Table Expressions(JOIN 종류)',
  url: 'https://www.postgresql.org/docs/current/queries-table-expressions.html',
};
const LUKE_JOIN = {
  title: 'Use The Index, Luke — Join',
  url: 'https://use-the-index-luke.com/sql/join',
};
const LUKE_NO_OFFSET = {
  title: 'Use The Index, Luke — No Offset',
  url: 'https://use-the-index-luke.com/no-offset',
};
const DJANGO_SELECT_RELATED = {
  title: 'Django 문서 — select_related / prefetch_related',
  url: 'https://docs.djangoproject.com/en/5.2/ref/models/querysets/#select-related',
};
const PRISMA_PERF = {
  title: 'Prisma 문서 — Query optimization(N+1)',
  url: 'https://www.prisma.io/docs/orm/prisma-client/queries/query-optimization-performance',
};
const PG_EXPLAIN = {
  title: 'PostgreSQL 문서 — Using EXPLAIN',
  url: 'https://www.postgresql.org/docs/current/using-explain.html',
};

export const queryOptimization: Chapter = {
  slug: 'query-optimization',
  order: 5,
  title: '조인과 쿼리 최적화 — 장보기 목록',
  summary:
    'INNER·LEFT JOIN, ORM의 N+1 문제와 해결, OFFSET과 커서 페이지네이션, 흔한 쿼리 개선, 실행 계획 읽기',
  importance: 'frequent',
  goals: [
    'INNER JOIN과 LEFT JOIN의 차이를 예로 설명할 수 있습니다.',
    'N+1 문제가 왜 생기고 어떻게 고치는지 말할 수 있습니다.',
    'OFFSET 페이지네이션이 느린 이유와 커서 방식을 설명할 수 있습니다.',
  ],
  minutes: 15,
  prerequisites: '1장(인덱스), 3장(정규화)',
  Note,
  deep: {
    summary:
      'N+1, OFFSET, 조인 방법을 가까운 곳과 먼 곳에서 재고 실행 계획으로 까닭을 확인했습니다.',
    minutes: 10,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'inner-vs-left',
      level: 'basic',
      frequent: true,
      must: true,
      question: 'INNER JOIN과 LEFT JOIN의 차이는?',
      answer: `INNER JOIN은 조인 조건을 만족하는 행이 양쪽 테이블에 모두 있을 때만 결과에 포함합니다. 예를 들어 회원과 주문을 INNER JOIN하면 주문이 있는 회원만 나옵니다.

LEFT JOIN은 왼쪽 테이블의 모든 행을 결과에 남기고, 오른쪽에 일치하는 행이 없으면 오른쪽 컬럼을 NULL로 채웁니다. 그래서 주문이 없는 회원까지 포함한 목록을 만들거나, WHERE 오른쪽.id IS NULL 조건으로 한 번도 주문하지 않은 회원을 찾는 데 씁니다. 1:N 관계를 조인하면 결과 행이 늘어나므로 개수를 셀 때 중복에 주의하고, 조인 컬럼에는 인덱스를 둡니다.`,
      keywords: [
        'INNER = 양쪽 일치만',
        'LEFT = 왼쪽 전부 + NULL',
        'IS NULL로 짝 없는 행 찾기',
        '1:N은 행 증가',
        '조인 컬럼 인덱스',
      ],
      followUps: ['join-algorithms', 'n-plus-one'],
      sources: [PG_JOIN, PG_TABLE_EXPR],
    },
    {
      id: 'n-plus-one',
      level: 'basic',
      frequent: true,
      question: 'N+1 문제란 무엇이고, 어떻게 해결하나요?',
      answer: `N+1 문제는 목록을 조회하는 쿼리 1번을 실행한 뒤, 목록의 각 항목마다 연관된 데이터를 가져오는 쿼리가 따로 N번 실행되는 문제입니다. ORM의 지연 로딩으로 반복문 안에서 연관 객체에 접근할 때 흔히 생기며, 데이터가 적은 개발 환경에서는 드러나지 않다가 운영에서 요청 하나에 수백 개의 쿼리가 나가 느려집니다.

해결 방법은 처음 조회할 때 연관 데이터를 조인으로 함께 가져오는 것(JPA의 fetch join이나 EntityGraph, Prisma의 include, Django의 select_related)과, 연관 데이터의 id를 모아 IN 절로 한 번에 가져오는 묶음 조회(배치 사이즈 설정, prefetch_related, DataLoader)가 있습니다. 목록 화면에 필요한 컬럼만 고르는 전용 조회를 만들기도 하며, 개발 환경에서 SQL 로그나 APM으로 요청당 쿼리 수를 확인해 조기에 발견합니다.`,
      keywords: [
        '목록 1번 + 항목마다 N번',
        '지연 로딩·반복문',
        '운영에서 드러남',
        'fetch join·include·select_related',
        'IN 묶음 조회·DataLoader',
        'SQL 로그로 발견',
      ],
      followUps: ['offset-cursor'],
      sources: [PRISMA_PERF, DJANGO_SELECT_RELATED],
    },
    {
      id: 'offset-cursor',
      level: 'practical',
      frequent: true,
      must: true,
      question: 'OFFSET 페이지네이션은 왜 느려지고, 커서 페이지네이션은 어떻게 다른가요?',
      answer: `LIMIT 20 OFFSET 200000은 데이터베이스가 정렬 순서대로 앞의 20만 행을 실제로 읽고 버린 뒤 다음 20행을 돌려주므로, 뒤 페이지로 갈수록 읽는 양이 늘어 느려집니다. 또 페이지를 넘기는 사이 새 행이 추가되거나 삭제되면 같은 항목이 다시 나오거나 빠지는 문제가 있습니다.

커서(키셋) 페이지네이션은 마지막으로 본 항목의 정렬 값을 기억해 WHERE id < 마지막id ORDER BY id DESC LIMIT 20처럼 그 다음부터 가져옵니다. 정렬 컬럼에 인덱스가 있으면 해당 위치에서 바로 시작하므로 몇 번째 페이지든 속도가 일정하고 중간 변경에도 밀리지 않습니다. 대신 특정 페이지 번호로 바로 이동하기 어렵고, 정렬 값이 겹칠 수 있으면 (created_at, id)처럼 유일한 값을 함께 써야 합니다. 그래서 무한 스크롤이나 API에는 커서 방식, 데이터가 적은 관리자 화면에는 OFFSET을 씁니다.`,
      keywords: [
        'OFFSET = 앞 행을 읽고 버림',
        '뒤 페이지일수록 느림',
        '중간 변경 시 중복·누락',
        '커서 = 마지막 값 다음부터',
        '인덱스로 바로 시작·일정한 속도',
        '페이지 이동 어려움·유일한 정렬 키',
      ],
      followUps: ['read-explain', 'find-slow-query'],
      sources: [LUKE_NO_OFFSET],
    },
    {
      id: 'find-slow-query',
      level: 'practical',
      question: '느린 쿼리는 어떻게 찾고 개선하나요?',
      answer: `먼저 측정으로 찾습니다. 데이터베이스의 슬로 쿼리 로그나 PostgreSQL의 pg_stat_statements, APM 도구로 실행 시간이 길거나 자주 실행되어 총 시간이 큰 쿼리, 요청당 쿼리 수가 많은 API를 찾습니다.

그다음 EXPLAIN ANALYZE로 실행 계획을 보고 전체 테이블 스캔, 비효율적인 조인 방식, 디스크로 넘친 정렬, 예상 행 수와 실제 행 수의 큰 차이 같은 원인을 확인합니다. 원인에 따라 조건과 정렬에 맞는 인덱스를 추가하거나, 컬럼 가공처럼 인덱스를 못 쓰게 하는 조건을 고치고, N+1을 조인이나 묶음 조회로 바꾸며, 필요한 컬럼만 조회하고, 오래된 통계는 갱신합니다. 개선 후에는 같은 조건에서 다시 측정해 효과를 확인합니다.`,
      keywords: [
        '슬로 쿼리 로그·pg_stat_statements·APM',
        '총 시간·쿼리 수',
        'EXPLAIN ANALYZE',
        '전체 스캔·조인 방식·정렬·행 수 차이',
        '인덱스·조건 수정·N+1·컬럼 축소·통계 갱신',
        '전후 측정',
      ],
      sources: [PG_EXPLAIN],
    },
    {
      id: 'join-algorithms',
      level: 'advanced',
      question: 'DB는 조인을 어떤 방식으로 처리하나요? (Nested Loop, Hash, Merge)',
      answer: `Nested Loop Join은 바깥 테이블의 행마다 안쪽 테이블에서 일치하는 행을 찾는 방식으로, 바깥 행이 적고 안쪽 조인 컬럼에 인덱스가 있으면 매우 빠르지만, 안쪽에 인덱스가 없으면 행 수의 곱만큼 비교해 크게 느려집니다.

Hash Join은 한쪽 테이블로 조인 키의 해시 테이블을 메모리에 만든 뒤 다른 쪽을 읽으며 찾는 방식으로, 인덱스 없이 큰 테이블끼리 등호 조인할 때 효율적이지만 해시 테이블을 만들 메모리가 필요합니다. Merge Join은 양쪽을 조인 키로 정렬한 뒤 나란히 훑으며 맞추는 방식으로, 이미 정렬되어 있거나 인덱스 순서로 읽을 수 있을 때 좋습니다. 옵티마이저는 통계를 바탕으로 이 중 하나를 고르므로, 실행 계획에서 선택된 방식과 예상 행 수가 실제와 맞는지 확인하는 것이 중요합니다. MySQL은 오랫동안 Nested Loop 계열만 썼고 8.0.18부터 Hash Join을 지원합니다.`,
      keywords: [
        'Nested Loop = 바깥 행마다 안쪽 탐색',
        '안쪽 인덱스 중요',
        'Hash Join = 해시 테이블, 큰 테이블 등호 조인',
        'Merge Join = 정렬 후 병합',
        '옵티마이저가 통계로 선택',
        '예상·실제 행 수 확인',
      ],
      sources: [LUKE_JOIN, PG_EXPLAIN],
    },
    {
      id: 'read-explain',
      level: 'practical',
      frequent: true,
      must: true,
      question: '실행 계획(EXPLAIN)을 볼 때 무엇부터 보나요?',
      answer: `가장 안쪽 단계부터 바깥으로 읽으면서, 실제 시간이 갑자기 커지는 곳을 찾습니다. PostgreSQL의 EXPLAIN ANALYZE는 쿼리를 실제로 실행해 단계별 시간과 행 수를 보여 줍니다.

큰 테이블에서 적은 결과를 얻는데 Seq Scan이고 버린 행이 많으면 인덱스를 봅니다. 예상 행 수와 실제 행 수가 크게 다르면 통계가 낡은 것일 수 있어 ANALYZE로 갱신합니다. loops가 크면 시간에 곱해서 읽습니다.

Sort가 크면 정렬 순서까지 맞는 복합 인덱스로 없앨 수 있는지 봅니다. MySQL이라면 type이 ALL인지, Extra에 Using filesort가 있는지 봅니다. 고친 뒤에는 같은 쿼리로 다시 확인합니다.`,
      keywords: [
        '안쪽부터 읽기',
        '시간이 커지는 단계',
        '버린 행 수',
        '예상과 실제 행 수',
        'loops 곱하기',
        'type ALL, filesort',
      ],
      followUps: ['find-slow-query'],
      sources: [
        {
          title: 'PostgreSQL — Using EXPLAIN',
          url: 'https://www.postgresql.org/docs/current/using-explain.html',
        },
      ],
    },
  ],
};
