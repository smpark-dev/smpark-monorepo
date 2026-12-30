import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const RFC9110_IDEM = {
  title: 'RFC 9110 — 멱등 메서드',
  url: 'https://www.rfc-editor.org/rfc/rfc9110#name-idempotent-methods',
};
const STRIPE_IDEM = {
  title: 'Stripe API — Idempotent requests',
  url: 'https://docs.stripe.com/api/idempotent_requests',
};
const IETF_IDEM_KEY = {
  title: 'IETF 초안 — The Idempotency-Key HTTP Header Field',
  url: 'https://datatracker.ietf.org/doc/draft-ietf-httpapi-idempotency-key-header/',
};
const PG_LOCK = {
  title: 'PostgreSQL 문서 — 명시적 잠금',
  url: 'https://www.postgresql.org/docs/current/explicit-locking.html',
};
const REDIS_LOCK = {
  title: 'Redis 문서 — 분산 잠금',
  url: 'https://redis.io/docs/latest/develop/clients/patterns/distributed-locks/',
};
const KLEPPMANN_LOCK = {
  title: 'Martin Kleppmann — How to do distributed locking',
  url: 'https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html',
};

export const concurrencyIdempotency: Chapter = {
  slug: 'concurrency-idempotency',
  order: 3,
  title: '동시성과 멱등성 — 마지막 남은 공연 표 한 장',
  summary:
    '동시 요청이 만드는 경쟁 상태, 조건부 UPDATE, 비관적·낙관적 잠금, 분산 잠금, 멱등성 키와 유일 제약',
  importance: 'core',
  goals: [
    '웹 서버에서 경쟁 상태가 생기는 이유를 코드로 설명할 수 있습니다.',
    '비관적 잠금과 낙관적 잠금의 차이와 쓰임을 말할 수 있습니다.',
    '멱등성 키로 중복 요청을 막는 방법을 설명할 수 있습니다.',
  ],
  minutes: 19,
  prerequisites: '운영체제 2장(동기화), 1장(계층형 구조)',
  Note,
  deep: {
    summary:
      '표 10장을 200명에게 네 가지 방법으로 팔아 보고, 잠금이 엇갈리는 순간과 같은 결제가 세 번 온 순간을 만듭니다.',
    minutes: 12,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'stock-race',
      level: 'basic',
      frequent: true,
      must: true,
      question: '동시에 주문이 들어와 재고가 마이너스가 되는 문제는 어떻게 막나요?',
      answer: `재고를 조회한 뒤 애플리케이션에서 남았는지 판단하고 차감한 값을 저장하면, 동시에 온 요청들이 같은 재고 값을 읽고 각자 차감해 실제보다 많이 팔리는 경쟁 상태가 생깁니다. 서버가 여러 대일 수 있어 애플리케이션 메모리의 잠금으로는 막을 수 없습니다.

가장 간단한 방법은 확인과 차감을 UPDATE products SET stock = stock - 1 WHERE id = ? AND stock >= 1처럼 하나의 조건부 UPDATE로 합치고, 바뀐 행이 없으면 품절로 처리하는 것입니다. 데이터베이스가 행 단위로 원자적으로 처리하므로 끼어들 틈이 없습니다. 판단 로직이 복잡하면 SELECT FOR UPDATE로 비관적 잠금을 걸거나 버전 번호로 낙관적 잠금을 쓰고, 재고 컬럼에 0 이상이라는 제약을 둬 최종적으로 막을 수도 있습니다.`,
      keywords: [
        '읽기·판단·쓰기 사이 경쟁 상태',
        '서버 여러 대 → 앱 잠금 불충분',
        '조건부 UPDATE',
        '영향받은 행 수 확인',
        'FOR UPDATE·버전',
        'CHECK 제약',
      ],
      followUps: ['optimistic-vs-pessimistic', 'distributed-lock'],
      sources: [PG_LOCK],
    },
    {
      id: 'optimistic-vs-pessimistic',
      level: 'basic',
      frequent: true,
      must: true,
      question: '낙관적 잠금과 비관적 잠금의 차이는? 언제 무엇을 쓰나요?',
      answer: `비관적 잠금은 충돌이 일어날 것이라 보고, 데이터를 읽을 때 SELECT FOR UPDATE 같은 방식으로 잠가 트랜잭션이 끝날 때까지 다른 트랜잭션이 수정하지 못하게 합니다. 충돌이 나도 순서대로 처리되어 확실하지만, 대기 시간이 길어져 처리량이 줄고 잠금 순서에 따라 데드락이 생길 수 있습니다.

낙관적 잠금은 충돌이 드물 것이라 보고 잠그지 않은 채 작업한 뒤, 저장할 때 WHERE version = 읽은 버전 조건으로 그사이 다른 수정이 있었는지 확인합니다. 바뀌었으면 갱신이 실패하므로 다시 읽어 재시도하거나 사용자에게 알립니다. 잠금 대기가 없어 충돌이 적을 때 효율적이지만, 충돌이 잦으면 재시도가 늘어납니다. 그래서 좌석 예약처럼 경합이 심하면 비관적, 게시글 편집처럼 드물면 낙관적 잠금을 씁니다.`,
      keywords: [
        '비관적 = 읽을 때 잠금(FOR UPDATE)',
        '대기·데드락 위험',
        '낙관적 = 저장 시 버전 비교',
        '충돌 시 실패·재시도',
        '경합 심함 → 비관적',
        '경합 드묾 → 낙관적',
      ],
      followUps: ['stock-race', 'distributed-lock'],
      sources: [PG_LOCK],
    },
    {
      id: 'idempotency-key',
      level: 'practical',
      frequent: true,
      must: true,
      question: '결제 요청이 네트워크 문제로 두 번 들어오면 어떻게 막나요?',
      answer: `클라이언트는 응답을 받지 못하면 요청이 처리됐는지 알 수 없어 재시도하므로, 서버는 같은 요청이 여러 번 와도 한 번만 처리되게 멱등성을 보장해야 합니다. POST는 기본적으로 멱등하지 않아서 멱등성 키를 씁니다.

클라이언트가 요청마다 고유한 키를 만들어 Idempotency-Key 헤더에 담고 재시도할 때는 같은 키를 보냅니다. 서버는 처음 보는 키면 처리하고 키와 결과를 저장하며, 같은 키가 다시 오면 처리하지 않고 저장된 결과를 돌려줍니다. 같은 키로 처리 중인 요청이 겹치면 충돌 응답을 주고, 같은 키에 다른 요청 내용이 오면 거부합니다. 키 저장은 데이터베이스 유일 제약으로 해서 확인과 저장 사이의 경쟁 상태까지 막고, 키에는 보관 기간을 둡니다.`,
      keywords: [
        '응답 유실 → 재시도',
        'POST는 멱등하지 않음',
        'Idempotency-Key 헤더',
        '같은 키 = 저장된 결과 반환',
        '처리 중 충돌·다른 내용 거부',
        '유일 제약·보관 기간',
      ],
      followUps: ['unique-constraint'],
      sources: [STRIPE_IDEM, IETF_IDEM_KEY, RFC9110_IDEM],
    },
    {
      id: 'unique-constraint',
      level: 'practical',
      question: '중복 방지를 애플리케이션 코드가 아니라 DB 유일 제약으로 해야 하는 이유는?',
      answer: `애플리케이션에서 이미 있는지 조회한 뒤 없으면 저장하는 방식은, 조회와 저장 사이에 다른 요청이 끼어들 수 있어 동시에 온 요청이 둘 다 없다고 판단하고 모두 저장하는 경쟁 상태가 생깁니다.

데이터베이스의 유일 제약은 저장 시점에 데이터베이스가 원자적으로 검사하므로, 동시에 같은 값이 들어와도 하나만 성공하고 나머지는 제약 위반으로 거부됩니다. 애플리케이션은 이 오류를 잡아 기존 결과를 돌려주거나 이미 처리됐다고 안내하면 됩니다. 한 사용자당 쿠폰 한 번, 같은 주문 번호 한 번처럼 절대 중복되면 안 되는 규칙은 유일 제약으로 두면, 코드 실수나 잠금 만료가 있어도 데이터 무결성이 지켜집니다.`,
      keywords: [
        '조회 후 저장 = 경쟁 상태',
        '유일 제약 = 저장 시 원자적 검사',
        '하나만 성공',
        '위반 오류 처리',
        '최종 방어선·무결성',
      ],
      sources: [PG_LOCK],
    },
    {
      id: 'distributed-lock',
      level: 'advanced',
      question: 'Redis로 분산 잠금을 구현할 때 주의할 점은?',
      answer: `SET key 고유값 NX PX 만료시간처럼 키가 없을 때만 설정하고 만료 시간을 함께 줘서 잠금을 잡습니다. 만료 시간이 없으면 잠금을 잡은 서버가 죽었을 때 영원히 풀리지 않습니다. 해제할 때는 값이 자신의 고유값일 때만 지워야, 만료 후 다른 서버가 잡은 잠금을 실수로 지우지 않습니다. 이 확인과 삭제는 스크립트로 원자적으로 합니다.

또 작업이 GC 멈춤이나 네트워크 지연으로 만료 시간보다 오래 걸리면 잠금이 풀린 상태에서 두 서버가 동시에 작업할 수 있고, Redis 장애나 복제 지연 때도 잠금이 보장되지 않을 수 있습니다. 그래서 정확성이 꼭 필요한 작업은 잠금만 믿지 않고, 잠금마다 증가하는 펜싱 토큰을 저장소에서 확인하거나 데이터베이스 유일 제약·버전 조건으로 한 번 더 막습니다.`,
      keywords: [
        'SET NX PX',
        '만료 시간 필수',
        '자기 값일 때만 해제(원자적 스크립트)',
        '작업이 만료보다 길면 이중 실행',
        '장애·복제 지연',
        '펜싱 토큰·DB에서 재확인',
      ],
      sources: [REDIS_LOCK, KLEPPMANN_LOCK],
    },
  ],
};
