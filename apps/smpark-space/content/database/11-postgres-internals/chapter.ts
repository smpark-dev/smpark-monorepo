import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const VACUUM = {
  title: 'PostgreSQL 문서 — 정기 청소(VACUUM)',
  url: 'https://www.postgresql.org/docs/current/routine-vacuuming.html',
};
const INDEX_ONLY = {
  title: 'PostgreSQL 문서 — 인덱스만 읽기와 커버링 인덱스',
  url: 'https://www.postgresql.org/docs/current/indexes-index-only-scans.html',
};
const INDEX_TYPES = {
  title: 'PostgreSQL 문서 — 인덱스 종류',
  url: 'https://www.postgresql.org/docs/current/indexes-types.html',
};
const STATISTICS = {
  title: 'PostgreSQL 문서 — 플래너가 쓰는 통계',
  url: 'https://www.postgresql.org/docs/current/planner-stats.html',
};

export const postgresInternals: Chapter = {
  slug: 'postgres-internals',
  order: 11,
  title: 'PostgreSQL의 속사정 — 줄을 그어 고치는 장부',
  summary:
    '죽은 줄과 VACUUM, 표와 인덱스의 부풀음, 가시성 맵, HOT 업데이트, 통계, GIN·BRIN·부분 인덱스',
  importance: 'frequent',
  goals: [
    '데이터는 그대로인데 PostgreSQL이 느려지는 까닭을 말할 수 있습니다.',
    'VACUUM, VACUUM FULL, REINDEX의 차이를 설명할 수 있습니다.',
    '질문에 맞는 인덱스 종류를 고를 수 있습니다.',
  ],
  minutes: 17,
  prerequisites: '1장(인덱스), 2장(트랜잭션과 격리 수준), 5장(쿼리 최적화)',
  Note,
  deep: {
    summary:
      '100만 줄짜리 표를 부풀렸다가 청소하며 크기를 재고, Heap Fetches와 HOT, 틀린 통계, 다섯 가지 인덱스를 실제 숫자로 견줍니다.',
    minutes: 16,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'what-is-vacuum',
      level: 'basic',
      frequent: true,
      question: 'PostgreSQL의 VACUUM은 무엇이고 왜 필요한가요?',
      answer: `아무도 보지 않는 옛 줄을 치워 그 자리를 다시 쓸 수 있게 하는 작업입니다.

PostgreSQL은 UPDATE할 때 옛 줄을 남기고 새 줄을 적습니다. 먼저 읽고 있던 트랜잭션이 옛 내용을 볼 수 있어야 하기 때문입니다. 이 줄을 치우지 않으면 표와 인덱스가 계속 커지고, 같은 조회도 더 많은 쪽을 읽습니다.

VACUUM은 가시성 맵도 갱신해서 인덱스만 읽는 조회를 빠르게 하고, 트랜잭션 번호가 한 바퀴 도는 문제도 막습니다. 보통은 자동 청소가 알아서 합니다.`,
      keywords: ['MVCC', '죽은 줄', '자리 재사용', '가시성 맵', 'autovacuum'],
      followUps: ['vacuum-full', 'long-transaction-vacuum'],
      sources: [VACUUM],
    },
    {
      id: 'vacuum-full',
      level: 'practical',
      frequent: true,
      question: 'VACUUM을 했는데 왜 디스크 용량이 줄지 않나요?',
      answer: `보통의 VACUUM은 죽은 줄의 자리를 빈칸으로 만들 뿐, 운영체제에 돌려주지 않기 때문입니다. 빈칸은 다음에 들어올 줄이 씁니다. 표의 맨 뒤쪽이 통째로 비었을 때만 그만큼 줄어듭니다.

용량을 줄이려면 새로 옮겨 적어야 합니다. 인덱스는 REINDEX CONCURRENTLY로 서비스를 멈추지 않고 할 수 있습니다. 표는 VACUUM FULL이 있지만 끝날 때까지 읽기도 막으므로, 운영 중에는 pg_repack 같은 도구를 검토합니다.

줄이기 전에 왜 커졌는지 먼저 봅니다. 원인이 남아 있으면 다시 커집니다.`,
      keywords: [
        '빈칸으로만 바꿈',
        'VACUUM FULL은 읽기도 막음',
        'REINDEX CONCURRENTLY',
        '원인 먼저',
      ],
      sources: [
        VACUUM,
        {
          title: 'PostgreSQL 문서 — REINDEX',
          url: 'https://www.postgresql.org/docs/current/sql-reindex.html',
        },
      ],
    },
    {
      id: 'slow-same-data',
      level: 'practical',
      frequent: true,
      question: '데이터 양은 그대로인데 조회가 점점 느려집니다. 무엇을 확인하나요?',
      answer: `먼저 EXPLAIN (ANALYZE, BUFFERS)로 읽은 쪽 수와 예상·실제 줄 수를 봅니다.

예상과 실제가 크게 다르면 통계가 낡은 것이므로 ANALYZE를 합니다. 인덱스만 읽는 조회인데 Heap Fetches가 많으면 가시성 맵의 표시가 지워진 것이므로 VACUUM이 필요합니다. 줄 수에 견주어 읽은 쪽이 너무 많으면 표나 인덱스가 부푼 것입니다.

그다음 까닭을 찾습니다. pg_stat_user_tables에서 죽은 줄의 수와 마지막 청소 시각을 보고, 청소를 막는 오래된 트랜잭션이 있는지 확인합니다. 매일 지우고 다시 넣는 작업이 있다면 바뀐 줄만 고치도록 바꿉니다.`,
      keywords: ['읽은 쪽 수', '통계와 ANALYZE', 'Heap Fetches', '부풀음', '막고 있는 트랜잭션'],
      followUps: ['index-only-scan', 'stale-statistics'],
      sources: [VACUUM, INDEX_ONLY],
    },
    {
      id: 'long-transaction-vacuum',
      level: 'practical',
      question: '오래 열린 트랜잭션이 왜 DB 전체에 문제가 되나요?',
      answer: `그 트랜잭션이 볼 수도 있는 옛 줄을 VACUUM이 치우지 못하기 때문입니다. 그 트랜잭션이 읽지 않은 표의 죽은 줄도 남습니다. 그래서 자주 바뀌는 표가 함께 부풉니다.

잠금을 쥐고 있다면 다른 요청도 기다리게 됩니다.

pg_stat_activity에서 시작한 지 오래된 트랜잭션을 찾습니다. 트랜잭션 안에서 외부 API를 부르거나 사용자의 답을 기다리지 않게 하고, idle_in_transaction_session_timeout으로 열어 놓고 잊은 것을 끊습니다.`,
      keywords: ['옛 줄을 못 치움', '다른 표까지 영향', 'pg_stat_activity', '시간 제한'],
      sources: [
        VACUUM,
        {
          title: 'PostgreSQL 문서 — 접속 설정(시간 제한)',
          url: 'https://www.postgresql.org/docs/current/runtime-config-client.html',
        },
      ],
    },
    {
      id: 'index-only-scan',
      level: 'advanced',
      question: 'Index Only Scan인데도 느릴 수 있나요?',
      answer: `있습니다. 인덱스에는 그 줄이 나에게 보이는지가 적혀 있지 않습니다. PostgreSQL은 가시성 맵을 보고, 그 쪽에 "모두에게 보인다"는 표시가 있을 때만 본문을 건너뜁니다.

최근에 고친 쪽은 표시가 지워져 있어 본문을 확인하러 갑니다. 실행 계획의 Heap Fetches가 그 횟수입니다. 적은 줄을 고쳤더라도 여러 쪽에 흩어져 있으면 표시가 많이 지워집니다.

많이 고친 작업 뒤에 VACUUM을 하면 표시가 다시 생겨 빨라집니다.`,
      keywords: ['가시성 맵', 'Heap Fetches', '흩어진 수정', 'VACUUM으로 회복'],
      sources: [
        INDEX_ONLY,
        {
          title: 'PostgreSQL 문서 — 가시성 맵',
          url: 'https://www.postgresql.org/docs/current/storage-vm.html',
        },
      ],
    },
    {
      id: 'stale-statistics',
      level: 'practical',
      question: '통계가 낡으면 왜 쿼리가 느려지나요?',
      answer: `DB는 실제로 세어 보지 않고 통계로 몇 줄이 나올지 어림해 길을 고르기 때문입니다. 많은 줄이 나올 것을 한 줄이라고 여기면, 하나씩 찾아 붙이는 방법을 골라 같은 일을 수십만 번 되풀이할 수 있습니다.

한꺼번에 많이 넣거나 지운 직후에 잘 생깁니다. 그런 작업 끝에는 ANALYZE를 직접 부릅니다.

통계가 새것인데도 틀리면 칸끼리 관계가 있는지 봅니다. 도시와 동네처럼 함께 정해지는 칸은 CREATE STATISTICS로 알려 줍니다.`,
      keywords: ['표본으로 어림', '예상과 실제', '대량 작업 뒤 ANALYZE', 'CREATE STATISTICS'],
      sources: [STATISTICS],
    },
    {
      id: 'index-types',
      level: 'advanced',
      frequent: true,
      question: 'PostgreSQL에서 B-트리 말고 어떤 인덱스를 언제 쓰나요?',
      answer: `JSON 속의 값, 배열, 글자 일부처럼 한 값 안에 여러 조각이 있으면 GIN을 씁니다. LIKE '%단어%'는 pg_trgm과 함께 씁니다. 읽기는 빠르지만 크고 쓰기가 느려집니다.

시간순으로 쌓이기만 하는 아주 큰 표에는 BRIN을 씁니다. 쪽 묶음마다 최솟값과 최댓값만 적어 매우 작습니다. 적힌 순서와 값의 순서가 맞아야 효과가 있습니다.

위치나 기간처럼 겹치는지를 묻는 값에는 GiST를 씁니다. 그리고 대기 중인 작업처럼 일부 줄만 찾는다면 WHERE를 붙인 부분 인덱스로 작게 만듭니다.`,
      keywords: ['GIN — 값 속의 조각', 'BRIN — 순서대로 쌓인 표', 'GiST — 겹침', '부분 인덱스'],
      followUps: ['hot-update'],
      sources: [
        INDEX_TYPES,
        {
          title: 'PostgreSQL 문서 — pg_trgm',
          url: 'https://www.postgresql.org/docs/current/pgtrgm.html',
        },
      ],
    },
    {
      id: 'hot-update',
      level: 'advanced',
      question: 'HOT 업데이트는 무엇인가요? 인덱스를 추가하면 왜 줄어드나요?',
      answer: `새 줄을 옛 줄과 같은 쪽에 적어, 인덱스를 고치지 않는 UPDATE입니다. 쓰는 양이 줄고 인덱스에 죽은 항목도 쌓이지 않습니다.

두 조건이 필요합니다. 고치는 칸이 인덱스에 없어야 하고, 같은 쪽에 빈자리가 있어야 합니다. 그래서 자주 바뀌는 칸에 인덱스를 추가하면 그 칸을 고칠 때마다 모든 인덱스에 새 자리를 적게 됩니다.

자주 고치는 표는 fillfactor를 낮춰 자리를 남겨 두고, pg_stat_user_tables의 n_tup_hot_upd로 비율을 확인합니다.`,
      keywords: ['같은 쪽', '인덱스에 없는 칸', 'fillfactor', 'n_tup_hot_upd'],
      sources: [
        {
          title: 'PostgreSQL 문서 — HOT',
          url: 'https://www.postgresql.org/docs/current/storage-hot.html',
        },
      ],
    },
  ],
};
