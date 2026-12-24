import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const LUA = {
  title: 'Redis 문서 — Scripting with Lua',
  url: 'https://redis.io/docs/latest/develop/programmability/eval-intro/',
};
const ZSET = {
  title: 'Redis 문서 — Sorted sets',
  url: 'https://redis.io/docs/latest/develop/data-types/sorted-sets/',
};
const LEVEL = {
  title: 'Microsoft — Queue-Based Load Leveling 패턴',
  url: 'https://learn.microsoft.com/en-us/azure/architecture/patterns/queue-based-load-leveling',
};
const SHED = {
  title: 'AWS Builders Library — Using load shedding to avoid overload',
  url: 'https://aws.amazon.com/builders-library/using-load-shedding-to-avoid-overload/',
};
const PGLOCK = {
  title: 'PostgreSQL 문서 — Explicit Locking',
  url: 'https://www.postgresql.org/docs/current/explicit-locking.html',
};

export const flashSale: Chapter = {
  slug: 'flash-sale',
  order: 6,
  title: '선착순 이벤트 설계 — 빵집의 한정 빵 100개',
  summary: '대기열로 속도 정하기, Redis로 싸게 거절하기, DB로 확정하기, 예약 만료와 맞춰 보기',
  importance: 'frequent',
  goals: [
    '선착순 문제에서 무엇을 먼저 물을지 말할 수 있습니다.',
    '요청을 단계마다 걸러 내는 구조를 그릴 수 있습니다.',
    '중간에 서버가 죽거나 결제가 늦을 때를 설명할 수 있습니다.',
  ],
  minutes: 16,
  prerequisites: '3장(시스템 설계 접근법), 백엔드 2장(캐싱과 Redis), 3장(동시성과 멱등성)',
  Note,
  deep: {
    summary:
      '같은 한 줄에 몰릴 때와 Redis에서 거절할 때의 빠르기를 재고, 번호표를 받고 죽은 여섯 명을 찾았습니다.',
    minutes: 6,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'flash-sale-overview',
      level: 'practical',
      frequent: true,
      question: '선착순 100명에게 쿠폰을 주는 시스템을 설계해 보세요.',
      answer: `먼저 100개를 넘으면 안 되는지, 한 사람이 몇 개까지인지, 바로 결과를 보여 줘야 하는지 묻습니다. 요청의 대부분은 실패하므로 앞에서 싸게 거절하는 구조로 갑니다.

화면과 CDN, 요청 수 제한으로 거르고, 많이 몰리면 대기열로 들어오는 속도를 정합니다. Redis에서 중복 확인과 차감을 한 번에 하고, 통과한 사람만 DB에서 조건부 UPDATE와 유일 제약으로 확정합니다. Redis가 틀려도 DB가 더 나가는 것을 막습니다. 초당 수십 건이라면 DB 한 문장으로 충분하다고 덧붙입니다.`,
      keywords: ['요구사항 확인', '싸게 거절', '대기열', 'Redis 차감', 'DB가 최종 결정'],
      followUps: ['redis-atomic', 'waiting-room'],
      sources: [LEVEL, SHED, LUA],
    },
    {
      id: 'redis-atomic',
      level: 'practical',
      frequent: true,
      question: 'Redis로 재고를 줄일 때 왜 Lua 스크립트를 쓰나요?',
      answer: `남은 수 확인, 이미 받았는지 확인, 하나 빼기, 받은 사람 적기를 따로 보내면 그 사이에 다른 요청이 끼어듭니다. 스크립트는 도는 동안 다른 명령이 끼어들지 못해 한 덩어리로 처리됩니다. DECR 하나만 쓰면 수는 정확하지만 한 사람이 두 번 받는 것을 못 막습니다.

스크립트가 길면 Redis 전체가 그동안 멈추므로 짧게 씁니다. 클러스터에서는 함께 쓰는 키가 같은 서버에 있어야 해서 키 이름에 해시 태그를 붙입니다.`,
      keywords: ['끼어들 틈 없음', '중복 확인과 차감', 'DECR의 한계', '짧게', '해시 태그'],
      followUps: ['redis-db-mismatch'],
      sources: [LUA],
    },
    {
      id: 'waiting-room',
      level: 'practical',
      question: '대기열은 어떻게 만들고 무엇이 좋아지나요?',
      answer: `온 순서를 Redis의 Sorted Set에 넣어 순번을 알려 주고, 뒤쪽이 감당할 만큼 차례로 빼서 잠깐 쓰는 입장권을 줍니다. 서버는 입장권이 있는 요청만 받습니다.

좋은 점은 얼마나 몰리든 뒤쪽이 받는 양을 우리가 정한다는 것입니다. 화면을 닫은 사람이 자리를 차지하지 않게 신호가 끊기면 빼고, 입장권에는 짧은 유효 시간을 둡니다. 순번 조회가 다시 몰리지 않게 물어보는 간격을 뒤쪽 사람일수록 길게 합니다.`,
      keywords: ['Sorted Set', '순번', '입장권', '들이는 속도 조절', '떠난 사람 정리'],
      sources: [ZSET, LEVEL],
    },
    {
      id: 'redis-db-mismatch',
      level: 'advanced',
      frequent: true,
      question: 'Redis에서는 줄었는데 DB에 저장하기 전에 서버가 죽으면 어떻게 되나요?',
      answer: `그 몫이 사라져 덜 팔립니다. 더 팔리는 것보다 낫지만 되돌릴 길이 필요합니다. Redis에 받은 사람과 시각을 적어 두고, 주기적으로 DB와 견줘 오래됐는데 주문이 없으면 되돌립니다.

받은 사실을 메시지 큐에 남겨 다른 서버가 이어서 처리하게 할 수도 있습니다. 차감과 큐에 넣는 것 사이에도 틈이 있으므로, 같은 스크립트 안에서 Redis Streams에 함께 적거나 맞춰 보기를 계속 둡니다. 어느 경우든 저장은 두 번 해도 괜찮게 유일 제약을 둡니다.`,
      keywords: ['덜 팔림', '받은 시각 기록', '주기적 대조', '큐로 이어받기', '유일 제약'],
      followUps: ['payment-expiry'],
      sources: [LUA, LEVEL],
    },
    {
      id: 'payment-expiry',
      level: 'advanced',
      question:
        '결제 시간이 지나 예약을 풀었는데, 바로 뒤에 결제가 완료됐습니다. 어떻게 처리하나요?',
      answer: `예약 상태를 조건으로 건 UPDATE로 한쪽만 이기게 합니다. 만료와 결제 완료 모두 상태가 맡아 둠일 때만 바꾸므로, 먼저 한 쪽만 한 줄이 바뀝니다. 만료가 이겼으면 결제는 받은 돈을 돌려주거나, 남은 재고가 있으면 다시 잡아 줍니다.

부딪힘을 줄이려면 결제사에 거는 제한 시간을 예약보다 짧게 두고, 풀기 전에 결제사에 결과를 한 번 더 묻습니다. 결제 알림은 여러 번 올 수 있어 멱등하게 받습니다.`,
      keywords: ['상태 조건 UPDATE', '한쪽만 성공', '환불', '결제 제한 시간을 짧게', '멱등'],
      sources: [PGLOCK],
    },
    {
      id: 'hot-row',
      level: 'advanced',
      question: '재고가 한 행이면 왜 병목이 되나요?',
      answer: `같은 행을 고치는 트랜잭션은 배타 잠금 때문에 한 줄로 서야 합니다. 한 번에 2밀리초를 쥐면 초당 500번이 한계이고, 서버를 늘려도 나아지지 않습니다. 기다리는 동안 DB 연결도 쥐고 있어 다른 기능까지 느려집니다.

앞에서 걸러 오는 수를 줄이는 것이 먼저입니다. 재고가 많으면 여러 행으로 나눠 다른 행을 고치게 할 수 있지만, 한 칸만 떨어졌을 때 옆 칸을 보는 규칙이 필요합니다. 행을 고치는 문장은 트랜잭션의 끝에 두어 짧게 쥡니다.`,
      keywords: ['배타 잠금', '초당 한계', '앞에서 거르기', '재고 나누기', '짧게 쥐기'],
      sources: [PGLOCK, SHED],
    },
  ],
};
