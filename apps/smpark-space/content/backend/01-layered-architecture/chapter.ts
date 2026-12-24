import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const FOWLER_LAYER = {
  title: 'Martin Fowler — Presentation Domain Data Layering',
  url: 'https://martinfowler.com/bliki/PresentationDomainDataLayering.html',
};
const FOWLER_DI = {
  title: 'Martin Fowler — Inversion of Control Containers and the Dependency Injection pattern',
  url: 'https://martinfowler.com/articles/injection.html',
};
const SPRING_DI = {
  title: 'Spring 문서 — Dependency Injection',
  url: 'https://docs.spring.io/spring-framework/reference/core/beans/dependencies/factory-collaborators.html',
};
const NEST_PROVIDERS = {
  title: 'NestJS 문서 — Providers',
  url: 'https://docs.nestjs.com/providers',
};
const CLEAN = {
  title: 'Robert C. Martin — The Clean Architecture',
  url: 'https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html',
};

export const layeredArchitecture: Chapter = {
  slug: 'layered-architecture',
  order: 1,
  title: '계층형 구조와 의존성 주입 — 식당의 홀, 주방, 창고',
  summary:
    '컨트롤러·서비스·리포지토리로 책임을 나누는 이유, 의존성 주입과 IoC, DTO, 클린·헥사고날 아키텍처',
  importance: 'core',
  goals: [
    '컨트롤러, 서비스, 리포지토리의 역할을 구분해 말할 수 있습니다.',
    '계층을 나누면 얻는 것과 잃는 것을 설명할 수 있습니다.',
    '의존성 주입이 무엇이고 테스트에 왜 도움이 되는지 말할 수 있습니다.',
  ],
  minutes: 17,
  prerequisites: '네트워크 3장(HTTP)',
  Note,
  deep: {
    summary:
      '창고를 가짜와 진짜로 바꿔 끼우며 잰 테스트 시간, 부품을 조립하는 한 군데, 골라 담지 않은 응답에서 새는 것.',
    minutes: 11,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'why-layers',
      level: 'basic',
      frequent: true,
      question: '컨트롤러, 서비스, 리포지토리로 계층을 나누는 이유는?',
      answer: `각 계층이 바뀌는 이유가 다르기 때문입니다. 컨트롤러는 HTTP 요청과 응답 형식, 서비스는 업무 규칙, 리포지토리는 데이터 저장 방식에 따라 바뀝니다. 이를 분리하면 응답 형식을 바꿔도 업무 규칙은 그대로이고, 데이터베이스를 바꿔도 서비스는 그대로 둘 수 있어 변경의 영향 범위가 줄어듭니다.

또 서비스는 HTTP와 SQL을 모르므로 API, 배치 작업, 메시지 소비자 등 여러 입구에서 재사용할 수 있고, 리포지토리만 가짜로 바꿔 데이터베이스 없이 업무 규칙을 단위 테스트할 수 있습니다. 대신 파일과 코드가 늘어나고 단순한 기능에도 여러 층을 거치는 비용이 있어, 프로젝트 규모에 맞게 적용합니다.`,
      keywords: [
        '바뀌는 이유가 다름',
        '변경 영향 범위 축소',
        '서비스 재사용',
        '리포지토리 가짜로 테스트',
        '코드량 증가 비용',
      ],
      followUps: ['what-di', 'service-role'],
      sources: [FOWLER_LAYER],
    },
    {
      id: 'service-role',
      level: 'basic',
      question: '서비스 계층과 리포지토리 계층에는 각각 어떤 코드가 들어가야 하나요?',
      answer: `서비스 계층에는 업무 규칙이 들어갑니다. 재고가 충분한지 확인하고, 금액을 계산하고, 주문과 결제와 재고 차감을 하나의 흐름으로 묶는 것처럼 여러 리포지토리를 조합하고 트랜잭션 범위를 정하는 일을 합니다. HTTP 요청 객체나 상태 코드, SQL은 알지 않아야 합니다.

리포지토리 계층에는 데이터를 저장하고 조회하는 코드만 들어갑니다. 쿼리나 ORM 호출로 엔티티를 읽고 쓰며, "주문 금액이 10만 원 이상이면 할인" 같은 업무 판단은 하지 않습니다. 업무 규칙이 컨트롤러나 리포지토리, 쿼리 안에 흩어지면 같은 규칙이 여러 곳에 중복되고 테스트하기 어려워집니다.`,
      keywords: [
        '서비스 = 업무 규칙·조합·트랜잭션',
        'HTTP·SQL 모름',
        '리포지토리 = 저장·조회만',
        '업무 판단 금지',
        '규칙 분산 시 중복·테스트 어려움',
      ],
      sources: [FOWLER_LAYER],
    },
    {
      id: 'what-di',
      level: 'basic',
      frequent: true,
      question: '의존성 주입(DI)과 제어의 역전(IoC)이란 무엇인가요?',
      answer: `의존성 주입은 객체가 필요로 하는 다른 객체를 스스로 new로 생성하지 않고, 생성자나 세터를 통해 외부에서 전달받는 방식입니다. 그러면 객체는 구체적인 구현이 아니라 인터페이스에만 의존하게 되어, 운영에서는 실제 데이터베이스 리포지토리를, 테스트에서는 가짜 리포지토리를 넣는 식으로 쉽게 교체할 수 있습니다.

제어의 역전은 객체의 생성과 연결, 생명주기 관리 같은 제어권이 개발자 코드에서 프레임워크로 넘어가는 것을 말합니다. Spring이나 NestJS의 DI 컨테이너가 필요한 객체를 만들어 의존 관계에 맞게 주입해 주는 것이 대표적이며, 의존성 주입은 제어의 역전을 구현하는 대표적인 방법입니다.`,
      keywords: [
        '외부에서 의존 객체 전달',
        '생성자 주입',
        '인터페이스에 의존',
        '구현 교체·테스트 용이',
        'IoC = 제어권이 프레임워크로',
        'DI 컨테이너',
      ],
      followUps: ['constructor-injection'],
      sources: [FOWLER_DI, SPRING_DI, NEST_PROVIDERS],
    },
    {
      id: 'constructor-injection',
      level: 'practical',
      question: '필드 주입보다 생성자 주입을 권장하는 이유는?',
      answer: `생성자 주입은 객체가 만들어질 때 필요한 의존성을 모두 받아야 하므로, 의존성이 빠진 불완전한 객체가 생기지 않고 필드를 final이나 readonly로 둬 이후에 바뀌지 않게 할 수 있습니다.

또 프레임워크 없이도 new로 가짜 객체를 넣어 바로 테스트할 수 있고, 생성자 인자가 많아지면 그 클래스가 너무 많은 책임을 가진다는 신호를 쉽게 알아챌 수 있습니다. 필드 주입은 코드가 짧지만 의존성이 숨겨지고, 리플렉션 같은 프레임워크 기능 없이는 주입할 수 없어 테스트가 번거로우며, 순환 의존도 늦게 발견됩니다.`,
      keywords: [
        '필수 의존성 보장',
        '불변(final·readonly)',
        '프레임워크 없이 테스트',
        '책임 과다 신호',
        '필드 주입 = 숨은 의존성',
      ],
      sources: [SPRING_DI],
    },
    {
      id: 'entity-vs-dto',
      level: 'practical',
      question: '엔티티를 그대로 API 응답으로 반환하면 어떤 문제가 있나요?',
      answer: `엔티티는 데이터베이스 구조를 그대로 반영하므로, 그대로 반환하면 비밀번호 해시나 내부 관리용 필드 같은 민감한 정보가 노출될 수 있습니다. 또 컬럼 이름이나 테이블 구조를 바꾸면 API 응답이 함께 바뀌어 클라이언트가 깨지고, 지연 로딩되는 연관 관계가 직렬화되며 불필요한 쿼리나 순환 참조 오류가 생기기도 합니다.

그래서 요청과 응답에는 필요한 값만 담은 DTO를 따로 두고 엔티티와 변환합니다. 요청 DTO에는 필수 여부, 길이, 형식 같은 검증 규칙을 붙여 컨트롤러 입구에서 검사하고, 응답 DTO로 API 계약을 데이터베이스 구조와 분리합니다.`,
      keywords: [
        '민감 정보 노출',
        'DB 변경이 API를 깨뜨림',
        '지연 로딩·순환 참조',
        '요청·응답 DTO 분리',
        '입구에서 검증',
        'API 계약 분리',
      ],
      sources: [FOWLER_LAYER],
    },
    {
      id: 'clean-hexagonal',
      level: 'advanced',
      question: '클린 아키텍처나 헥사고날 아키텍처는 계층형 구조와 무엇이 다른가요?',
      answer: `일반적인 계층형 구조는 서비스가 리포지토리와 데이터 접근 기술에 의존하는 방향이라, 업무 규칙이 결국 데이터베이스나 프레임워크에 기대게 됩니다.

클린 아키텍처와 헥사고날 아키텍처는 업무 규칙을 담은 도메인을 가장 안쪽에 두고, 도메인이 필요로 하는 저장소나 외부 연동을 인터페이스(포트)로만 정의합니다. 데이터베이스, HTTP, 메시지 브로커 같은 기술은 바깥의 어댑터가 그 인터페이스를 구현하므로, 의존 방향이 항상 안쪽을 향합니다. 그래서 기술을 바꿔도 도메인 코드는 바뀌지 않고, 도메인을 기술 없이 테스트할 수 있습니다. 대신 인터페이스와 변환 코드가 늘어나므로, 업무 규칙이 복잡하고 오래 유지될 시스템에서 효과가 큽니다.`,
      keywords: [
        '계층형 = 서비스가 데이터 기술에 의존',
        '도메인이 가장 안쪽',
        '포트(인터페이스)·어댑터(구현)',
        '의존 방향은 안쪽으로',
        '기술 교체에도 도메인 불변',
        '복잡한 도메인에 적합',
      ],
      sources: [CLEAN],
    },
  ],
};
