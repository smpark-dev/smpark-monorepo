import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const PG_COUNT = {
  title: 'PostgreSQL 위키 — 연결은 몇 개가 알맞나',
  url: 'https://wiki.postgresql.org/wiki/Number_Of_Database_Connections',
};
const PG_CLIENT = {
  title: 'PostgreSQL 문서 — 시간 제한 설정',
  url: 'https://www.postgresql.org/docs/current/runtime-config-client.html',
};
const PG_CONNECTION = {
  title: 'PostgreSQL 문서 — 연결 설정(max_connections)',
  url: 'https://www.postgresql.org/docs/current/runtime-config-connection.html',
};
const PG_ACTIVITY = {
  title: 'PostgreSQL 문서 — pg_stat_activity',
  url: 'https://www.postgresql.org/docs/current/monitoring-stats.html',
};
const NODE_POOL = {
  title: 'node-postgres 문서 — 커넥션 풀',
  url: 'https://node-postgres.com/features/pooling',
};
const PGBOUNCER = {
  title: 'PgBouncer 문서 — 방식마다 되는 것',
  url: 'https://www.pgbouncer.org/features.html',
};

export const connectionPool: Chapter = {
  slug: 'connection-pool',
  order: 13,
  title: '커넥션 풀과 시간 제한 — 공유 자전거 대여소',
  summary:
    'DB 연결을 빌려 쓰는 까닭, 돌려주지 않는 버그, 풀 크기 셈하기, 풀 고갈, 조회를 DB에서 끊기, 끊긴 연결과 남은 설정',
  importance: 'frequent',
  goals: [
    '커넥션 풀을 쓰는 까닭과 풀 크기를 정하는 두 가지 셈을 말할 수 있습니다.',
    '"앱은 멈췄는데 DB는 한가하다"의 까닭을 찾는 순서를 설명할 수 있습니다.',
    '시간 제한을 어디에 어떤 순서로 두는지 설명할 수 있습니다.',
  ],
  minutes: 17,
  prerequisites: '2장(트랜잭션과 격리 수준)',
  Note,
  deep: {
    summary:
      '풀의 크기를 하나씩 바꿔 재고, 돌려주지 않는 코드와 둘을 빌리는 코드가 멈추는 순간을 만들어 DB 쪽에서 들여다봤습니다.',
    minutes: 15,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'why-pool',
      level: 'basic',
      frequent: true,
      must: true,
      question: '커넥션 풀은 무엇이고 왜 쓰나요?',
      answer: `DB 연결을 미리 몇 개 맺어 두고 요청마다 빌려 쓰고 돌려주는 것입니다.

연결을 새로 맺으려면 TCP 인사, 암호화 약속, 인증을 거쳐 여러 번 오가야 하고, PostgreSQL은 연결마다 프로세스도 하나 띄웁니다. 조회보다 훨씬 비싸서 맺어 둔 것을 다시 씁니다.

동시에 DB로 가는 수를 정해 주는 역할도 합니다. 요청이 몰려도 정해진 수만 DB로 들어가고 나머지는 앱에서 기다리므로 DB가 무너지지 않습니다.`,
      keywords: ['연결을 맺는 비용', '빌리고 돌려주기', '재사용', '동시 접근 수 제한'],
      followUps: ['pool-size', 'connection-leak'],
      sources: [NODE_POOL, PG_CONNECTION],
    },
    {
      id: 'pool-size',
      level: 'practical',
      frequent: true,
      question: '커넥션 풀의 크기는 어떻게 정하나요? 크게 잡으면 왜 안 되나요?',
      answer: `두 가지를 셈합니다. 먼저 1초에 오는 요청 수에 연결을 쥐는 시간을 곱하면 동시에 필요한 수가 나옵니다. 1초에 200건이고 50ms씩 쥐면 10개이고, 여기에 여유를 더합니다.

다음으로 앱 서버의 수에 풀 크기를 곱한 값이 DB의 최대 연결 수를 넘지 않는지 봅니다. 배포 중에는 옛 서버와 새 서버가 함께 떠 있으니 두 배로 봅니다.

크게 잡으면 DB의 CPU와 디스크를 놓고 서로 밀립니다. 끝내는 일의 수는 그대로인데 저마다 느려지고 뒤처지는 요청이 생깁니다. 작게 시작해 연결을 기다린 시간을 보며 고칩니다.`,
      keywords: [
        '요청 수 × 쥐는 시간',
        '서버 수 × 풀 크기',
        '배포 때 두 배',
        'CPU와 디스크가 한계',
        '기다린 시간을 보고 조정',
      ],
      followUps: ['pool-exhausted', 'many-servers'],
      sources: [PG_COUNT, PG_CONNECTION],
    },
    {
      id: 'connection-leak',
      level: 'practical',
      question: '앱은 멈췄는데 DB의 CPU는 한가합니다. 무엇을 의심하나요?',
      answer: `풀에서 연결을 얻지 못해 요청이 앱 안에서 줄을 선 상태를 의심합니다. DB까지 가지 못하니 DB는 한가합니다.

DB에서 연결들의 상태를 봅니다. 모두 idle인데 앱은 남은 것이 없다고 하면 빌린 연결을 돌려주지 않는 코드가 있는 것입니다. 오류가 나는 길에서 반납을 빠뜨린 곳을 찾아 finally로 옮깁니다.

idle in transaction이 많으면 트랜잭션을 연 채 외부 API를 부르거나, 한 요청이 연결을 두 개 빌려 서로 기다리는 것입니다.`,
      keywords: [
        '풀 대기',
        'pg_stat_activity의 상태',
        'idle이면 누수',
        'idle in transaction이면 쥔 채 딴 일',
        'finally에서 반납',
      ],
      followUps: ['pool-exhausted', 'two-connections'],
      sources: [PG_ACTIVITY, NODE_POOL],
    },
    {
      id: 'pool-exhausted',
      level: 'practical',
      frequent: true,
      question: '커넥션 풀이 고갈됐습니다. 어떻게 대응하나요?',
      answer: `풀 크기부터 늘리지 않고 무엇이 연결을 오래 쥐는지 찾습니다.

느린 조회 때문이면 그 조회를 끊고 고칩니다. 트랜잭션 안에서 외부를 부르고 있으면 밖으로 뺍니다. 돌려주지 않는 코드면 반납을 finally로 옮깁니다. 급하면 앱을 다시 켜거나 무거운 기능을 잠시 끕니다.

다시 안 나게 하려면 연결을 기다리는 시간에 한도를 두어 빨리 실패하게 하고, 무거운 작업에는 작은 풀을 따로 주고, 기다리는 요청 수에 알림을 겁니다. 정말 요청이 늘어 모자란 것이라면 그때 DB의 한도를 보며 늘립니다.`,
      keywords: [
        '오래 쥐는 까닭부터',
        '외부 호출을 트랜잭션 밖으로',
        '대기 시간 한도',
        '풀 나누기',
        '기다리는 수에 알림',
      ],
      followUps: ['pool-size', 'timeout-layers'],
      sources: [PG_ACTIVITY, PG_COUNT],
    },
    {
      id: 'two-connections',
      level: 'advanced',
      question: '한 요청이 DB 연결을 두 개 쓰면 어떤 위험이 있나요?',
      answer: `풀이 10개일 때 요청 10개가 동시에 와서 하나씩 쥐고 두 번째를 기다리면, 돌려줄 사람이 없어 모두 멈춥니다. 교착 상태입니다.

기다리는 곳이 앱의 풀이라 DB의 데드락 감시에는 잡히지 않습니다. 하나씩 시험하면 절대 나타나지 않고, 동시에 온 수가 풀 크기에 닿는 순간 한꺼번에 멈춥니다.

트랜잭션 안에서 부르는 함수에 같은 연결을 넘겨 하나로 일하게 고칩니다. 스프링의 REQUIRES_NEW처럼 꼭 두 개가 필요하면 풀을 동시 작업 수보다 넉넉히 두고, 얻는 시간에 한도를 둡니다.`,
      keywords: [
        '서로 두 번째를 기다림',
        'DB는 알아채지 못함',
        '풀 크기에 닿는 순간',
        '같은 연결을 넘기기',
        'REQUIRES_NEW',
      ],
      followUps: ['connection-leak'],
      sources: [NODE_POOL],
    },
    {
      id: 'timeout-layers',
      level: 'practical',
      question: '사용자가 화면을 닫았는데 DB에서는 조회가 계속 돕니다. 어떻게 막나요?',
      answer: `앱이나 브라우저가 기다리기를 그만둬도 DB는 모르고 끝까지 계산합니다. 느려서 새로 고칠 때마다 같은 조회가 하나씩 더해져 더 느려집니다.

DB의 statement_timeout으로 조회 시간의 한도를 정하면 DB가 스스로 멈춥니다. 트랜잭션을 열어 둔 채 쉬는 연결은 idle_in_transaction_session_timeout으로 끊습니다.

시간 제한은 안쪽이 먼저 끝나게 맞춥니다. DB, 앱, 로드밸런서 순서로 길어지게 두면 어디서 실패했는지 알 수 있고, 바깥이 포기한 일을 안쪽이 계속하지 않습니다.`,
      keywords: [
        'DB는 포기를 모름',
        'statement_timeout',
        'idle in transaction 끊기',
        '안쪽이 더 짧게',
        '새로 고침이 쌓임',
      ],
      followUps: ['pool-exhausted'],
      sources: [PG_CLIENT],
    },
    {
      id: 'session-state',
      level: 'advanced',
      question: '커넥션 풀을 쓸 때 SET으로 세션 설정을 바꾸면 왜 위험한가요?',
      answer: `설정이 연결에 남기 때문입니다. 연결을 돌려준 뒤 다른 요청이 빌리면 앞 요청의 설정을 그대로 씁니다.

시간 제한이 늘어난 채 남는 정도면 다행이고, 지금 회사나 사용자를 SET으로 적어 두고 그것으로 볼 수 있는 줄을 가르는 서비스라면 남의 데이터가 보일 수 있습니다.

트랜잭션 안에서 SET LOCAL을 쓰면 끝날 때 저절로 사라집니다. 트랜잭션마다 연결을 바꿔 주는 PgBouncer를 쓴다면 세션 잠금이나 LISTEN처럼 연결에 기대는 기능도 쓰지 않습니다.`,
      keywords: [
        '설정이 연결에 남음',
        '다음 요청이 물려받음',
        'SET LOCAL',
        '남의 데이터 노출',
        '트랜잭션 방식 풀러',
      ],
      followUps: ['many-servers'],
      sources: [
        {
          title: 'PostgreSQL 문서 — SET',
          url: 'https://www.postgresql.org/docs/current/sql-set.html',
        },
        PGBOUNCER,
      ],
    },
    {
      id: 'many-servers',
      level: 'practical',
      question: '앱 서버를 늘렸더니 DB가 연결을 거절합니다. 어떻게 하나요?',
      answer: `서버 수에 풀 크기를 곱한 값이 DB의 최대 연결 수를 넘은 것입니다. 서버가 늘면 서버마다의 풀은 줄여야 합니다.

DB의 한도를 올리는 것은 마지막에 봅니다. 연결마다 메모리를 쓰고, 동시에 일하는 수가 CPU보다 훨씬 많아지면 서로 밀려 느려집니다.

서버가 아주 많거나 서버리스라면 PgBouncer나 RDS Proxy처럼 연결을 모아 주는 것을 사이에 둡니다. 앱 쪽 연결은 수백 개여도 DB 쪽은 열 개 안팎으로 처리합니다.`,
      keywords: [
        '서버 수 × 풀 크기',
        '서버마다 풀 줄이기',
        '한도 올리기는 마지막',
        '커넥션 풀러',
        '배포 때 겹침',
      ],
      followUps: ['pool-size', 'session-state'],
      sources: [PG_CONNECTION, PGBOUNCER],
    },
    {
      id: 'stale-connection',
      level: 'advanced',
      question: '한가하다가 처음 온 요청만 실패합니다. 왜 그럴까요?',
      answer: `풀에서 오래 쉰 연결을 중간의 방화벽이나 로드밸런서가 조용히 버렸는데, 풀은 살아 있다고 믿고 빌려준 것입니다. 거절 신호가 없으면 오류도 없이 답을 기다리기만 합니다.

풀이 쉬는 연결을 버리는 시간을 중간 장비의 한도보다 짧게 두고, 멀쩡한 연결도 정한 수명이 지나면 새것으로 바꿉니다. TCP keepalive를 켜거나, 빌려주기 전에 살아 있는지 확인하는 설정도 있습니다.

그래도 답이 안 올 때를 위해 드라이버의 응답 시간 제한을 둡니다. DB를 다시 켤 때 끊긴다는 소식을 앱이 처리하는지도 봅니다.`,
      keywords: [
        '중간 장비가 조용히 버림',
        '쉬는 시간 한도',
        '최대 수명',
        '빌려주기 전 확인',
        '드라이버 시간 제한',
      ],
      followUps: ['timeout-layers'],
      sources: [
        { title: 'node-postgres 문서 — Pool', url: 'https://node-postgres.com/apis/pool' },
        PG_CONNECTION,
      ],
    },
  ],
};
