import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

export const storageRecovery: Chapter = {
  slug: 'storage-recovery',
  order: 11,
  title: 'DB는 어떻게 저장하고 되살리나 — 일지부터 적는 가게',
  summary:
    '버퍼 풀, WAL, 체크포인트, 크래시 복구, B-트리와 LSM 트리, OLTP와 OLAP, 백업과 시점 복구',
  importance: 'good',
  goals: [
    '커밋한 데이터가 정전에도 남는 까닭을 말할 수 있습니다.',
    '복제와 백업의 차이, 시점 복구를 설명할 수 있습니다.',
    '통계 쿼리를 운영 DB에서 돌리면 안 되는 까닭을 말할 수 있습니다.',
  ],
  minutes: 16,
  prerequisites: '1장(인덱스), 2장(트랜잭션과 격리 수준)',
  Note,
  questions: [
    {
      id: 'commit-then-crash',
      level: 'basic',
      frequent: true,
      question: '커밋 직후에 DB 서버가 꺼지면 데이터는 어떻게 되나요?',
      answer: `남아 있습니다. 커밋이 끝났다고 답하기 전에 변경 내용을 WAL에 적고 디스크까지 내려보내기 때문입니다. 표의 파일은 아직 안 고쳐졌을 수 있지만, 다시 켜질 때 마지막 체크포인트부터 WAL을 다시 적용해 되살립니다.

커밋하지 않은 변경은 사라집니다. ACID의 지속성과 원자성이 이렇게 지켜집니다.

예외도 있습니다. synchronous_commit을 끄면 답이 빨라지는 대신 마지막 몇 건을 잃을 수 있습니다. 디스크 자체가 망가지면 WAL도 소용없으므로 복제와 백업이 따로 필요합니다.`,
      keywords: [
        'WAL 먼저',
        'fsync 뒤에 응답',
        '체크포인트부터 재적용',
        '지속성',
        '디스크 고장은 별개',
      ],
      followUps: ['why-wal', 'replication-vs-backup'],
      sources: [
        {
          title: 'PostgreSQL — WAL 소개',
          url: 'https://www.postgresql.org/docs/current/wal-intro.html',
        },
      ],
    },
    {
      id: 'why-wal',
      level: 'practical',
      frequent: true,
      question: '표를 바로 쓰지 않고 WAL을 먼저 쓰는 이유는 무엇인가요?',
      answer: `안전하면서도 빠르기 때문입니다. 표를 고치려면 흩어진 여러 페이지를 통째로 써야 하지만, WAL은 바뀐 내용만 파일 끝에 이어 쓰면 됩니다. 커밋마다 디스크에 확실히 써야 하는 양이 크게 줄어듭니다.

표의 페이지는 메모리에서 고쳐 두고 나중에 모아서 씁니다. 도중에 꺼져도 WAL로 되살릴 수 있으니 미뤄도 됩니다.

같은 기록이 복제와 시점 복구에도 쓰입니다. PostgreSQL은 WAL을 복제본에 보냅니다. MySQL에서는 InnoDB의 redo 로그가 크래시 복구를, binlog가 복제와 시점 복구를 맡습니다.`,
      keywords: [
        '변경분만',
        '순차 쓰기',
        '표 쓰기는 미룸',
        '복제와 시점 복구',
        'redo 로그, binlog',
      ],
      sources: [
        {
          title: 'PostgreSQL — WAL 소개',
          url: 'https://www.postgresql.org/docs/current/wal-intro.html',
        },
        {
          title: 'MySQL — Redo Log',
          url: 'https://dev.mysql.com/doc/refman/8.4/en/innodb-redo-log.html',
        },
      ],
    },
    {
      id: 'buffer-pool',
      level: 'practical',
      frequent: true,
      question: '버퍼 풀이란 무엇인가요? 적중률이 낮으면 어떻게 하나요?',
      answer: `DB가 디스크에서 읽은 페이지를 보관하는 메모리입니다. 같은 페이지를 다시 읽으면 디스크에 가지 않습니다. 변경도 여기서 먼저 일어나고 나중에 디스크로 내려갑니다.

적중률이 낮으면 먼저 쓸데없이 많이 읽는 쿼리를 찾습니다. 인덱스가 없어 표 전체를 훑으면 필요한 페이지가 밀려나기 때문입니다. EXPLAIN의 BUFFERS로 읽은 페이지 수를 봅니다.

그래도 자주 쓰는 데이터가 메모리보다 크면 메모리를 늘리거나, 통계 쿼리를 복제본으로 옮깁니다.`,
      keywords: [
        '페이지를 두는 메모리',
        'hit와 read',
        '전체 스캔이 밀어냄',
        '쿼리 먼저, 메모리 다음',
      ],
      sources: [
        {
          title: 'MySQL — InnoDB Buffer Pool',
          url: 'https://dev.mysql.com/doc/refman/8.4/en/innodb-buffer-pool.html',
        },
        {
          title: 'PostgreSQL — EXPLAIN',
          url: 'https://www.postgresql.org/docs/current/sql-explain.html',
        },
      ],
    },
    {
      id: 'checkpoint',
      level: 'advanced',
      question: '체크포인트는 무엇이고, 너무 잦거나 드물면 어떻게 되나요?',
      answer: `메모리에서 고친 페이지를 디스크의 표로 내려보내고, 복구를 시작할 지점을 표시하는 일입니다. 그 앞의 WAL은 크래시 복구에 더 필요하지 않습니다.

너무 잦으면 디스크 쓰기가 늘고, PostgreSQL에서는 체크포인트 뒤 처음 고치는 페이지를 통째로 WAL에 적기 때문에 WAL도 커집니다. 너무 드물면 복구할 때 읽을 WAL이 많아 다시 뜨는 데 오래 걸립니다.

일정 간격으로 쓰기 지연이 튄다면 체크포인트를 의심하고, WAL 크기 한도를 늘리거나 쓰기를 길게 나누는 설정을 봅니다.`,
      keywords: [
        '더티 페이지 내려보내기',
        '복구 시작점',
        '잦으면 쓰기 증가',
        '드물면 복구가 김',
        '주기적 지연',
      ],
      sources: [
        {
          title: 'PostgreSQL — WAL 설정',
          url: 'https://www.postgresql.org/docs/current/wal-configuration.html',
        },
      ],
    },
    {
      id: 'btree-vs-lsm',
      level: 'advanced',
      question: 'B-트리와 LSM 트리는 어떻게 다른가요?',
      answer: `B-트리는 정해진 자리를 찾아 고칩니다. 읽기와 범위 검색이 고르게 빠르지만, 흩어진 곳에 쓰는 일이 많으면 부담이 됩니다. PostgreSQL과 InnoDB가 씁니다.

LSM 트리는 쓰기를 메모리에 모았다가 정렬된 파일로 한꺼번에 내려놓고, 뒤에서 파일들을 합칩니다. 쓰기가 빠르지만 읽을 때 여러 파일을 볼 수 있고, 합치는 작업이 디스크를 씁니다. Cassandra와 RocksDB가 씁니다.

읽을 때의 부담은 블룸 필터로 그 파일에 키가 없다는 것을 미리 알아내 줄입니다.`,
      keywords: ['제자리 수정', '모아서 순차 쓰기', '읽기 / 쓰기에 맞춤', '컴팩션', '블룸 필터'],
      sources: [
        {
          title: 'RocksDB — 개요',
          url: 'https://github.com/facebook/rocksdb/wiki/RocksDB-Overview',
        },
      ],
    },
    {
      id: 'oltp-olap',
      level: 'practical',
      frequent: true,
      question: '통계 쿼리를 운영 DB에서 돌리면 왜 안 되나요?',
      answer: `많은 줄을 훑으면서 CPU와 디스크를 쓰고, 버퍼 풀에서 주문 처리에 필요한 페이지를 밀어냅니다. 그래서 상관없는 요청까지 느려집니다. 오래 열린 조회는 옛 버전 정리도 막습니다.

작을 때는 읽기 복제본에서 돌리거나 미리 집계한 표를 만듭니다. 커지면 컬럼 단위로 저장하는 분석용 DB로 옮깁니다. 필요한 컬럼만 읽고 압축이 잘 되어 집계가 훨씬 빠릅니다.

대신 데이터를 옮기는 파이프라인이 생기고, 숫자가 조금 늦게 반영됩니다.`,
      keywords: ['버퍼 풀 오염', '복제본', '미리 집계', '컬럼 저장', '반영 지연'],
      sources: [
        {
          title: 'AWS — OLAP과 OLTP의 차이',
          url: 'https://aws.amazon.com/compare/the-difference-between-olap-and-oltp/',
        },
      ],
    },
    {
      id: 'replication-vs-backup',
      level: 'basic',
      frequent: true,
      question: '복제본이 있으면 백업은 필요 없지 않나요?',
      answer: `필요합니다. 복제는 서버가 고장 났을 때 이어받기 위한 것이고, 백업은 데이터가 잘못됐을 때 돌아가기 위한 것입니다. 실수로 지운 데이터는 복제본에서도 곧바로 지워집니다.

백업은 물리 백업에 WAL을 함께 보관하는 방식이 좋습니다. 실수하기 직전 시각을 정해 되살릴 수 있기 때문입니다. 이것을 시점 복구라고 합니다.

되살릴 때는 운영 DB를 덮지 않고 새 인스턴스에 복구한 뒤 필요한 데이터만 옮깁니다. 그리고 정기적으로 복구를 연습해 걸리는 시간을 알아 둡니다.`,
      keywords: [
        '고장 대비 / 실수 대비',
        '삭제도 복제됨',
        '물리 백업 + WAL',
        '시점 복구',
        '복구 연습',
      ],
      sources: [
        {
          title: 'PostgreSQL — 연속 보관과 시점 복구',
          url: 'https://www.postgresql.org/docs/current/continuous-archiving.html',
        },
      ],
    },
  ],
};
