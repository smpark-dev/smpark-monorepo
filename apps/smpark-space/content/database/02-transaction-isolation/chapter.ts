import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const PG_TX = {
  title: 'PostgreSQL 문서 — Transactions',
  url: 'https://www.postgresql.org/docs/current/tutorial-transactions.html',
};
const PG_ISO = {
  title: 'PostgreSQL 문서 — Transaction Isolation',
  url: 'https://www.postgresql.org/docs/current/transaction-iso.html',
};
const PG_MVCC = {
  title: 'PostgreSQL 문서 — MVCC 소개',
  url: 'https://www.postgresql.org/docs/current/mvcc-intro.html',
};
const MYSQL_ISO = {
  title: 'MySQL 문서 — Transaction Isolation Levels',
  url: 'https://dev.mysql.com/doc/refman/8.4/en/innodb-transaction-isolation-levels.html',
};
const MYSQL_LOCK = {
  title: 'MySQL 문서 — InnoDB Locking',
  url: 'https://dev.mysql.com/doc/refman/8.4/en/innodb-locking.html',
};
const CRITIQUE = {
  title: 'Berenson 외 — A Critique of ANSI SQL Isolation Levels',
  url: 'https://www.microsoft.com/en-us/research/publication/a-critique-of-ansi-sql-isolation-levels/',
};

export const transactionIsolation: Chapter = {
  slug: 'transaction-isolation',
  order: 2,
  title: '트랜잭션과 격리 수준 — 은행 장부와 연필',
  summary:
    'ACID, 동시 실행에서 생기는 이상 현상, 네 가지 격리 수준과 DB별 기본값, MVCC, 트랜잭션을 짧게 유지하는 법',
  importance: 'core',
  goals: [
    'ACID의 네 가지 성질을 예와 함께 설명할 수 있습니다.',
    '격리 수준별로 막는 이상 현상을 표로 말할 수 있습니다.',
    'MVCC가 무엇이고 왜 쓰는지 설명할 수 있습니다.',
  ],
  minutes: 18,
  prerequisites: '1장(인덱스), 백엔드 3장(동시성과 멱등성)',
  Note,
  deep: {
    summary: '창 두 개로 같은 장부를 만지며, 줄에 숨은 표시까지 열어 봅니다',
    minutes: 14,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'acid',
      level: 'basic',
      frequent: true,
      must: true,
      question: '트랜잭션의 ACID를 설명해 주세요.',
      answer: `원자성은 트랜잭션의 작업이 모두 반영되거나 하나도 반영되지 않아야 한다는 성질로, 중간에 실패하면 롤백해 시작 전 상태로 되돌립니다. 일관성은 트랜잭션이 끝난 뒤에도 제약 조건과 업무 규칙을 만족하는 올바른 상태여야 한다는 성질입니다.

격리성은 동시에 실행되는 트랜잭션들이 서로의 중간 결과에 영향을 받지 않는 것처럼 동작해야 한다는 성질로, 잠금이나 MVCC와 격리 수준으로 정도를 조절합니다. 지속성은 커밋된 결과는 장애가 나도 사라지지 않아야 한다는 성질로, 데이터 변경 전에 로그를 디스크에 먼저 기록하는 WAL(redo log) 방식으로 보장합니다.`,
      keywords: [
        '원자성 = 전부 아니면 전무·롤백',
        '일관성 = 제약·규칙 유지',
        '격리성 = 동시 실행 간섭 방지',
        '지속성 = 커밋 결과 보존',
        'WAL·redo log',
      ],
      followUps: ['isolation-levels'],
      sources: [PG_TX],
    },
    {
      id: 'isolation-levels',
      level: 'basic',
      frequent: true,
      must: true,
      question: '트랜잭션 격리 수준의 종류와 각 수준에서 발생할 수 있는 문제는?',
      answer: `SQL 표준은 네 가지 격리 수준을 정의합니다. READ UNCOMMITTED는 다른 트랜잭션이 커밋하지 않은 값까지 읽을 수 있어 더티 리드가 생깁니다. READ COMMITTED는 커밋된 값만 읽어 더티 리드를 막지만, 한 트랜잭션 안에서 같은 행을 다시 읽으면 값이 달라지는 반복 불가능한 읽기가 생길 수 있습니다.

REPEATABLE READ는 한 번 읽은 행은 다시 읽어도 같은 값을 보장하지만, 표준상으로는 같은 조건의 조회에 새 행이 나타나는 팬텀 리드가 생길 수 있습니다. SERIALIZABLE은 트랜잭션들이 순서대로 하나씩 실행된 것과 같은 결과를 보장해 모든 현상을 막지만, 잠금 대기나 직렬화 실패가 늘어 동시 처리량이 떨어집니다. 격리 수준이 높을수록 안전하지만 성능 비용이 커지는 트레이드오프가 있습니다.`,
      keywords: [
        'READ UNCOMMITTED = 더티 리드',
        'READ COMMITTED = 반복 불가능한 읽기',
        'REPEATABLE READ = 팬텀(표준상)',
        'SERIALIZABLE = 모두 방지',
        '안전성 vs 동시성',
      ],
      followUps: ['db-default-isolation', 'mvcc'],
      sources: [PG_ISO, CRITIQUE],
    },
    {
      id: 'db-default-isolation',
      level: 'practical',
      question: 'MySQL과 PostgreSQL의 기본 격리 수준은 무엇이고, 어떻게 다르게 동작하나요?',
      answer: `MySQL InnoDB의 기본 격리 수준은 REPEATABLE READ이고, PostgreSQL은 READ COMMITTED입니다.

InnoDB의 REPEATABLE READ에서 일반 SELECT는 트랜잭션에서 처음 읽은 시점의 스냅샷을 계속 보므로 같은 조회 결과가 유지되고, SELECT FOR UPDATE 같은 잠금 읽기와 수정은 최신 값을 대상으로 하면서 레코드와 그 사이 간격을 함께 잠그는 next-key 잠금으로 팬텀을 막습니다. PostgreSQL의 READ COMMITTED는 문장마다 새 스냅샷을 보며, REPEATABLE READ로 올리면 트랜잭션 스냅샷을 유지해 팬텀도 보이지 않고, 동시에 같은 행을 수정하면 나중 트랜잭션이 직렬화 오류로 실패해 애플리케이션이 재시도해야 합니다. 이처럼 같은 이름의 격리 수준도 DB마다 동작이 다르므로 사용하는 DB의 문서를 확인해야 합니다.`,
      keywords: [
        'InnoDB = REPEATABLE READ',
        'PostgreSQL = READ COMMITTED',
        'InnoDB 스냅샷 + next-key 잠금',
        'PG RR = 팬텀 없음·직렬화 오류 재시도',
        'DB마다 동작 다름',
      ],
      sources: [MYSQL_ISO, MYSQL_LOCK, PG_ISO],
    },
    {
      id: 'mvcc',
      level: 'practical',
      frequent: true,
      question: 'MVCC란 무엇인가요?',
      answer: `MVCC(다중 버전 동시성 제어)는 데이터를 수정해도 이전 버전을 보존해, 각 트랜잭션이 자신이 볼 시점의 스냅샷에 해당하는 버전을 읽게 하는 방식입니다. PostgreSQL은 새 줄을 따로 적고, MySQL의 InnoDB는 그 자리에서 고치되 옛 값을 undo 로그에 남깁니다.

덕분에 읽는 트랜잭션은 쓰는 트랜잭션이 잡은 잠금을 기다리지 않고, 쓰는 트랜잭션도 읽기 때문에 막히지 않아 동시성이 높아집니다. 같은 행을 동시에 수정하는 쓰기끼리는 여전히 잠금으로 순서를 정합니다. READ COMMITTED는 문장마다, REPEATABLE READ는 트랜잭션 시작 시점의 스냅샷을 사용하는 식으로 격리 수준을 구현합니다. 대신 오래된 버전을 정리해야 하므로, 트랜잭션이 길어지면 옛 버전이 쌓여 PostgreSQL의 테이블 팽창이나 MySQL의 undo 로그 증가 같은 문제가 생깁니다.`,
      keywords: [
        '이전 버전 보존',
        'PostgreSQL은 새 줄, MySQL은 undo 로그',
        '스냅샷 시점 버전 읽기',
        '읽기·쓰기가 서로 안 기다림',
        '쓰기끼리는 잠금',
        '문장 스냅샷 vs 트랜잭션 스냅샷',
        '긴 트랜잭션 = 옛 버전 누적',
      ],
      sources: [PG_MVCC],
    },
    {
      id: 'long-transaction',
      level: 'advanced',
      question:
        '트랜잭션을 짧게 유지해야 하는 이유와, 트랜잭션 안에서 외부 API를 호출하면 생기는 문제는?',
      answer: `트랜잭션이 길면 그동안 잡은 행 잠금이 오래 유지되어 같은 행을 수정하려는 다른 요청이 대기하고, 대기가 쌓이면 연결 풀이 고갈되거나 교착 상태가 늘어납니다. MVCC에서는 오래된 버전을 정리하지 못해 저장 공간과 성능에도 영향을 줍니다.

트랜잭션 안에서 외부 API를 호출하면 외부 응답 시간만큼 트랜잭션과 잠금, 데이터베이스 연결이 붙잡히고, 외부 호출은 성공했는데 이후 커밋이 실패하거나 그 반대가 되어 두 시스템의 상태가 어긋날 수 있습니다. 그래서 외부 호출은 트랜잭션 밖에서 하고 결과에 따라 짧은 트랜잭션으로 상태를 바꾸며, 일관성이 중요하면 상태 기반 처리와 재시도, 아웃박스 패턴으로 보완합니다. 여러 행을 잠글 때는 항상 같은 순서로 잠그고 교착 상태 오류는 재시도합니다.`,
      keywords: [
        '잠금 장기 유지 → 대기·풀 고갈',
        '교착 상태 증가',
        'MVCC 옛 버전 누적',
        '외부 호출 시간만큼 점유',
        '외부 성공·커밋 실패 불일치',
        '트랜잭션 밖 호출·아웃박스·잠금 순서',
      ],
      sources: [MYSQL_LOCK, PG_MVCC],
    },
  ],
};
