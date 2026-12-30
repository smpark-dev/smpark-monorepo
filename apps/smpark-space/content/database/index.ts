import { dbIndex } from './01-index/chapter';
import { transactionIsolation } from './02-transaction-isolation/chapter';
import { normalization } from './03-normalization/chapter';
import { sqlNosql } from './04-sql-nosql/chapter';
import { queryOptimization } from './05-query-optimization/chapter';
import { replicationSharding } from './06-replication-sharding/chapter';
import { sqlAggregateWindow } from './07-sql-aggregate-window/chapter';
import { locksDeadlock } from './08-locks-deadlock/chapter';
import { searchEngine } from './09-search-engine/chapter';
import { schemaMigration } from './10-schema-migration/chapter';
import { postgresInternals } from './11-postgres-internals/chapter';
import { sortingSlowQuery } from './12-sorting-slow-query/chapter';
import { connectionPool } from './13-connection-pool/chapter';
import { sqlEssentials } from './14-sql-essentials/chapter';
import { storageRecovery } from './15-storage-recovery/chapter';
import { spatialData } from './16-spatial-data/chapter';
import { bulkData } from './17-bulk-data/chapter';

import type { Topic } from '@/entities/study';

// 새 챕터를 만들면 import와 아래 목록에 한 줄씩 추가한다(순서는 chapter.order로 정렬).
const CHAPTERS = [
  dbIndex,
  transactionIsolation,
  normalization,
  sqlNosql,
  queryOptimization,
  replicationSharding,
  sqlAggregateWindow,
  locksDeadlock,
  searchEngine,
  schemaMigration,
  postgresInternals,
  sortingSlowQuery,
  connectionPool,
  sqlEssentials,
  storageRecovery,
  spatialData,
  bulkData,
];

export const database: Topic = {
  slug: 'database',
  title: '데이터베이스',
  description:
    '데이터를 안전하고 빠르게 저장하고 꺼내는 방법. 인덱스, 트랜잭션, 정규화, SQL과 NoSQL, 복제와 샤딩, SQL 집계와 윈도 함수, 잠금과 데드락, 검색 엔진, 스키마 마이그레이션, PostgreSQL의 속사정, 정렬과 느린 조회, 커넥션 풀, SQL 기본기, 저장과 복구, 공간 데이터, 대량 데이터 넣고 고치기까지.',
  chapters: CHAPTERS.sort((a, b) => a.order - b.order),
};
