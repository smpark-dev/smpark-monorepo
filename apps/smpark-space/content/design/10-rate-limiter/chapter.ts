import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const STRIPE = {
  title: 'Stripe — Scaling your API with rate limiters',
  url: 'https://stripe.com/blog/rate-limiters',
};
const CF = {
  title: 'Cloudflare — Counting things, a lot of different things',
  url: 'https://blog.cloudflare.com/counting-things-a-lot-of-different-things/',
};
const LUA = {
  title: 'Redis 문서 — Scripting with Lua',
  url: 'https://redis.io/docs/latest/develop/programmability/eval-intro/',
};
const INCR = {
  title: 'Redis 문서 — INCR(처리율 제한 예)',
  url: 'https://redis.io/docs/latest/commands/incr/',
};
const RFC = {
  title: 'RFC 6585 — 429 Too Many Requests',
  url: 'https://www.rfc-editor.org/rfc/rfc6585.html',
};
const NGINX = {
  title: 'NGINX 문서 — Limiting Access to Proxied HTTP Resources',
  url: 'https://docs.nginx.com/nginx/admin-guide/security-controls/controlling-access-proxied-http/',
};
const MS = {
  title: 'Microsoft — Rate Limiting 패턴',
  url: 'https://learn.microsoft.com/en-us/azure/architecture/patterns/rate-limiting-pattern',
};

export const rateLimiter: Chapter = {
  slug: 'rate-limiter',
  order: 10,
  title: '처리율 제한 설계 — 오락실의 토큰 통',
  summary: '무엇을 지킬지, 세는 방법 네 가지, Redis와 원자적 처리, 429 응답, 고장 났을 때',
  importance: 'frequent',
  goals: [
    '세는 방법 네 가지를 견줘 고를 수 있습니다.',
    '서버가 여러 대일 때 한도가 새는 까닭과 막는 법을 설명할 수 있습니다.',
    '세는 장치가 고장 났을 때의 태도를 목적에 맞게 정할 수 있습니다.',
  ],
  minutes: 15,
  prerequisites: '3장(시스템 설계 접근법), 백엔드 2장(캐싱과 Redis), 7장(장애에 버티는 서버)',
  Note,
  deep: {
    summary:
      '통에 요청을 부어 보고, 세는 방법마다 드는 메모리와 거절당한 손님이 되돌아오는 물결을 쟀습니다.',
    minutes: 5,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'rate-limiter-overview',
      level: 'practical',
      frequent: true,
      question: '처리율 제한 장치를 설계해 보세요.',
      answer: `무엇을 지키려는지, 누구를 기준으로 셀지, 얼마나 정확해야 하는지를 먼저 묻습니다. API 게이트웨이나 미들웨어에서 사용자나 API 키마다 토큰 버킷을 두고, 서버가 여러 대이므로 통은 Redis에 둡니다. 채우기와 꺼내기는 Lua 스크립트로 한 번에 합니다.

넘으면 429와 Retry-After를 돌려줍니다. Redis가 멈추면 보통은 통과시키되 로그인처럼 위험한 것은 막습니다. 켜기 전에 기록만 하며 알맞은 한도를 정합니다.`,
      keywords: [
        '목적과 기준',
        '토큰 버킷',
        'Redis 공유',
        'Lua로 한 번에',
        '429와 Retry-After',
        '고장 때 태도',
      ],
      followUps: ['algorithm-compare', 'atomic-count', 'fail-open'],
      sources: [STRIPE, MS],
    },
    {
      id: 'algorithm-compare',
      level: 'basic',
      frequent: true,
      question: '고정 창과 토큰 버킷은 무엇이 다른가요?',
      answer: `고정 창은 1분마다 숫자를 새로 셉니다. 숫자 하나면 되어 단순하지만, 창이 바뀌는 앞뒤로 몰리면 짧은 시간에 한도의 두 배가 지나갑니다.

토큰 버킷은 일정한 속도로 차는 통에서 하나씩 씁니다. 통의 크기만큼 잠깐 몰리는 것은 봐주고 평균은 채우는 속도로 지켜집니다. 화면을 열 때 요청이 몰리는 정상 사용을 막지 않아 널리 쓰입니다. 더 정확해야 하면 시각을 모두 적거나, 앞 창의 비율로 어림합니다.`,
      keywords: ['경계에서 두 배', '통 크기와 속도', '몰림 허용', '슬라이딩 창'],
      sources: [STRIPE, CF],
    },
    {
      id: 'atomic-count',
      level: 'practical',
      frequent: true,
      question: '서버가 여러 대일 때 한도를 어떻게 정확히 지키나요?',
      answer: `서버마다 세면 한도가 대수만큼 늘어나므로 Redis 같은 공용 저장소에 셉니다. 이때 읽고 확인하고 쓰기를 따로 하면 동시에 온 요청이 같은 값을 보고 함께 통과합니다.

고정 창이면 INCR처럼 올리면서 결과를 받는 명령을 쓰고, 토큰 버킷처럼 셈이 필요하면 Lua 스크립트로 묶습니다. 시각은 서버마다 다를 수 있으니 Redis의 시각을 쓰고, 안 쓰는 기록은 저절로 지워지게 만료를 둡니다.`,
      keywords: ['공용 저장소', '경쟁 상태', 'INCR', 'Lua 스크립트', 'Redis 시각'],
      followUps: ['redis-load'],
      sources: [LUA, INCR],
    },
    {
      id: 'fail-open',
      level: 'practical',
      question: '처리율 제한용 Redis가 죽으면 어떻게 해야 하나요?',
      answer: `무엇을 지키려던 것인지에 따라 다릅니다. 서버 보호용이라면 통과시킵니다. 지켜 주는 장치 때문에 서비스가 멈추면 앞뒤가 바뀝니다. 비밀번호 대입이나 문자 발송처럼 뚫리면 피해가 큰 것은 막거나 더 엄하게 셉니다.

그사이에는 서버 안에서 대강 세는 방법으로 바꿉니다. Redis를 기다리는 시간을 짧게 끊고, 연속으로 실패하면 잠시 부르지 않습니다. 이 상태가 된 것을 알림으로 알 수 있어야 합니다.`,
      keywords: ['통과와 차단', '목적에 따라', '서버 안에서 세기', '짧은 시간 제한'],
      sources: [STRIPE],
    },
    {
      id: 'limit-key',
      level: 'practical',
      question: 'IP로 제한하면 어떤 문제가 있나요?',
      answer: `회사나 학교, 통신사처럼 한 IP를 많은 사람이 함께 쓰면 정상 사용자까지 막힙니다. 공격자는 IP를 쉽게 바꿉니다. 그래서 로그인한 뒤에는 사용자나 API 키로 세고, IP는 로그인 전의 넉넉한 한도로 둡니다. 로그인 시도는 계정과 IP를 함께 봅니다.

프록시 뒤에서는 모두 프록시의 IP로 보일 수 있습니다. 우리가 둔 프록시가 적은 값만 믿고, 손님이 보낸 X-Forwarded-For를 그대로 믿지 않습니다.`,
      keywords: ['공유 IP', '사용자 기준', '로그인 전후', '프록시 IP'],
      sources: [NGINX, CF],
    },
    {
      id: 'redis-load',
      level: 'advanced',
      question: '요청마다 Redis를 부르는 비용을 줄이려면 어떻게 하나요?',
      answer: `정확함을 조금 내줍니다. 서버가 토큰을 열 개씩 미리 받아 안에서 쓰거나, 안에서 세다가 1초마다 합칩니다. 그 사이에는 한도를 조금 넘거나, 받아 둔 토큰이 남아도 다른 서버가 못 씁니다.

사용자 번호로 Redis를 여러 대에 나눠 부담을 흩고, 아주 큰 고객은 미리 받는 양을 키웁니다. 서버 보호용은 대강이어도 되지만 요금과 이어진 한도는 정확해야 하므로, 목적마다 다르게 고릅니다.`,
      keywords: ['미리 받아 두기', '나중에 합치기', '샤딩', '정확함과 맞바꿈'],
      sources: [CF, MS],
    },
    {
      id: 'client-429',
      level: 'basic',
      question: '429를 받은 클라이언트는 어떻게 해야 하나요?',
      answer: `Retry-After에 적힌 시간만큼 기다렸다가 다시 보냅니다. 없으면 간격을 점점 늘리고, 여러 클라이언트가 한꺼번에 돌아오지 않도록 무작위로 조금씩 어긋나게 합니다. 횟수에도 끝을 둡니다.

되풀이해서 받는다면 다시 보내기로 풀 일이 아닙니다. 보내는 속도를 스스로 낮추고, 여러 건을 묶는 API나 캐시로 요청 수를 줄입니다.`,
      keywords: ['Retry-After', '백오프와 지터', '횟수 제한', '스스로 늦추기'],
      sources: [RFC, MS],
    },
  ],
};
