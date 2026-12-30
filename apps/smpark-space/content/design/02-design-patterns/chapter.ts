import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const RG_PATTERNS = {
  title: 'Refactoring.Guru — Design Patterns',
  url: 'https://refactoring.guru/design-patterns',
};
const RG_STRATEGY = {
  title: 'Refactoring.Guru — Strategy',
  url: 'https://refactoring.guru/design-patterns/strategy',
};
const RG_SINGLETON = {
  title: 'Refactoring.Guru — Singleton',
  url: 'https://refactoring.guru/design-patterns/singleton',
};
const RG_FACTORY = {
  title: 'Refactoring.Guru — Factory Method',
  url: 'https://refactoring.guru/design-patterns/factory-method',
};
const RG_OBSERVER = {
  title: 'Refactoring.Guru — Observer',
  url: 'https://refactoring.guru/design-patterns/observer',
};
const RG_ADAPTER = {
  title: 'Refactoring.Guru — Adapter',
  url: 'https://refactoring.guru/design-patterns/adapter',
};
const RG_DECORATOR = {
  title: 'Refactoring.Guru — Decorator',
  url: 'https://refactoring.guru/design-patterns/decorator',
};

const RG_FACADE = {
  title: 'Refactoring.Guru — Facade',
  url: 'https://refactoring.guru/design-patterns/facade',
};
const RG_TEMPLATE = {
  title: 'Refactoring.Guru — Template Method',
  url: 'https://refactoring.guru/design-patterns/template-method',
};

export const designPatterns: Chapter = {
  slug: 'design-patterns',
  order: 2,
  title: '디자인 패턴 — 카페를 운영하며 만나는 고민들',
  summary:
    '생성·구조·행동 패턴, 전략, 싱글톤과 그 문제, 팩토리·빌더, 옵저버·어댑터·데코레이터·프록시·퍼사드, 패턴 남용 피하기',
  importance: 'core',
  goals: [
    '디자인 패턴의 세 분류와 대표 패턴을 말할 수 있습니다.',
    '전략 패턴과 싱글톤을 쓰는 이유와 문제점을 설명할 수 있습니다.',
    '데코레이터·프록시·어댑터의 차이를 실제 예로 말할 수 있습니다.',
  ],
  minutes: 22,
  prerequisites: '1장(객체지향과 SOLID)',
  Note,
  deep: {
    summary: '듣는 사람 하나가 넘어지면 생기는 일과, 감싸는 순서가 뜻을 바꾸는 모습을 돌려 봅니다.',
    minutes: 12,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'what-patterns',
      level: 'basic',
      frequent: true,
      question: '디자인 패턴이란 무엇이고, 어떤 종류가 있나요?',
      answer: `디자인 패턴은 소프트웨어 설계에서 반복해서 나타나는 문제와 그 해결 방식을 이름 붙여 정리한 것으로, 그대로 복사하는 코드가 아니라 상황에 맞게 적용하는 설계의 틀입니다. 패턴 이름만으로 팀이 같은 구조를 떠올릴 수 있어 소통이 쉬워집니다.

GoF의 분류로는 객체를 만드는 방법을 다루는 생성 패턴(싱글톤, 팩토리 메서드, 빌더 등), 클래스와 객체를 엮어 더 큰 구조를 만드는 구조 패턴(어댑터, 데코레이터, 프록시, 퍼사드 등), 객체 사이의 책임 분배와 상호작용을 다루는 행동 패턴(전략, 옵저버, 템플릿 메서드, 상태, 커맨드 등)이 있습니다.`,
      keywords: [
        '반복되는 설계 문제의 이름 붙은 해법',
        '복사가 아닌 틀',
        '공통 언어',
        '생성·구조·행동',
        '대표 패턴 예',
      ],
      followUps: ['strategy', 'singleton-problem'],
      sources: [RG_PATTERNS],
    },
    {
      id: 'tell-known-patterns',
      level: 'basic',
      frequent: true,
      must: true,
      question: '알고 있는 디자인 패턴을 아는 대로 말해 보세요.',
      answer: `저는 어떤 고민을 푸는지로 묶어서 기억합니다. 객체를 만드는 고민에는 만드는 일을 한곳에 모으는 팩토리, 하나만 만들어 공유하는 싱글톤, 고를 것이 많은 객체를 한 칸씩 채우는 빌더가 있습니다. 객체를 엮는 고민에는 맞지 않는 인터페이스를 맞추는 어댑터, 기능을 덧붙이는 데코레이터, 접근을 조절하는 프록시, 복잡한 것 앞에 쉬운 창구를 두는 퍼사드가 있습니다. 객체들이 움직이는 고민에는 방법을 갈아 끼우는 전략, 변화를 구독자에게 알리는 옵저버, 순서는 부모가 정하고 일부만 자식이 채우는 템플릿 메서드가 있습니다.

이 가운데 전략 패턴을 예로 들면, 결제 수단이 늘 때마다 조건문을 고치는 문제를 결제 방법을 같은 인터페이스의 객체로 나누어 풉니다. 새 수단은 기존 코드를 고치지 않고 더할 수 있고, 하나씩 따로 테스트할 수 있습니다. 대신 파일이 늘어나 한눈에 보기 어려워지므로, 종류가 둘뿐이고 늘 일이 없으면 조건문을 그대로 둡니다.`,
      keywords: [
        '생성·구조·행동으로 묶어 말하기',
        '이름마다 푸는 고민 한마디',
        '하나를 골라 깊게',
        '얻는 것과 잃는 것',
        '쓰지 않을 때',
      ],
      followUps: ['strategy', 'decorator-proxy-adapter', 'template-vs-strategy'],
      sources: [RG_PATTERNS],
    },
    {
      id: 'strategy',
      level: 'basic',
      frequent: true,
      question: '전략 패턴을 설명하고, 언제 쓰는지 예를 들어 주세요.',
      answer: `전략 패턴은 같은 목적의 여러 알고리즘을 공통 인터페이스를 가진 별도 객체로 분리하고, 사용하는 쪽은 인터페이스에만 의존한 채 실행 중에 원하는 전략을 주입받아 쓰는 패턴입니다.

할인 정책, 결제 수단, 정렬 방식, 인증 방식처럼 종류별로 if-else나 switch가 계속 늘어나는 곳에 쓰면, 새 종류를 추가할 때 기존 코드를 고치지 않고 새 전략 클래스만 추가하면 되어 개방-폐쇄 원칙을 지킬 수 있고, 각 전략을 따로 테스트할 수 있습니다. 자바스크립트처럼 함수가 값인 언어에서는 함수를 인자로 넘기는 것만으로도 같은 효과를 냅니다. 종류가 적고 늘어날 계획이 없으면 단순한 조건문이 더 읽기 쉽습니다.`,
      keywords: [
        '알고리즘을 같은 인터페이스 객체로 분리',
        '실행 중 주입·교체',
        '늘어나는 if-else 대체',
        '개방-폐쇄 원칙',
        '전략별 테스트',
        '함수 전달로 대체 가능',
      ],
      sources: [RG_STRATEGY],
    },
    {
      id: 'singleton-problem',
      level: 'practical',
      frequent: true,
      must: true,
      question: '싱글톤 패턴의 장점과 문제점은?',
      answer: `싱글톤은 클래스의 인스턴스를 하나만 만들고 어디서나 같은 인스턴스에 접근하게 하는 패턴으로, 데이터베이스 연결 풀이나 설정, 로거처럼 하나만 있어야 하거나 생성 비용이 큰 객체를 공유할 때 씁니다.

하지만 전역 접근 메서드로 어디서나 부르면 클래스가 무엇에 의존하는지 드러나지 않는 숨은 의존이 생기고, 테스트에서 가짜 객체로 바꾸기 어려우며 테스트끼리 상태를 공유해 서로 영향을 줍니다. 또 여러 스레드가 동시에 생성하거나 상태를 바꾸면 동시성 문제가 생길 수 있습니다. 그래서 요즘은 Spring이나 NestJS처럼 DI 컨테이너가 인스턴스를 하나만 만들어 생성자로 주입해 주는 방식을 써서, 하나만 쓰는 이점은 살리고 의존을 드러내며 테스트에서 교체할 수 있게 합니다.`,
      keywords: [
        '인스턴스 하나·전역 접근',
        '연결 풀·설정·로거',
        '숨은 의존',
        '테스트 교체 어려움·상태 공유',
        '동시성 문제',
        'DI 컨테이너의 단일 인스턴스 주입',
      ],
      followUps: ['tell-known-patterns'],
      sources: [RG_SINGLETON],
    },
    {
      id: 'decorator-proxy-adapter',
      level: 'practical',
      question: '데코레이터, 프록시, 어댑터 패턴은 어떻게 다른가요?',
      answer: `세 패턴 모두 다른 객체를 감싸는 모양이지만 목적이 다릅니다. 데코레이터는 원래 객체와 같은 인터페이스로 감싸 로깅, 캐시, 재시도 같은 기능을 덧붙이는 것이 목적이며, 여러 겹으로 조합할 수 있습니다. 프록시도 같은 인터페이스로 감싸지만 목적은 접근 제어로, 실제 객체를 필요할 때 만드는 지연 로딩, 권한 확인, 원격 호출 대리 등에 씁니다.

어댑터는 서로 맞지 않는 인터페이스를 연결하는 것이 목적이라, 감싼 객체와 다른 인터페이스를 바깥에 제공합니다. 외부 결제 SDK를 우리 서비스의 결제 인터페이스에 맞추는 래퍼가 대표적인 예입니다.`,
      keywords: [
        '모두 감싸는 구조',
        '데코레이터 = 같은 인터페이스·기능 추가·여러 겹',
        '프록시 = 같은 인터페이스·접근 제어·지연 로딩',
        '어댑터 = 다른 인터페이스로 변환',
        '외부 SDK 래퍼',
      ],
      sources: [RG_DECORATOR, RG_ADAPTER],
    },
    {
      id: 'observer-factory',
      level: 'practical',
      question: '옵저버 패턴과 팩토리 패턴은 각각 어떤 문제를 푸나요?',
      answer: `옵저버 패턴은 한 객체의 상태가 바뀌었을 때, 그 변화에 관심 있는 여러 객체가 미리 구독해 두었다가 알림을 받게 하는 패턴입니다. 알리는 쪽은 구독자가 누구인지 구체적으로 몰라도 되어 서로 느슨하게 연결되고, 구독자를 자유롭게 추가할 수 있습니다. DOM 이벤트 리스너, Node.js의 EventEmitter, 발행·구독 메시징이 같은 생각입니다. 구독 해제를 잊으면 메모리 누수가 생길 수 있습니다.

팩토리 패턴은 어떤 구체 클래스의 객체를 만들지 결정하는 책임을 별도 메서드나 객체로 분리해, 사용하는 쪽은 인터페이스만 알고 구체 클래스에 의존하지 않게 하는 패턴입니다. 환경이나 조건에 따라 다른 구현을 만들거나 생성 과정이 복잡할 때 생성 로직을 한곳에 모을 수 있습니다.`,
      keywords: [
        '옵저버 = 변화를 구독자에게 알림',
        '느슨한 연결·구독자 추가 자유',
        'EventEmitter·DOM 이벤트·발행구독',
        '구독 해제 누락 = 누수',
        '팩토리 = 생성 결정을 분리',
        '구체 클래스 의존 제거',
      ],
      sources: [RG_OBSERVER, RG_FACTORY],
    },
    {
      id: 'template-vs-strategy',
      level: 'practical',
      question: '템플릿 메서드 패턴과 전략 패턴은 어떻게 다른가요?',
      answer: `둘 다 전체 흐름은 그대로 두고 일부만 바꾸는 패턴인데, 바꾸는 방법이 다릅니다. 템플릿 메서드는 상속을 씁니다. 부모 클래스가 순서를 정해 두고 자식 클래스가 정해진 단계만 재정의합니다. 전략은 조합을 씁니다. 바뀌는 부분을 별도 객체나 함수로 떼어 밖에서 넣어 줍니다.

템플릿 메서드는 순서를 강제하기 쉽지만 부모와 자식이 강하게 묶이고, 실행 중에 바꿀 수 없습니다. 전략은 실행 중에 바꿀 수 있고 따로 테스트하기 쉬운 대신 객체가 늘어납니다. 그래서 순서를 꼭 지켜야 하는 뼈대에는 템플릿 메서드가, 방법을 골라 끼워야 하면 전략이 어울립니다. Spring의 JdbcTemplate처럼 뼈대는 고정하고 바뀌는 부분을 함수로 받는, 둘을 섞은 방식도 많이 씁니다.`,
      keywords: [
        '상속과 조합',
        '부모가 순서를 고정',
        '실행 중 교체 가능 여부',
        '결합도',
        '템플릿 콜백',
      ],
      sources: [RG_TEMPLATE, RG_STRATEGY],
    },
    {
      id: 'facade-vs-adapter',
      level: 'practical',
      question: '퍼사드 패턴은 무엇이고 어댑터와 어떻게 다른가요?',
      answer: `퍼사드는 여러 객체로 이루어진 복잡한 기능 앞에 간단한 창구 하나를 두는 패턴입니다. 예를 들어 주문을 넣을 때 재고 확인, 결제, 배송 요청을 각각 부르는 대신, 주문 창구의 메서드 하나를 부르면 안에서 차례로 처리합니다. 부르는 쪽은 안의 구성이 바뀌어도 영향을 덜 받습니다.

어댑터와는 목적이 다릅니다. 어댑터는 이미 정해진 인터페이스에 맞지 않는 것을 맞추려고 감싸고, 퍼사드는 쓰기 쉽게 하려고 새 인터페이스를 만듭니다. 퍼사드에 일이 계속 몰리면 모든 것을 아는 거대한 클래스가 될 수 있어, 창구 역할만 하도록 나누어 둡니다.`,
      keywords: [
        '복잡한 기능 앞의 간단한 창구',
        '내부 구성 변화로부터 보호',
        '어댑터 = 맞추기',
        '퍼사드 = 쉽게 하기',
        '거대한 클래스가 되지 않게',
      ],
      sources: [RG_FACADE, RG_ADAPTER],
    },
  ],
};
