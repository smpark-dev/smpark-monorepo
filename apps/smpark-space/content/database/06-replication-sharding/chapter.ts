import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const PG_HA = {
  title: 'PostgreSQL 문서 — High Availability, Load Balancing, and Replication',
  url: 'https://www.postgresql.org/docs/current/high-availability.html',
};
const PG_STANDBY = {
  title: 'PostgreSQL 문서 — Log-Shipping Standby Servers',
  url: 'https://www.postgresql.org/docs/current/warm-standby.html',
};
const MYSQL_REPL = {
  title: 'MySQL 문서 — Replication',
  url: 'https://dev.mysql.com/doc/refman/8.4/en/replication.html',
};
const PG_PARTITION = {
  title: 'PostgreSQL 문서 — Table Partitioning',
  url: 'https://www.postgresql.org/docs/current/ddl-partitioning.html',
};
const MONGO_SHARD = {
  title: 'MongoDB 문서 — Sharding',
  url: 'https://www.mongodb.com/docs/manual/sharding/',
};
const VITESS = {
  title: 'Vitess — What Is Vitess',
  url: 'https://vitess.io/docs/overview/whatisvitess/',
};

export const replicationSharding: Chapter = {
  slug: 'replication-sharding',
  order: 6,
  title: '복제와 샤딩 — 손님이 너무 많아진 등기소',
  summary:
    'DB를 키우는 순서, 복제와 동기·비동기 방식, 복제 지연 대응, 파티셔닝과 샤딩의 차이, 샤드 키 고르기',
  importance: 'frequent',
  goals: [
    'DB 부하가 커질 때 시도하는 순서를 말할 수 있습니다.',
    '복제의 쓰임과 복제 지연 문제·대응을 설명할 수 있습니다.',
    '파티셔닝과 샤딩의 차이, 좋은 샤드 키의 조건을 말할 수 있습니다.',
  ],
  minutes: 14,
  prerequisites: '2장(트랜잭션), 배포·인프라 4장(확장)',
  Note,
  deep: {
    summary: '본소와 사본을 직접 띄워 지연을 재고, 본소를 죽여 무엇이 사라지는지 세어 봤습니다.',
    minutes: 11,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'db-scaling-order',
      level: 'basic',
      frequent: true,
      question: '데이터베이스 부하가 커지면 어떤 순서로 대응하나요?',
      answer: `데이터베이스는 상태를 가지고 있어 웹 서버처럼 쉽게 늘릴 수 없으므로 단순한 방법부터 시도합니다. 먼저 슬로 쿼리를 찾아 인덱스와 쿼리를 개선하고 N+1 같은 불필요한 쿼리를 줄입니다. 그다음 자주 읽는 데이터를 캐시해 데이터베이스로 가는 읽기를 줄이고, 서버의 CPU와 메모리, 디스크를 키우는 스케일 업을 검토합니다.

그래도 부족하면 읽기가 많을 때는 읽기 복제본을 두어 읽기를 분산하고, 큰 테이블은 파티셔닝으로 나눠 관리합니다. 쓰기량이나 저장 용량이 한 서버의 한계를 넘으면 마지막으로 샤딩을 고려하는데, 샤드를 넘는 조인과 트랜잭션, 재분배 같은 비용이 크므로 앞의 방법으로 해결되지 않을 때 선택합니다.`,
      keywords: [
        '쿼리·인덱스 개선 먼저',
        '캐시',
        '스케일 업',
        '읽기 복제본',
        '파티셔닝',
        '샤딩은 마지막(비용 큼)',
      ],
      followUps: ['replication-lag', 'partition-vs-shard'],
      sources: [PG_HA],
    },
    {
      id: 'replication-purpose',
      level: 'basic',
      question: 'DB 복제는 왜 하고, 동기 복제와 비동기 복제는 어떻게 다른가요?',
      answer: `복제는 주 서버의 변경 로그를 복제본이 받아 같은 데이터를 유지하는 것으로, 읽기 요청을 복제본으로 분산하고, 주 서버 장애 시 복제본을 새 주 서버로 승격해 서비스를 이어 가며, 백업이나 분석 같은 무거운 작업을 주 서버와 분리하는 데 씁니다.

비동기 복제는 주 서버가 자신의 디스크에 기록하면 바로 응답하고 복제본은 뒤따라 적용하므로 쓰기가 빠르지만, 주 서버가 갑자기 죽으면 아직 복제되지 않은 최근 변경을 잃을 수 있습니다. 동기 복제는 복제본이 변경을 받았다고 확인한 뒤에 응답해 데이터 유실이 없지만, 쓰기 지연이 늘고 복제본이 느리거나 끊기면 주 서버의 쓰기도 영향을 받습니다. 그래서 보통 비동기를 기본으로 하고 일부 복제본만 동기로 두는 방식을 씁니다.`,
      keywords: [
        '변경 로그 전달(WAL·binlog)',
        '읽기 분산·장애 조치·작업 분리',
        '비동기 = 빠름, 최근 변경 유실 가능',
        '동기 = 유실 없음, 쓰기 지연',
        '혼합 구성',
      ],
      sources: [PG_STANDBY, MYSQL_REPL],
    },
    {
      id: 'replication-lag',
      level: 'practical',
      frequent: true,
      question: '복제 지연(replication lag)으로 생기는 문제와 해결 방법은?',
      answer: `비동기 복제에서는 주 서버에 쓴 변경이 복제본에 반영되기까지 시간이 걸립니다. 그래서 사용자가 글을 쓰거나 정보를 수정한 직후 복제본에서 조회하면 변경 전의 데이터가 보여, 저장이 안 된 것처럼 느끼거나 잘못된 판단을 할 수 있습니다.

해결하려면 쓰기 직후 일정 시간 동안이나 해당 사용자의 요청은 주 서버에서 읽게 하는 방식으로 자신이 쓴 것을 바로 읽을 수 있게 보장하고, 결제나 재고 확인처럼 정확해야 하는 읽기는 항상 주 서버에서 합니다. 저장 응답으로 받은 값을 화면에 바로 반영해 다시 조회하지 않는 방법도 있습니다. 운영에서는 복제 지연 시간을 모니터링해 기준을 넘는 복제본은 읽기 대상에서 제외합니다.`,
      keywords: [
        '비동기 복제 반영 지연',
        '쓰고 바로 읽으면 옛 값',
        '쓴 직후·해당 사용자는 주 서버에서',
        '정확성 필수 읽기는 주 서버',
        '응답 값으로 화면 갱신',
        '지연 모니터링·제외',
      ],
      sources: [PG_HA, MYSQL_REPL],
    },
    {
      id: 'partition-vs-shard',
      level: 'practical',
      frequent: true,
      question: '파티셔닝과 샤딩의 차이는? 샤드 키는 어떻게 고르나요?',
      answer: `파티셔닝은 하나의 큰 테이블을 날짜나 범위 같은 기준으로 여러 조각으로 나눠, 보통 같은 데이터베이스 서버 안에 저장하는 것입니다. 조건에 맞는 파티션만 읽어 조회가 빨라지고 오래된 데이터를 파티션 단위로 쉽게 삭제할 수 있으며, 데이터베이스가 기능으로 지원합니다. 샤딩은 데이터를 샤드 키에 따라 여러 데이터베이스 서버에 나눠 저장해, 쓰기와 저장 용량, 읽기를 서버 수만큼 늘리는 수평 확장입니다.

샤드 키는 값이 고르게 분포해 특정 샤드에 부하가 몰리는 핫스팟이 생기지 않아야 하고, 자주 실행되는 조회와 트랜잭션이 한 샤드 안에서 끝나도록 골라야 합니다. 범위 방식은 범위 조회가 쉽지만 새 데이터가 한 샤드에 몰리기 쉽고, 해시 방식은 고르게 퍼지지만 범위 조회가 어렵고 샤드 수를 바꿀 때 재분배가 필요합니다.`,
      keywords: [
        '파티셔닝 = 같은 서버 안 테이블 분할',
        '필요한 파티션만·통째 삭제',
        '샤딩 = 여러 서버로 분산',
        '쓰기·용량 확장',
        '샤드 키 = 고른 분포·한 샤드에서 끝나는 조회',
        '범위 vs 해시',
      ],
      sources: [PG_PARTITION, MONGO_SHARD],
    },
    {
      id: 'sharding-cost',
      level: 'advanced',
      question: '샤딩을 도입하면 어떤 어려움이 생기나요?',
      answer: `여러 샤드에 걸친 조인을 데이터베이스가 처리해 주지 않으므로 애플리케이션이 여러 샤드에 질의해 결과를 합쳐야 하고, 샤드를 넘는 데이터를 함께 바꾸려면 분산 트랜잭션이나 사가 패턴이 필요합니다. 샤드마다 자동 증가 id가 겹치므로 Snowflake나 UUIDv7 같은 전역 고유 id 생성 방식을 써야 하고, 샤드 키가 없는 조건의 조회는 모든 샤드에 물어야 해 느려집니다.

데이터가 늘어 샤드를 추가할 때는 데이터를 옮기는 재분배가 필요한데, 해시를 서버 수로 나누는 방식은 대부분의 데이터가 이동하므로 일관된 해싱이나 논리 샤드를 미리 많이 만들어 서버에 나눠 배치하는 방식으로 이동량을 줄입니다. 백업, 스키마 변경, 모니터링도 샤드 수만큼 늘어나므로, Vitess나 Citus 같은 샤딩 관리 도구나 처음부터 분산을 전제로 한 데이터베이스를 함께 검토합니다.`,
      keywords: [
        '샤드 간 조인 불가 → 앱에서 합침',
        '샤드 간 트랜잭션 → 분산 트랜잭션·사가',
        '전역 고유 id',
        '샤드 키 없는 조회 = 전체 샤드',
        '재분배·일관된 해싱·논리 샤드',
        '운영 부담·Vitess·Citus',
      ],
      sources: [VITESS, MONGO_SHARD],
    },
  ],
};
