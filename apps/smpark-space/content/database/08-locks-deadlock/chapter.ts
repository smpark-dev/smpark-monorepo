import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const LOCK = {
  title: 'PostgreSQL 문서 — Explicit Locking',
  url: 'https://www.postgresql.org/docs/current/explicit-locking.html',
};
const CONF = {
  title: 'PostgreSQL 문서 — Lock Management',
  url: 'https://www.postgresql.org/docs/current/runtime-config-locks.html',
};
const SELECT = {
  title: 'PostgreSQL 문서 — SELECT(잠금 절)',
  url: 'https://www.postgresql.org/docs/current/sql-select.html',
};
const PGLOCKS = {
  title: 'PostgreSQL 문서 — pg_locks',
  url: 'https://www.postgresql.org/docs/current/view-pg-locks.html',
};
const INNO = {
  title: 'MySQL 문서 — InnoDB Locking',
  url: 'https://dev.mysql.com/doc/refman/8.4/en/innodb-locking.html',
};
const DEAD = {
  title: 'MySQL 문서 — Deadlocks in InnoDB',
  url: 'https://dev.mysql.com/doc/refman/8.4/en/innodb-deadlocks.html',
};
const SETS = {
  title: 'MySQL 문서 — Locks Set by Different SQL Statements',
  url: 'https://dev.mysql.com/doc/refman/8.4/en/innodb-locks-set.html',
};

export const locksDeadlock: Chapter = {
  slug: 'locks-deadlock',
  order: 8,
  title: 'DB 잠금과 데드락 — 설계 사무소의 도면 보관실',
  summary:
    '공유 잠금과 배타 잠금, 인덱스와 갭 잠금, 데드락이 생기는 순서와 줄이는 법, 누가 막고 있는지 찾기',
  importance: 'frequent',
  goals: [
    '공유 잠금과 배타 잠금이 언제 부딪히는지 설명할 수 있습니다.',
    '데드락이 생기는 순서를 그리고, 줄이는 방법을 말할 수 있습니다.',
    '서비스가 멈췄을 때 무엇이 막고 있는지 찾을 수 있습니다.',
  ],
  minutes: 17,
  prerequisites: '1장(인덱스), 2장(트랜잭션과 격리 수준), 백엔드 3장(동시성과 멱등성)',
  Note,
  deep: {
    summary: '지금 잡힌 잠금을 표로 꺼내 보고, 데드락을 일부러 만들어 순서를 맞춘 것과 견줬습니다.',
    minutes: 10,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'shared-exclusive',
      level: 'basic',
      frequent: true,
      question: '공유 잠금과 배타 잠금의 차이는 무엇인가요?',
      answer: `공유 잠금은 읽는 동안 값이 바뀌지 않게 잡는 것으로 여러 트랜잭션이 함께 가질 수 있습니다. 배타 잠금은 고치려고 잡는 것으로 하나만 가질 수 있고, 다른 공유 잠금과 배타 잠금을 기다리게 합니다. 둘 다 트랜잭션이 끝날 때 풀립니다.

UPDATE와 DELETE는 저절로 배타 잠금을 잡고, 읽으면서 잡으려면 FOR SHARE나 FOR UPDATE를 붙입니다. 평범한 SELECT는 MVCC로 옛 버전을 읽으므로 배타 잠금이 있어도 기다리지 않습니다.`,
      keywords: ['여럿이 함께', '혼자만', '트랜잭션 끝에 풀림', '평범한 SELECT는 안 기다림'],
      followUps: ['deadlock-cause', 'index-lock-range'],
      sources: [LOCK, INNO],
    },
    {
      id: 'deadlock-cause',
      level: 'basic',
      frequent: true,
      must: true,
      question: 'DB 데드락은 왜 생기고, 생기면 어떻게 되나요?',
      answer: `두 트랜잭션이 잠금을 하나씩 쥔 채 서로 상대의 잠금을 기다리면 생깁니다. A가 1번 행을 잡고 2번을 기다리는데 B는 2번을 잡고 1번을 기다리는 경우입니다.

데이터베이스가 기다림의 고리를 찾아 한쪽 트랜잭션을 취소하고 오류를 돌려줍니다. 다른 쪽은 이어서 끝납니다. 취소된 쪽은 앞에서 한 일도 모두 지워졌으므로 트랜잭션을 처음부터 다시 해야 합니다.`,
      keywords: ['서로 기다림', '잠금 순서가 반대', 'DB가 한쪽 취소', '처음부터 재시도'],
      followUps: ['deadlock-prevent'],
      sources: [LOCK, DEAD],
    },
    {
      id: 'deadlock-prevent',
      level: 'practical',
      frequent: true,
      question: '데드락을 줄이려면 어떻게 하나요?',
      answer: `모든 코드가 같은 순서로 잡게 합니다. 송금이라면 보내는 사람부터가 아니라 번호가 작은 계좌부터 잡습니다. 고칠 행이라면 공유 잠금으로 읽지 말고 처음부터 FOR UPDATE로 읽습니다. 트랜잭션을 짧게 하고, 알맞은 인덱스로 잠기는 범위를 좁힙니다.

그래도 완전히 없앨 수는 없으므로 데드락 오류에 한해 간격을 두고 두세 번 다시 하는 코드를 둡니다. 다시 해도 괜찮도록 트랜잭션 안에서 외부 API를 부르지 않습니다.`,
      keywords: ['같은 순서', '처음부터 FOR UPDATE', '짧은 트랜잭션', '인덱스', '재시도'],
      followUps: ['insert-deadlock'],
      sources: [LOCK, DEAD],
    },
    {
      id: 'index-lock-range',
      level: 'practical',
      frequent: true,
      question: '인덱스가 없으면 왜 잠금이 넓어지나요?',
      answer: `MySQL InnoDB는 조건에 맞는 행을 찾으며 지나간 인덱스 자리를 잠급니다. 쓸 인덱스가 없으면 표 전체를 훑고, 기본 격리 수준인 REPEATABLE READ에서는 훑은 행을 모두 잠급니다. 상관없는 행을 고치려는 트랜잭션까지 기다립니다.

범위를 잡으면 행 사이의 빈 자리도 갭 잠금으로 막혀 그 사이에 새 행을 넣지 못합니다. PostgreSQL은 맞는 행만 잠그고 갭 잠금이 없습니다. 그래서 같은 코드라도 어느 DB인지에 따라 답이 달라집니다.`,
      keywords: ['훑은 자리를 잠금', '표 전체로 번짐', '갭 잠금', 'PostgreSQL은 다름'],
      followUps: ['insert-deadlock'],
      sources: [INNO, SETS],
    },
    {
      id: 'insert-deadlock',
      level: 'advanced',
      question: '없는 행을 FOR UPDATE로 확인한 뒤 INSERT했더니 데드락이 납니다. 왜 그런가요?',
      answer: `InnoDB의 REPEATABLE READ에서는 없는 행을 찾으면 그 자리의 빈 구간을 갭 잠금으로 잡습니다. 갭 잠금끼리는 부딪히지 않아 두 트랜잭션이 같은 구간을 함께 잡을 수 있습니다. 이어서 둘 다 INSERT하려면 상대의 갭 잠금이 풀리기를 기다려야 하므로 데드락이 됩니다.

확인하지 않고 유일 제약을 건 채 바로 INSERT한 뒤 중복 오류를 이미 있음으로 처리합니다. READ COMMITTED로 내리면 이런 갭 잠금이 대부분 사라집니다.`,
      keywords: [
        '갭 잠금끼리는 공존',
        'INSERT는 갭 잠금을 기다림',
        '유일 제약 후 INSERT',
        'READ COMMITTED',
      ],
      sources: [INNO, DEAD],
    },
    {
      id: 'alter-lock-queue',
      level: 'advanced',
      question: '컬럼을 하나 추가했는데 서비스 전체가 멈췄습니다. 왜 그런가요?',
      answer: `ALTER TABLE은 짧더라도 표 전체를 혼자 가지는 잠금이 필요합니다. 오래 도는 조회가 있으면 그것이 끝나기를 기다리고, 그 뒤에 온 평범한 조회까지 ALTER 뒤에 줄을 섭니다. 그래서 읽기까지 모두 멈춥니다.

lock_timeout을 몇 초로 짧게 두어 못 잡으면 물러났다가 다시 하게 합니다. 돌리기 전에 오래된 트랜잭션이 있는지 확인하고, 배포와 스키마 변경을 나눕니다.`,
      keywords: ['표 전체 잠금', '뒤의 조회도 대기', 'lock_timeout', '오래된 트랜잭션 확인'],
      followUps: ['find-blocker'],
      sources: [LOCK, CONF],
    },
    {
      id: 'advisory-lock',
      level: 'advanced',
      question: '잠글 행이 없을 때, 같은 작업이 동시에 돌지 않게 하려면 어떻게 하나요?',
      answer: `PostgreSQL이라면 advisory lock을 씁니다. 행이 아니라 우리가 정한 번호를 잠그는 것이라, 아직 데이터가 없어도 쓸 수 있습니다. pg_advisory_xact_lock은 트랜잭션이 끝나면 저절로 풀리고, pg_try_advisory_xact_lock은 기다리지 않고 잡았는지만 알려 줍니다.

데이터베이스는 그 번호가 무엇을 뜻하는지 모르므로, 같은 일을 하는 코드가 모두 이 잠금을 확인해야 합니다. 직접 고치는 코드는 막지 못합니다.

데이터베이스를 함께 쓰지 않는 서버들이라면 Redis 잠금을 생각합니다. 같은 데이터가 두 번 들어가는 것을 막는 일이라면 유일 제약이 더 간단하고 확실합니다.`,
      keywords: [
        '정한 번호를 잠금',
        '트랜잭션이 끝나면 풀림',
        '모든 코드가 확인',
        '유일 제약이 먼저',
      ],
      sources: [
        {
          title: 'PostgreSQL 문서 — Advisory Locks',
          url: 'https://www.postgresql.org/docs/16/explicit-locking.html#ADVISORY-LOCKS',
        },
      ],
    },
    {
      id: 'find-blocker',
      level: 'practical',
      question: '갑자기 요청이 쌓입니다. 잠금 때문인지 어떻게 찾나요?',
      answer: `CPU는 한가한데 DB 응답만 늦으면 잠금을 의심합니다. PostgreSQL은 pg_stat_activity와 pg_blocking_pids로 누가 누구를 막는지 보고, MySQL은 sys.innodb_lock_waits나 SHOW ENGINE INNODB STATUS를 봅니다.

막고 있는 쪽이 idle in transaction이면 트랜잭션을 열어 둔 채 다른 일을 기다리는 것입니다. 급하면 그 세션을 끝내고, 코드에서 외부 호출을 트랜잭션 밖으로 뺍니다. 잠금 대기 시간과 놀고 있는 트랜잭션의 제한 시간도 정해 둡니다.`,
      keywords: ['pg_blocking_pids', 'idle in transaction', '세션 종료', '제한 시간 설정'],
      sources: [PGLOCKS, CONF],
    },
    {
      id: 'skip-locked-queue',
      level: 'advanced',
      question: 'DB 테이블을 작업 큐로 쓰려면 어떻게 하나요?',
      answer: `일꾼이 할 일을 고를 때 FOR UPDATE SKIP LOCKED와 LIMIT을 씁니다. 다른 일꾼이 잡은 행은 기다리지 않고 건너뛰므로 여럿이 서로 다른 일을 집어 갑니다. SKIP LOCKED가 없으면 모두 첫 행 앞에 줄을 서서 일꾼을 늘려도 빨라지지 않습니다.

오래 걸리는 일이면 잠금을 쥔 채 하지 말고, 상태를 처리 중으로 바꾸고 커밋한 뒤 일합니다. 이때는 일꾼이 죽으면 되돌릴 수 있게 시작 시각을 적어 두고 오래된 것을 다시 풀어 줍니다.`,
      keywords: ['SKIP LOCKED', 'LIMIT', '상태 바꾸고 커밋', '오래된 작업 회수'],
      sources: [SELECT, LOCK],
    },
  ],
};
