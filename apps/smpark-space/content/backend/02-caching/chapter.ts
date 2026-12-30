import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const REDIS_DOCS = {
  title: 'Redis 문서 — 개발 가이드',
  url: 'https://redis.io/docs/latest/develop/',
};
const REDIS_TYPES = {
  title: 'Redis 문서 — 자료형',
  url: 'https://redis.io/docs/latest/develop/data-types/',
};
const REDIS_EVICTION = {
  title: 'Redis 문서 — 키 축출(eviction)',
  url: 'https://redis.io/docs/latest/develop/reference/eviction/',
};
const REDIS_PERSIST = {
  title: 'Redis 문서 — 영속화(RDB, AOF)',
  url: 'https://redis.io/docs/latest/operate/oss_and_stack/management/persistence/',
};
const MS_CACHE_ASIDE = {
  title: 'Microsoft — Cache-Aside 패턴',
  url: 'https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside',
};
const AWS_PATTERNS = {
  title: 'AWS — Redis를 이용한 데이터베이스 캐싱 패턴',
  url: 'https://docs.aws.amazon.com/whitepapers/latest/database-caching-strategies-using-redis/caching-patterns.html',
};
const STAMPEDE = {
  title: 'Wikipedia — Cache stampede',
  url: 'https://en.wikipedia.org/wiki/Cache_stampede',
};

export const caching: Chapter = {
  slug: 'caching',
  order: 2,
  title: '캐싱 전략과 Redis — 도서관 안내대의 복사본',
  summary:
    '서버 캐시를 쓰는 이유와 대가, Redis가 빠른 이유, Cache-Aside와 쓰기 방식, 무효화와 TTL, 캐시 스탬피드',
  importance: 'core',
  goals: [
    '캐시를 쓰면 얻는 것과 잃는 것, 캐시하기 좋은 데이터를 말할 수 있습니다.',
    'Cache-Aside, Write-Through, Write-Back의 차이를 설명할 수 있습니다.',
    '캐시 무효화 방법과 캐시 스탬피드 대응을 말할 수 있습니다.',
  ],
  minutes: 21,
  prerequisites: '1장(계층형 구조), 운영체제 8장(메모리 계층과 캐시)',
  Note,
  deep: {
    summary:
      '100명이 한꺼번에 몰렸을 때와 옛값이 남는 순간을 직접 만들고, Redis가 꽉 찼을 때 벌어지는 일을 봅니다.',
    minutes: 12,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'why-cache',
      level: 'basic',
      frequent: true,
      must: true,
      question: '서버에서 캐시를 쓰는 이유와, 캐시하기 좋은 데이터는?',
      answer: `캐시는 자주 쓰는 데이터를 데이터베이스보다 빠른 메모리 같은 저장소에 복사해 두는 것입니다. 디스크 기반 데이터베이스 조회나 비싼 계산, 외부 API 호출을 반복하지 않아 응답 시간이 줄고, 데이터베이스가 받는 요청이 줄어 트래픽이 몰려도 버틸 수 있습니다.

캐시하기 좋은 데이터는 읽기가 쓰기보다 훨씬 많고, 약간 늦게 반영돼도 문제가 없으며, 만들기 비싼 데이터입니다. 상품 상세, 설정값, 인기 글 목록, 집계 결과가 대표적입니다. 반대로 잔액이나 재고처럼 항상 정확해야 하는 값을 캐시 값으로 판단하면 안 되고, 캐시를 쓰면 데이터가 잠시 오래될 수 있다는 점과 운영·무효화 비용을 감수해야 합니다.`,
      keywords: [
        '빠른 저장소에 복사',
        '응답 시간 단축',
        'DB 부하 감소',
        '읽기 많고 늦어도 되고 비싼 데이터',
        '정확해야 하는 값은 주의',
        '오래된 데이터·관리 비용',
      ],
      followUps: ['cache-patterns', 'redis-fast'],
      sources: [AWS_PATTERNS],
    },
    {
      id: 'redis-fast',
      level: 'basic',
      frequent: true,
      must: true,
      question: 'Redis는 왜 빠른가요? 단일 스레드인데 괜찮은가요?',
      answer: `Redis는 데이터를 메모리에 저장하므로 디스크 접근이 없고, 자료구조가 단순하며 명령이 작습니다. 또 명령 처리를 단일 스레드 이벤트 루프로 하고 I/O 멀티플렉싱으로 많은 연결을 다루기 때문에, 스레드 간 잠금 경쟁이나 컨텍스트 스위칭 비용이 거의 없습니다.

대부분의 명령은 매우 짧게 끝나므로 단일 스레드로도 초당 많은 요청을 처리할 수 있고, 명령이 하나씩 순서대로 실행되어 INCR 같은 연산이 원자적으로 동작하는 장점도 있습니다. 대신 오래 걸리는 명령 하나가 모든 요청을 막으므로, 운영 환경에서 KEYS 같은 전체 탐색 명령 대신 SCAN을 쓰고 큰 키를 피해야 합니다.`,
      keywords: [
        '메모리 저장',
        '단순한 자료구조',
        '단일 스레드 이벤트 루프',
        'I/O 멀티플렉싱',
        '잠금 경쟁 없음·원자적 명령',
        '느린 명령이 전체 차단 → SCAN',
      ],
      followUps: ['redis-data-types', 'local-vs-distributed'],
      sources: [REDIS_DOCS, REDIS_TYPES],
    },
    {
      id: 'cache-patterns',
      level: 'practical',
      frequent: true,
      must: true,
      question: 'Cache-Aside, Write-Through, Write-Back의 차이는?',
      answer: `Cache-Aside는 애플리케이션이 먼저 캐시를 조회하고, 없으면 데이터베이스에서 읽어 캐시에 넣는 방식입니다. 단순하고 실제로 읽힌 데이터만 캐시되며 캐시가 장애가 나도 데이터베이스로 동작할 수 있지만, 처음 요청은 느리고 데이터 변경 시 별도로 무효화해야 합니다.

Write-Through는 쓰기 때 캐시와 데이터베이스를 함께 갱신해 캐시가 항상 최신이지만, 쓰기 지연이 늘고 읽히지 않는 데이터도 캐시에 쌓입니다. Write-Back은 캐시에만 먼저 쓰고 나중에 모아서 데이터베이스에 반영해 쓰기가 매우 빠르지만, 반영 전에 캐시가 죽으면 데이터를 잃을 수 있습니다. 일반적인 웹 서비스는 Cache-Aside 읽기와 데이터베이스 수정 후 캐시 삭제를 많이 씁니다.`,
      keywords: [
        'Cache-Aside = 없으면 채움',
        '단순·장애 시 DB로',
        'Write-Through = 함께 갱신, 쓰기 느림',
        'Write-Back = 나중에 반영, 유실 위험',
        'DB 수정 후 캐시 삭제',
      ],
      followUps: ['cache-consistency'],
      sources: [MS_CACHE_ASIDE, AWS_PATTERNS],
    },
    {
      id: 'cache-consistency',
      level: 'practical',
      question: '데이터베이스와 캐시의 데이터가 달라지는 문제는 어떻게 다루나요?',
      answer: `데이터를 수정할 때 데이터베이스를 먼저 갱신한 뒤 해당 캐시 키를 삭제하는 방식을 많이 씁니다. 캐시를 새 값으로 덮어쓰면 동시에 일어난 두 수정의 순서가 엇갈려 옛 값이 남을 수 있지만, 삭제하면 다음 읽기가 데이터베이스의 최신 값을 다시 채웁니다.

그래도 수정과 읽기가 겹치는 짧은 순간이나 삭제 실패로 불일치가 남을 수 있으므로, 모든 캐시에 TTL을 두어 결국 최신 값으로 돌아오게 합니다. TTL은 해당 데이터가 얼마나 늦어도 되는지에 맞춰 정하고, 더 강한 일관성이 필요하면 변경 이벤트를 받아 캐시를 지우거나 지연 후 한 번 더 삭제하며, 정확성이 필수인 값은 캐시를 믿지 않고 데이터베이스에서 확인합니다.`,
      keywords: [
        'DB 갱신 후 캐시 삭제',
        '덮어쓰기는 순서 꼬임 위험',
        '다음 읽기가 다시 채움',
        '항상 TTL',
        '변경 이벤트·지연 이중 삭제',
        '정확성 필수는 DB 확인',
      ],
      sources: [MS_CACHE_ASIDE],
    },
    {
      id: 'cache-stampede',
      level: 'advanced',
      frequent: true,
      question: '캐시 스탬피드(thundering herd)란 무엇이고 어떻게 막나요?',
      answer: `요청이 많은 인기 캐시 키가 만료되는 순간, 그 키를 찾던 수많은 요청이 동시에 캐시 실패를 겪고 모두 데이터베이스로 같은 조회를 보내 부하가 폭증하는 현상입니다. 같은 TTL로 한꺼번에 저장한 키들이 동시에 만료될 때도 비슷한 일이 생깁니다.

막는 방법으로는 캐시를 다시 채우는 작업을 한 요청만 하도록 분산 잠금이나 요청 합치기를 쓰고 나머지는 잠깐 기다리거나 이전 값을 받게 하는 방법, 만료되기 전에 미리 백그라운드에서 갱신하거나 만료가 가까워지면 확률적으로 일찍 갱신하는 방법, TTL에 무작위 값을 더해 만료 시점을 흩는 방법이 있습니다. 데이터베이스에 없는 키를 반복 요청하는 경우에는 빈 결과도 짧게 캐시해 매번 데이터베이스까지 가지 않게 합니다.`,
      keywords: [
        '인기 키 만료 순간 동시 실패',
        'DB로 요청 폭주',
        '한 요청만 재생성(잠금·합치기)',
        '사전·확률적 조기 갱신',
        'TTL 지터',
        '빈 결과 캐시',
      ],
      sources: [STAMPEDE],
    },
    {
      id: 'local-vs-distributed',
      level: 'advanced',
      question: '로컬 캐시와 Redis 같은 분산 캐시는 언제 쓰나요? Redis 데이터는 사라지지 않나요?',
      answer: `로컬 캐시는 애플리케이션 프로세스 메모리에 두어 네트워크 왕복이 없어 가장 빠르지만, 서버가 여러 대면 서버마다 내용이 달라지고 무효화를 모든 서버에 알려야 하며, 메모리를 서버마다 중복으로 씁니다. 그래서 거의 바뀌지 않는 작은 데이터에 짧은 TTL로 씁니다. 분산 캐시는 모든 서버가 같은 캐시를 공유해 무효화가 한 번이면 되고 서버를 늘려도 일관되지만, 네트워크 비용과 운영할 서버가 생깁니다. 두 단계를 함께 쓰기도 합니다.

Redis는 메모리 저장소라 재시작이나 장애 시 데이터가 사라질 수 있습니다. 주기적 스냅샷인 RDB와 명령 기록인 AOF로 영속화할 수 있고 복제로 가용성을 높일 수 있지만, 캐시로 쓸 때는 사라져도 원본 데이터베이스에서 다시 만들 수 있는 데이터만 담는 것이 원칙이며, 메모리가 차면 설정한 축출 정책에 따라 키가 지워진다는 점도 고려합니다.`,
      keywords: [
        '로컬 = 가장 빠름, 서버별 불일치',
        '분산 = 공유·무효화 한 번, 네트워크 비용',
        '2단계 캐시',
        'RDB·AOF 영속화',
        '복제',
        '재생성 가능한 데이터만',
        '축출 정책',
      ],
      sources: [REDIS_PERSIST, REDIS_EVICTION],
    },
    {
      id: 'redis-data-types',
      level: 'basic',
      frequent: true,
      question: 'Redis의 자료형을 아는 대로 말하고, 각각 어디에 쓰는지 설명해 주세요.',
      answer: `String은 값 하나로, 캐시와 카운터, 잠금에 씁니다. Hash는 한 키 아래 여러 필드를 두어 회원 정보나 세션처럼 일부만 고치는 데 씁니다.

List는 순서가 있는 줄이라 간단한 작업 대기열이나 최근 본 상품에, Set은 겹치지 않는 모음이라 좋아요 누른 사람이나 방문자 집계에 씁니다.

Sorted Set은 점수로 정렬된 모음이라 순위표와 대기 순번에 씁니다. 넣을 때 정렬해 두어 등수를 O(log N)에 압니다. Stream은 번호가 붙는 기록으로, 여러 소비자가 나눠 읽는 작은 이벤트 큐에 씁니다.`,
      keywords: [
        'String: 캐시·카운터',
        'Hash: 객체·세션',
        'List: 대기열',
        'Set: 중복 없는 모음',
        'Sorted Set: 순위표',
        'Stream: 이벤트',
      ],
      followUps: ['redis-fast'],
      sources: [
        { title: 'Redis — Data types', url: 'https://redis.io/docs/latest/develop/data-types/' },
      ],
    },
  ],
};
