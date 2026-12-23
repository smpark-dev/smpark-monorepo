import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const PARALLEL = {
  title: 'Martin Fowler — Parallel Change',
  url: 'https://martinfowler.com/bliki/ParallelChange.html',
};
const EVO = {
  title: 'Martin Fowler — Evolutionary Database Design',
  url: 'https://martinfowler.com/articles/evodb.html',
};
const FLYWAY = {
  title: 'Flyway 문서 — Migrations',
  url: 'https://documentation.red-gate.com/fd/migrations-271585107.html',
};
const ALTER = {
  title: 'PostgreSQL 문서 — ALTER TABLE',
  url: 'https://www.postgresql.org/docs/current/sql-altertable.html',
};
const LOCK = {
  title: 'PostgreSQL 문서 — Explicit Locking',
  url: 'https://www.postgresql.org/docs/current/explicit-locking.html',
};
const INDEX = {
  title: 'PostgreSQL 문서 — CREATE INDEX',
  url: 'https://www.postgresql.org/docs/current/sql-createindex.html',
};

export const schemaMigration: Chapter = {
  slug: 'schema-migration',
  order: 10,
  title: '스키마 마이그레이션 — 차가 다니는 다리 바꾸기',
  summary: '변경을 파일로 남기기, 두 버전이 함께 사는 배포, 확장-축소, 백필, ALTER와 잠금',
  importance: 'frequent',
  goals: [
    '서비스를 멈추지 않고 컬럼 이름을 바꾸는 순서를 말할 수 있습니다.',
    '짧은 ALTER가 왜 장애를 내는지 설명할 수 있습니다.',
    '큰 표의 데이터를 안전하게 채워 넣을 수 있습니다.',
  ],
  minutes: 15,
  prerequisites: '2장(트랜잭션), 8장(잠금과 데드락), 인프라 6장(무중단 배포)',
  Note,
  deep: {
    summary: '표를 바꾸는 명령마다 다른 사람이 얼마나 기다리는지 200만 줄에서 쟀습니다.',
    minutes: 10,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'why-migration-tool',
      level: 'basic',
      frequent: true,
      question: '마이그레이션 도구는 왜 쓰나요?',
      answer: `표의 모양을 바꾼 일을 코드처럼 기록하고, 모든 환경에 같은 순서로 적용하기 위해서입니다. 도구가 데이터베이스 안에 어디까지 적용했는지 적어 두어 안 한 것만 실행합니다. 코드 리뷰도 받을 수 있습니다.

이미 실행된 파일은 고치지 않습니다. 고치면 새로 만든 데이터베이스와 운영의 모양이 달라집니다. 바로잡을 것이 있으면 새 파일을 더합니다.`,
      keywords: ['변경 기록', '같은 순서', '적용 이력', '실행된 파일은 고치지 않기'],
      followUps: ['rename-column'],
      sources: [EVO, FLYWAY],
    },
    {
      id: 'rename-column',
      level: 'practical',
      frequent: true,
      question: '서비스를 멈추지 않고 컬럼 이름을 바꾸려면 어떻게 하나요?',
      answer: `배포하는 동안 옛 코드와 새 코드가 함께 돌기 때문에 한 번에 바꾸면 한쪽이 오류를 냅니다. 새 컬럼을 더하고, 코드가 양쪽에 쓰게 하고, 옛 데이터를 채우고, 읽는 곳을 새 컬럼으로 옮기고, 마지막에 옛 컬럼을 지웁니다.

각 단계를 따로 배포해 언제든 앞 단계로 돌아갈 수 있게 합니다. 양쪽 쓰기를 백필보다 먼저 시작해야 그 사이에 바뀐 데이터가 빠지지 않습니다. 이름만의 문제라면 바꾸지 않고 코드에서만 다르게 부르는 것도 방법입니다.`,
      keywords: ['두 버전 공존', '더하기', '양쪽 쓰기', '백필', '읽기 전환', '삭제'],
      followUps: ['migration-order', 'backfill-how'],
      sources: [PARALLEL, EVO],
    },
    {
      id: 'migration-order',
      level: 'basic',
      question: '마이그레이션과 코드 배포 중 무엇을 먼저 하나요?',
      answer: `더하는 변경은 코드보다 먼저, 지우는 변경은 코드보다 나중에 합니다. 새 코드가 쓸 컬럼은 이미 있어야 하고, 지울 컬럼은 아무 코드도 쓰지 않게 된 다음이어야 합니다.

기준은 표가 바로 앞 버전의 코드와도 맞아야 한다는 것입니다. 그래야 배포 중에도, 문제가 생겨 코드를 되돌릴 때도 안전합니다.`,
      keywords: ['더하기는 먼저', '지우기는 나중', '앞 버전과 호환', '되돌리기'],
      sources: [PARALLEL, EVO],
    },
    {
      id: 'alter-lock',
      level: 'practical',
      frequent: true,
      question: '컬럼 하나를 더하는 ALTER가 왜 서비스를 멈추게 할 수 있나요?',
      answer: `명령은 금방 끝나도 표 전체의 강한 잠금이 필요합니다. 앞에 오래 걸리는 조회가 있으면 ALTER가 기다리고, 그 뒤에 온 평범한 조회들도 ALTER 뒤에 줄을 섭니다. 그래서 앞의 조회가 끝날 때까지 모두 멈춥니다.

lock_timeout을 짧게 두어 잠금을 못 얻으면 포기하고 다시 시도합니다. 오래 열린 트랜잭션을 먼저 확인하고, 사람이 적은 시간에 합니다. 형식을 바꾸는 것처럼 표를 다시 쓰는 명령은 새 컬럼을 더해 옮기는 방식으로 바꿉니다.`,
      keywords: ['강한 잠금', '줄 서기', 'lock_timeout', '다시 쓰는 명령 피하기'],
      followUps: ['not-null-safely'],
      sources: [ALTER, LOCK],
    },
    {
      id: 'backfill-how',
      level: 'practical',
      question: '천만 행의 새 컬럼을 채워야 합니다. 어떻게 하겠습니까?',
      answer: `한 번의 UPDATE로 하면 모든 행이 끝날 때까지 잠기고, 복제본이 뒤처지고, 실패하면 처음부터입니다. 기본 키 범위로 천 개쯤씩 끊어 각각 커밋하고, 사이에 쉬면서 복제 지연을 봅니다.

비어 있는 것만 채우는 조건을 붙여 새 코드가 쓴 값을 덮지 않게 하고, 두 번 돌려도 같게 합니다. 어디까지 했는지 적어 이어서 할 수 있게 하고, 배포와 떼어 따로 돌립니다. 끝나면 두 컬럼이 다른 행이 있는지 셉니다.`,
      keywords: ['범위로 끊기', '커밋마다 쉬기', '빈 것만', '이어서 하기', '검증'],
      sources: [EVO, LOCK],
    },
    {
      id: 'not-null-safely',
      level: 'advanced',
      question: '큰 표에 NOT NULL 제약과 인덱스를 멈추지 않고 더하려면 어떻게 하나요?',
      answer: `PostgreSQL이라면 먼저 NOT VALID로 CHECK 제약을 더해 새 행부터 지키고, VALIDATE로 옛 행을 확인합니다. 확인하는 동안 읽기와 쓰기를 막지 않습니다. 그다음 NOT NULL을 걸면 이미 확인된 것이라 바로 끝납니다.

인덱스는 CREATE INDEX CONCURRENTLY로 만들어 쓰기를 막지 않습니다. 더 오래 걸리고 트랜잭션 안에서 쓸 수 없으며, 실패하면 못 쓰는 인덱스가 남아 지우고 다시 만들어야 합니다.`,
      keywords: ['NOT VALID', 'VALIDATE', 'CONCURRENTLY', '트랜잭션 밖', '실패한 인덱스 정리'],
      sources: [ALTER, INDEX],
    },
    {
      id: 'migration-rollback',
      level: 'advanced',
      question: '마이그레이션이 잘못됐을 때 되돌리는 스크립트가 있으면 안전한가요?',
      answer: `안전하지 않을 수 있습니다. 지운 컬럼을 다시 만들어도 내용은 돌아오지 않고, 새 모양으로 이미 들어온 데이터를 옛 모양에 담지 못할 수도 있습니다. 그래서 되돌리기보다 고치는 마이그레이션을 새로 더하는 편을 기본으로 둡니다.

대신 표를 되돌릴 일이 없게 만듭니다. 더하기만 한 상태에서는 코드만 앞 버전으로 돌리면 되고, 지우는 단계는 충분히 지켜본 뒤로 미룹니다. 지우기 전에는 백업과 복구 연습을 확인합니다.`,
      keywords: ['데이터는 안 돌아옴', '앞으로 고치기', '코드만 되돌리기', '삭제 미루기', '백업'],
      sources: [FLYWAY, PARALLEL],
    },
  ],
};
