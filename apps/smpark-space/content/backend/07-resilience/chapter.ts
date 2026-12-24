import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const AWS_RETRY = {
  title: 'AWS Builders’ Library — Timeouts, retries, and backoff with jitter',
  url: 'https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/',
};
const FOWLER_CB = {
  title: 'Martin Fowler — CircuitBreaker',
  url: 'https://martinfowler.com/bliki/CircuitBreaker.html',
};
const MS_CB = {
  title: 'Microsoft — Circuit Breaker 패턴',
  url: 'https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker',
};
const MS_BULKHEAD = {
  title: 'Microsoft — Bulkhead 패턴',
  url: 'https://learn.microsoft.com/en-us/azure/architecture/patterns/bulkhead',
};
const MS_RATE = {
  title: 'Microsoft — Rate Limiting 패턴',
  url: 'https://learn.microsoft.com/en-us/azure/architecture/patterns/rate-limiting-pattern',
};
const RFC6585 = {
  title: 'RFC 6585 — 429 Too Many Requests',
  url: 'https://www.rfc-editor.org/rfc/rfc6585#section-4',
};
const SRE_OVERLOAD = {
  title: 'Google SRE Book — Handling Overload',
  url: 'https://sre.google/sre-book/handling-overload/',
};

export const resilience: Chapter = {
  slug: 'resilience',
  order: 7,
  title: '장애에 버티는 서버 — 전화가 안 되는 거래처',
  summary:
    '연쇄 장애가 생기는 이유, 타임아웃, 백오프와 지터를 쓴 재시도, 서킷 브레이커와 대체 응답, 처리율 제한, 벌크헤드',
  importance: 'frequent',
  goals: [
    '느린 외부 호출이 연쇄 장애로 번지는 과정을 설명할 수 있습니다.',
    '안전한 재시도의 조건과 지수 백오프·지터를 말할 수 있습니다.',
    '서킷 브레이커의 세 상태와 처리율 제한 알고리즘을 설명할 수 있습니다.',
  ],
  minutes: 15,
  prerequisites: '3장(동시성과 멱등성), 6장(모놀리식과 MSA)',
  Note,
  deep: {
    summary:
      '느려진 거래처 하나가 상관없는 화면을 7초 멈추게 하는 것을 재현하고, 장치를 하나씩 켜 봤습니다.',
    minutes: 7,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'cascading-failure',
      level: 'basic',
      frequent: true,
      question: '외부 API가 느려지면 우리 서비스에는 어떤 일이 생기고, 어떻게 막나요?',
      answer: `외부 호출에 타임아웃이 없거나 길면, 요청을 처리하는 스레드나 연결, 소켓이 응답을 기다리며 계속 묶입니다. 요청이 계속 들어오면 곧 새 요청을 처리할 자원이 바닥나 우리 서비스도 응답하지 못하고, 우리를 호출하는 서비스까지 같은 이유로 멈추는 연쇄 장애가 됩니다. 완전히 죽은 서비스는 바로 실패하지만 느린 서비스는 자원을 오래 붙잡아 더 위험합니다.

막으려면 모든 외부 호출에 연결과 응답 타임아웃을 명시하고, 일시적 오류만 제한된 횟수로 재시도하며, 실패가 계속되면 서킷 브레이커로 호출을 차단해 즉시 실패시킵니다. 차단된 동안에는 캐시된 값이나 기본값 같은 대체 응답으로 핵심 기능을 유지하고, 호출 대상별로 연결 풀을 나누는 벌크헤드로 한 의존성의 문제가 다른 기능의 자원까지 잡아먹지 않게 합니다.`,
      keywords: [
        '스레드·연결이 대기로 묶임',
        '자원 고갈 → 연쇄 장애',
        '느린 것이 죽은 것보다 위험',
        '타임아웃 명시',
        '제한된 재시도·서킷 브레이커',
        '대체 응답·벌크헤드',
      ],
      followUps: ['safe-retry', 'circuit-breaker'],
      sources: [AWS_RETRY, MS_BULKHEAD],
    },
    {
      id: 'safe-retry',
      level: 'practical',
      frequent: true,
      question: '재시도를 구현할 때 주의할 점은?',
      answer: `먼저 재시도할 오류를 구분합니다. 시간 초과, 연결 실패, 503처럼 일시적인 오류만 재시도하고, 400이나 401처럼 다시 해도 결과가 같은 오류는 재시도하지 않습니다. 또 결제처럼 중복되면 안 되는 요청은 멱등성 키 같은 장치가 있을 때만 재시도합니다.

재시도 간격은 지수 백오프로 점점 늘리고 무작위 지터를 더해, 많은 클라이언트가 같은 순간에 다시 몰려 회복 중인 서비스를 다시 쓰러뜨리지 않게 합니다. 최대 횟수와 전체 마감 시간을 정하고, 여러 계층이 각자 재시도하면 요청이 곱으로 늘어나므로 한 계층에서만 재시도하거나 재시도 예산으로 전체 재시도 비율을 제한합니다.`,
      keywords: [
        '일시적 오류만',
        '4xx는 재시도 안 함',
        '멱등한 요청만',
        '지수 백오프 + 지터',
        '최대 횟수·마감 시간',
        '계층별 재시도 곱 증가 → 한 곳에서',
      ],
      sources: [AWS_RETRY],
    },
    {
      id: 'circuit-breaker',
      level: 'practical',
      frequent: true,
      question: '서킷 브레이커 패턴을 설명해 주세요.',
      answer: `서킷 브레이커는 계속 실패하는 의존 서비스에 대한 호출을 일정 시간 차단해, 실패할 것이 뻔한 호출에 자원을 쓰지 않고 상대 서비스에도 회복할 시간을 주는 패턴입니다.

닫힘 상태에서는 호출을 정상적으로 보내며 실패율이나 느린 호출 비율을 셉니다. 기준을 넘으면 열림 상태가 되어 호출하지 않고 즉시 실패나 대체 응답을 돌려줍니다. 정해진 시간이 지나면 반열림 상태가 되어 일부 호출만 시험으로 보내고, 성공하면 닫힘으로 돌아가고 실패하면 다시 열림이 됩니다. 이렇게 하면 장애 시 타임아웃까지 기다리지 않고 빠르게 실패해 연쇄 장애를 막을 수 있으며, Resilience4j 같은 라이브러리나 서비스 메시로 구현합니다.`,
      keywords: [
        '계속 실패하는 호출 차단',
        '닫힘 = 정상·실패율 측정',
        '열림 = 즉시 실패·대체 응답',
        '반열림 = 시험 호출',
        '빠른 실패로 연쇄 장애 방지',
        'Resilience4j·서비스 메시',
      ],
      sources: [FOWLER_CB, MS_CB],
    },
    {
      id: 'rate-limiting',
      level: 'practical',
      question: '처리율 제한(rate limiting)은 어떻게 구현하나요?',
      answer: `사용자, IP, API 키 같은 기준별로 정해진 시간 동안의 요청 수를 세고, 한도를 넘으면 429 Too Many Requests와 Retry-After 헤더를 돌려줍니다. 알고리즘으로는 일정 시간 창마다 카운터를 초기화하는 고정 창, 최근 일정 시간 동안의 요청을 세는 슬라이딩 창, 일정 속도로 토큰이 채워지고 요청마다 토큰을 쓰는 토큰 버킷 등이 있습니다. 고정 창은 단순하지만 창 경계에 요청이 몰리면 순간적으로 한도의 두 배까지 허용될 수 있고, 토큰 버킷은 잠깐의 몰림은 허용하면서 평균 속도를 제한합니다.

서버가 여러 대면 카운터를 Redis 같은 공용 저장소에 두고 INCR과 만료 같은 원자적 연산으로 처리합니다. 보통 API 게이트웨이나 리버스 프록시에서 먼저 제한하고, 로그인이나 인증 코드 발송처럼 남용 위험이 큰 곳은 애플리케이션에서 계정과 IP 기준으로 더 엄격하게 제한합니다.`,
      keywords: [
        '기준별 요청 수 제한',
        '429 + Retry-After',
        '고정 창·슬라이딩 창·토큰 버킷',
        '경계 몰림 문제',
        'Redis 원자 연산',
        '게이트웨이 + 민감 기능은 앱에서',
      ],
      sources: [MS_RATE, RFC6585],
    },
    {
      id: 'load-shedding',
      level: 'advanced',
      question: '과부하 상황에서 모든 요청을 받는 것보다 일부를 거절하는 것이 나은 이유는?',
      answer: `서버가 감당할 수 있는 양보다 많은 요청을 모두 받으면, 대기열이 길어지고 모든 요청의 응답 시간이 늘어나 결국 대부분이 클라이언트 타임아웃을 넘깁니다. 이미 포기된 요청까지 처리하느라 자원을 쓰면 실제로 성공하는 요청은 거의 없게 되고, 클라이언트 재시도까지 겹쳐 상황이 더 나빠집니다.

부하 차단은 처리 능력을 넘는 요청을 일찍 503 등으로 거절해, 받은 요청은 정상 속도로 끝내 전체 성공 처리량을 유지하는 방법입니다. 이때 통계 수집이나 미리 불러오기처럼 중요도가 낮은 요청부터 버리고, 이미 마감 시간이 지난 요청은 처리하지 않으며, 자원을 기능별로 나누는 벌크헤드와 함께 써서 핵심 기능을 지킵니다.`,
      keywords: [
        '모두 받으면 모두 느려짐',
        '타임아웃된 요청 처리 낭비',
        '재시도로 악화',
        '일찍 거절해 처리량 유지',
        '중요도 낮은 요청부터',
        '마감 지난 요청 버림·벌크헤드',
      ],
      sources: [SRE_OVERLOAD, MS_BULKHEAD],
    },
  ],
};
