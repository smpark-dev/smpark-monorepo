import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const FOWLER_MS = {
  title: 'Martin Fowler — Microservices',
  url: 'https://martinfowler.com/articles/microservices.html',
};
const MONOLITH_FIRST = {
  title: 'Martin Fowler — MonolithFirst',
  url: 'https://martinfowler.com/bliki/MonolithFirst.html',
};
const MS_IO = {
  title: 'microservices.io — Microservice Architecture',
  url: 'https://microservices.io/patterns/microservices.html',
};
const DB_PER_SERVICE = {
  title: 'microservices.io — Database per service',
  url: 'https://microservices.io/patterns/data/database-per-service.html',
};
const SAGA = {
  title: 'microservices.io — Saga',
  url: 'https://microservices.io/patterns/data/saga.html',
};
const GATEWAY = {
  title: 'microservices.io — API Gateway',
  url: 'https://microservices.io/patterns/apigateway.html',
};
const STRANGLER = {
  title: 'Martin Fowler — Strangler Fig Application',
  url: 'https://martinfowler.com/bliki/StranglerFigApplication.html',
};
const SHOPIFY = {
  title: 'Shopify Engineering — Deconstructing the Monolith(모듈러 모놀리스)',
  url: 'https://shopify.engineering/deconstructing-monolith-designing-software-maximizes-developer-productivity',
};

export const monolithMsa: Chapter = {
  slug: 'monolith-msa',
  order: 6,
  title: '모놀리식과 MSA — 백화점과 골목 상권',
  summary:
    '모놀리식과 마이크로서비스의 장단점, 나누면 함께 필요한 것(게이트웨이, 서비스별 DB, 사가), 언제 어떻게 나눌지',
  importance: 'frequent',
  goals: [
    '모놀리식과 MSA의 장단점을 "실제로 달라지는 것"으로 비교할 수 있습니다.',
    '서비스 간 데이터 일관성을 사가로 맞추는 방법을 설명할 수 있습니다.',
    'MSA를 도입할 시점과 점진적으로 나누는 방법을 말할 수 있습니다.',
  ],
  minutes: 14,
  prerequisites: '1장(계층형 구조), 5장(메시지 큐)',
  Note,
  deep: {
    summary:
      '함수 호출이 길을 건너면 얼마나 느려지고, 거치는 곳이 늘면 얼마나 자주 멈추는지 계산하고 쟀습니다.',
    minutes: 6,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'monolith-vs-msa',
      level: 'basic',
      frequent: true,
      must: true,
      question: '모놀리식 아키텍처와 마이크로서비스 아키텍처의 차이와 장단점은?',
      answer: `모놀리식은 서비스의 모든 기능을 하나의 애플리케이션으로 만들어 함께 배포하는 구조입니다. 개발, 테스트, 디버깅, 배포가 단순하고 하나의 데이터베이스 트랜잭션으로 일관성을 지키기 쉬우며 초기 개발 속도가 빠릅니다. 하지만 규모가 커지면 작은 변경에도 전체를 배포해야 하고, 한 기능의 장애가 전체로 번지며, 일부 기능만 따로 확장할 수 없고, 모듈 경계가 무너지기 쉽습니다.

마이크로서비스는 업무 단위로 나눈 작은 서비스들이 각자 코드와 데이터베이스를 갖고 독립적으로 배포·확장되며 네트워크로 통신하는 구조입니다. 팀별 독립 배포, 필요한 서비스만 확장, 장애 격리, 서비스별 기술 선택이 가능합니다. 대신 서비스 간 호출이 네트워크를 거쳐 지연과 실패가 생기고, 데이터가 나뉘어 분산 트랜잭션 문제가 생기며, 배포·모니터링·추적 같은 운영 복잡도가 크게 늘어납니다.`,
      keywords: [
        '모놀리식 = 하나의 앱·배포',
        '단순함·트랜잭션 일관성',
        '커지면 배포·장애·확장이 전체 단위',
        'MSA = 독립 배포·확장·장애 격리',
        '네트워크 실패·분산 트랜잭션',
        '운영 복잡도',
      ],
      followUps: ['when-msa', 'distributed-tx'],
      sources: [FOWLER_MS, MS_IO],
    },
    {
      id: 'when-msa',
      level: 'practical',
      frequent: true,
      question: 'MSA는 언제 도입하는 것이 좋나요?',
      answer: `MSA의 장점은 여러 팀이 서로의 배포에 막히지 않고 일하거나, 특정 기능만 부하가 커서 따로 확장해야 하거나, 특정 기능의 장애가 전체를 자주 멈출 때처럼 조직과 시스템이 일정 규모 이상일 때 커집니다. 팀이 작고 업무 경계가 아직 분명하지 않은 초기에는 운영 부담이 장점보다 크고, 잘못 나눈 경계를 고치는 비용도 큽니다.

그래서 보통 모놀리식으로 시작하되 업무 단위로 모듈 경계를 엄격히 나눈 모듈러 모놀리스를 만들고, 배포 충돌이나 부하 차이 같은 실제 문제가 확인된 부분부터 서비스로 분리합니다. 분리할 때는 기존 시스템 앞에 라우팅 계층을 두고 기능을 하나씩 옮기는 교살자 무화과 패턴처럼 점진적으로 이전하며, 컨테이너 배포, 모니터링, 분산 추적 같은 운영 기반을 먼저 갖춥니다.`,
      keywords: [
        '조직·시스템 규모가 클 때 이점',
        '초기엔 운영 부담이 큼',
        '잘못된 경계의 비용',
        '모듈러 모놀리스로 시작',
        '실제 문제가 생긴 곳부터 분리',
        '교살자 무화과·운영 기반 먼저',
      ],
      sources: [MONOLITH_FIRST, STRANGLER, SHOPIFY],
    },
    {
      id: 'distributed-tx',
      level: 'practical',
      frequent: true,
      question: 'MSA에서 여러 서비스에 걸친 트랜잭션은 어떻게 처리하나요?',
      answer: `MSA에서는 서비스마다 데이터베이스를 따로 가지므로, 주문 생성과 결제처럼 여러 서비스에 걸친 작업을 하나의 데이터베이스 트랜잭션으로 묶을 수 없습니다. 2단계 커밋 같은 분산 트랜잭션은 참여 서비스를 잠그고 가용성을 떨어뜨려 잘 쓰지 않습니다.

대신 사가 패턴을 씁니다. 전체 작업을 서비스별 로컬 트랜잭션 단계로 나누고, 각 단계가 끝나면 이벤트나 명령으로 다음 단계를 진행하며, 중간에 실패하면 이미 완료된 단계를 되돌리는 보상 트랜잭션을 실행합니다. 예를 들어 결제가 실패하면 주문을 취소 상태로 바꿉니다. 각 서비스가 이벤트에 반응하는 코레오그래피 방식과, 중앙 조정자가 순서를 지시하는 오케스트레이션 방식이 있습니다. 결과적으로 즉시 일관성 대신 최종 일관성을 받아들이고, 이벤트 발행은 아웃박스 패턴으로, 중복 처리는 멱등성으로 보완합니다.`,
      keywords: [
        '서비스별 DB → 단일 트랜잭션 불가',
        '2PC는 가용성 저하',
        '사가 = 로컬 트랜잭션 단계',
        '보상 트랜잭션',
        '코레오그래피 vs 오케스트레이션',
        '최종 일관성·아웃박스·멱등성',
      ],
      sources: [SAGA, DB_PER_SERVICE],
    },
    {
      id: 'api-gateway',
      level: 'practical',
      question: 'API 게이트웨이는 무엇이고 왜 필요한가요?',
      answer: `API 게이트웨이는 여러 백엔드 서비스 앞에 놓인 단일 진입점입니다. 클라이언트는 각 서비스의 주소를 알 필요 없이 게이트웨이로 요청하고, 게이트웨이가 경로에 따라 알맞은 서비스로 전달합니다.

또 인증 토큰 검증, 처리율 제한, TLS 종료, 요청·응답 로깅, CORS 같은 모든 서비스에 공통인 일을 한곳에서 처리해 각 서비스의 중복을 줄이고, 여러 서비스의 응답을 모아 하나로 돌려주거나 클라이언트 종류별로 다른 API를 제공할 수도 있습니다. 대신 게이트웨이가 단일 장애 지점과 병목이 될 수 있으므로 여러 대로 운영하고, 업무 로직을 넣지 않아 비대해지지 않게 합니다.`,
      keywords: [
        '단일 진입점·라우팅',
        '인증·처리율 제한·TLS 종료 공통 처리',
        '응답 조합·클라이언트별 API',
        '단일 장애 지점 주의',
        '업무 로직 금지',
      ],
      sources: [GATEWAY],
    },
    {
      id: 'service-boundary',
      level: 'advanced',
      question: '서비스를 나누는 기준은 무엇인가요? 잘못 나누면 어떻게 되나요?',
      answer: `서비스는 기술 계층이나 테이블 단위가 아니라 함께 바뀌는 업무 단위로 나눠야 합니다. 도메인 주도 설계의 바운디드 컨텍스트가 대표적인 기준으로, 같은 용어라도 맥락마다 다른 모델과 규칙을 가지는 경계를 찾아 그 안을 하나의 서비스로 둡니다. 또 한 서비스를 한 팀이 온전히 책임질 수 있는 크기로 맞추는 것이 운영에 중요합니다.

잘못 나누면 하나의 기능을 처리하려고 서비스들이 서로를 연쇄적으로 호출하고, 기능 하나를 바꿀 때 여러 서비스를 함께 배포해야 하며, 다른 서비스의 데이터베이스를 직접 읽는 일이 생깁니다. 이렇게 되면 MSA의 운영 비용은 다 치르면서 모놀리식처럼 강하게 묶인 분산 모놀리스가 되어 오히려 나빠집니다.`,
      keywords: [
        '함께 바뀌는 업무 단위',
        '바운디드 컨텍스트',
        '한 팀이 책임질 크기(콘웨이 법칙)',
        '연쇄 호출·동시 배포·DB 공유',
        '분산 모놀리스',
      ],
      sources: [FOWLER_MS],
    },
  ],
};
