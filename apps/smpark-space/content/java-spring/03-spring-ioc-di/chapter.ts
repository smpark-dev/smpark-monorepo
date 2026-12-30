import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const BEANS = {
  title: 'Spring — IoC 컨테이너와 빈 소개',
  url: 'https://docs.spring.io/spring-framework/reference/core/beans/introduction.html',
};
const DI = {
  title: 'Spring — Dependency Injection',
  url: 'https://docs.spring.io/spring-framework/reference/core/beans/dependencies/factory-collaborators.html',
};
const SCOPES = {
  title: 'Spring — Bean Scopes',
  url: 'https://docs.spring.io/spring-framework/reference/core/beans/factory-scopes.html',
};
const LIFECYCLE = {
  title: 'Spring — 빈의 생애 콜백',
  url: 'https://docs.spring.io/spring-framework/reference/core/beans/factory-nature.html',
};
const CONFIG = {
  title: 'Spring — @Configuration',
  url: 'https://docs.spring.io/spring-framework/reference/core/beans/java/configuration-annotation.html',
};
const AUTO = {
  title: 'Spring Boot — Auto-configuration',
  url: 'https://docs.spring.io/spring-boot/reference/using/auto-configuration.html',
};

export const springIocDi: Chapter = {
  slug: 'spring-ioc-di',
  order: 3,
  title: '스프링 IoC와 DI — 배우와 소품팀',
  summary:
    '직접 만들 때의 문제, 제어의 역전, 빈과 컨테이너, 생성자 주입, 싱글톤 빈의 함정, 빈의 생애',
  importance: 'core',
  goals: [
    'IoC와 DI를 구분해 설명할 수 있습니다.',
    '생성자 주입을 권하는 까닭을 네 가지로 말할 수 있습니다.',
    '싱글톤 빈의 필드에 요청 값을 두면 왜 위험한지 설명할 수 있습니다.',
  ],
  minutes: 18,
  prerequisites: '자바의 클래스와 인터페이스. 설계의 "객체지향과 SOLID" 장을 먼저 읽으면 쉽습니다.',
  Note,
  deep: {
    summary: '소품팀을 스무 줄로 만들어 보고, 빈의 순서와 싱글톤의 함정을 실제로 찍어 봅니다.',
    minutes: 12,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'ioc-vs-di',
      level: 'basic',
      frequent: true,
      must: true,
      question: 'IoC와 DI는 무엇이고 어떻게 다른가요?',
      answer: `IoC, 제어의 역전은 객체를 만들고 이어 주고 부르는 흐름을 내 코드가 아니라 프레임워크가 쥐는 원칙입니다. DI, 의존성 주입은 그 원칙을 이루는 방법으로, 객체가 필요한 것을 스스로 만들지 않고 생성자 등으로 밖에서 받습니다.

이렇게 하면 쓰는 쪽은 인터페이스만 알면 되어 구현을 바꿔도 고치지 않고, 테스트에서 가짜를 넣기 쉽습니다. DI 자체는 스프링 없이 생성자만으로도 할 수 있고, 스프링 컨테이너는 만들고 잇는 일을 대신해 줍니다.`,
      keywords: [
        '흐름을 프레임워크가 쥠',
        '밖에서 넣어 줌',
        'DI는 IoC의 방법',
        '구현 교체·테스트',
        '컨테이너',
      ],
      followUps: ['constructor-injection'],
      sources: [BEANS, DI],
    },
    {
      id: 'bean-registration',
      level: 'basic',
      question: '빈은 무엇이고, @Component와 @Bean은 어떻게 다른가요?',
      answer: `빈은 스프링 컨테이너가 만들고 이어 주고 정리하는 객체입니다. new로 직접 만든 객체는 빈이 아니라서 주입이나 @Transactional 같은 기능을 받지 못합니다.

@Component는 클래스에 붙여 스캔으로 찾게 하며 내가 쓴 클래스에 씁니다. @Service, @Repository, @Controller는 역할을 나타내는 @Component입니다. @Bean은 @Configuration 클래스의 메서드에 붙여 돌려준 객체를 등록하며, 고칠 수 없는 라이브러리의 클래스나 조건에 따라 다르게 만들어야 할 때 씁니다.`,
      keywords: [
        '컨테이너가 관리',
        '스캔 vs 메서드',
        '내 클래스 vs 남의 클래스',
        'new로 만들면 빈이 아님',
      ],
      sources: [BEANS, CONFIG, AUTO],
    },
    {
      id: 'constructor-injection',
      level: 'practical',
      frequent: true,
      must: true,
      question: '생성자 주입을 권하는 까닭은 무엇인가요?',
      answer: `필요한 것이 없으면 객체를 만들 수 없어 빠뜨린 것을 뜰 때 알 수 있습니다. 필드를 final로 두어 나중에 바뀌지 않습니다. 스프링 없이 new로 가짜를 넣어 빠르게 테스트할 수 있습니다. 필요한 것이 늘면 생성자가 길어져, 클래스가 너무 많은 일을 한다는 것이 드러납니다.

순환 참조도 뜰 때 드러납니다. 없어도 되는 의존은 세터 주입이나 ObjectProvider로 받습니다. 생성자가 하나면 @Autowired를 적지 않아도 됩니다.`,
      keywords: [
        '빠뜨리면 못 만듦',
        'final',
        '스프링 없이 테스트',
        '길어지면 신호',
        '순환 참조가 드러남',
      ],
      followUps: ['circular-dependency'],
      sources: [DI],
    },
    {
      id: 'singleton-bean-state',
      level: 'practical',
      frequent: true,
      must: true,
      question: '싱글톤 빈을 쓸 때 조심할 점은 무엇인가요?',
      answer: `빈은 기본으로 컨테이너에 하나만 있고 모든 요청의 스레드가 함께 씁니다. 그래서 요청마다 달라지는 값을 필드에 두면 다른 요청이 값을 덮어써, 남의 정보가 보이거나 남의 이름으로 저장될 수 있습니다. 혼자 테스트할 때는 드러나지 않습니다.

요청의 값은 매개변수나 지역 변수로 넘깁니다. 꼭 함께 써야 하는 값은 ConcurrentHashMap이나 AtomicLong처럼 동시에 써도 되는 것을 쓰고, 서버가 여러 대면 Redis 같은 바깥 저장소에 둡니다. 요청마다 하나씩 필요하면 request 스코프를 씁니다.`,
      keywords: [
        '하나를 모두가 공유',
        '필드에 요청 값 금지',
        '지역 변수·매개변수',
        '동시성 자료구조',
        'request 스코프',
      ],
      followUps: ['prototype-in-singleton'],
      sources: [SCOPES],
    },
    {
      id: 'prototype-in-singleton',
      level: 'advanced',
      question: '싱글톤 빈에 프로토타입 빈을 주입하면 어떻게 되나요?',
      answer: `주입은 싱글톤을 만들 때 한 번만 일어나므로, 그때 받은 프로토타입 하나를 계속 씁니다. 부를 때마다 새 객체가 생기지 않습니다.

매번 새로 필요하면 ObjectProvider를 주입받아 getObject를 부르거나, @Lookup 메서드를 쓰거나, 스코프 프록시를 씁니다. 상태가 단순하면 빈으로 만들지 않고 메서드 안에서 new로 만드는 편이 가장 쉽습니다. 프로토타입은 스프링이 정리 콜백을 불러 주지 않으므로, 자원을 쥔 객체라면 쓰는 쪽이 닫아야 합니다.`,
      keywords: ['주입은 한 번', 'ObjectProvider', '스코프 프록시', '그냥 new', '정리 콜백 없음'],
      sources: [SCOPES],
    },
    {
      id: 'circular-dependency',
      level: 'advanced',
      question: '순환 참조가 생기면 어떻게 되고, 어떻게 풀어야 하나요?',
      answer: `생성자 주입에서는 서로가 먼저 만들어지기를 기다려 뜰 때 실패합니다. 필드나 세터 주입은 다 만들어지지 않은 객체를 먼저 넘겨 돌아가기도 하지만, 스프링 부트는 2.6부터 기본으로 막습니다.

@Lazy나 허용 설정으로 넘길 수는 있어도 얽힌 책임은 그대로입니다. 두 클래스가 함께 쓰는 부분을 제3의 클래스로 빼거나, 한쪽이 이벤트를 내고 다른 쪽이 듣게 해 방향을 하나로 만듭니다. 두 클래스가 늘 함께 바뀐다면 원래 하나였던 것일 수도 있습니다.`,
      keywords: [
        '생성자 주입은 뜰 때 실패',
        '부트 2.6부터 금지',
        '제3의 클래스',
        '이벤트로 방향 바꾸기',
        '@Lazy는 미루기',
      ],
      sources: [DI, LIFECYCLE],
    },
    {
      id: 'spring-vs-boot',
      level: 'basic',
      frequent: true,
      must: true,
      question: '스프링과 스프링 부트의 차이는 무엇인가요?',
      answer: `스프링은 DI, AOP, MVC 같은 기능을 주는 프레임워크이고, 스프링 부트는 그 스프링을 설정 부담 없이 바로 쓰게 해 주는 도구입니다.

스타터가 서로 맞는 라이브러리 버전을 묶어 주고, 자동 설정이 클래스패스와 조건을 보고 필요한 빈을 등록합니다. 개발자가 같은 빈을 직접 만들면 자동 설정은 물러납니다.

톰캣이 jar 안에 들어 있어 java -jar로 바로 실행할 수 있고, 액추에이터로 상태와 지표를 볼 수 있습니다. @SpringBootApplication은 설정 클래스 표시, 자동 설정, 컴포넌트 스캔을 합친 것입니다.`,
      keywords: [
        '스프링 위의 도구',
        '스타터',
        '자동 설정',
        '내장 톰캣',
        '@SpringBootApplication = 셋',
      ],
      followUps: ['ioc-vs-di'],
      sources: [
        {
          title: 'Spring Boot — @SpringBootApplication',
          url: 'https://docs.spring.io/spring-boot/reference/using/using-the-springbootapplication-annotation.html',
        },
      ],
    },
  ],
};
