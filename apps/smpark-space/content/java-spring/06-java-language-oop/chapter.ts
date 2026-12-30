import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

export const javaLanguageOop: Chapter = {
  slug: 'java-language-oop',
  order: 6,
  title: '자바 문법과 객체지향 — 본사의 요리책과 지점',
  summary:
    '오버로딩과 오버라이딩, 추상 클래스와 인터페이스, 접근 제어자, static과 final, 리플렉션, 직렬화, sealed',
  importance: 'core',
  goals: [
    '오버로딩과 오버라이딩이 각각 언제 정해지는지 말할 수 있습니다.',
    '추상 클래스와 인터페이스를 언제 고르는지 말할 수 있습니다.',
    'static과 final, 접근 제어자의 뜻을 예로 설명할 수 있습니다.',
    '스프링이 애너테이션을 읽어 일하는 방법을 말할 수 있습니다.',
  ],
  minutes: 18,
  prerequisites: '없음. 자바 코드를 조금 읽을 수 있으면 됩니다',
  Note,
  deep: {
    summary: '바이트코드와 실제 실행 결과로 어느 메서드가 언제 정해지는지 봅니다.',
    minutes: 9,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'overloading-overriding',
      level: 'basic',
      frequent: true,
      must: true,
      question: '오버로딩과 오버라이딩의 차이는 무엇인가요?',
      answer: `오버로딩은 이름이 같고 매개변수의 타입이나 개수가 다른 메서드를 여러 개 두는 것입니다. 오버라이딩은 부모에게 물려받은 메서드를 자식이 같은 모양으로 다시 정의하는 것입니다.

가장 큰 차이는 정해지는 때입니다. 오버로딩은 컴파일할 때 변수의 타입을 보고 고르고, 오버라이딩은 실행할 때 실제 객체를 보고 고릅니다. 뒤의 것을 동적 디스패치라고 하고 다형성이 여기서 나옵니다.

오버라이딩에는 @Override를 붙입니다. 매개변수를 잘못 적어 오버로딩이 되는 실수를 컴파일러가 잡아 줍니다.`,
      keywords: [
        '매개변수가 다름 / 재정의',
        '컴파일 시점, 변수 타입',
        '실행 시점, 실제 객체',
        '동적 디스패치',
        '@Override',
      ],
      followUps: ['static-override'],
      sources: [
        {
          title: 'Oracle — 자바 언어 명세: 오버라이딩과 오버로딩',
          url: 'https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.4.8',
        },
      ],
    },
    {
      id: 'abstract-vs-interface',
      level: 'basic',
      frequent: true,
      must: true,
      question: '추상 클래스와 인터페이스의 차이는 무엇이고, 언제 무엇을 쓰나요?',
      answer: `추상 클래스는 공통 상태와 구현을 물려주는 뼈대입니다. 인스턴스 필드와 생성자를 가질 수 있고 하나만 상속할 수 있습니다. 인터페이스는 할 수 있는 일을 약속하는 것으로, 인스턴스 필드는 없고 여러 개를 구현할 수 있습니다.

자바 8부터 인터페이스에도 default 메서드로 구현을 둘 수 있습니다. 기존 구현을 깨지 않고 메서드를 추가하려는 목적이고, 상태를 갖지 못한다는 차이는 그대로입니다.

보통 인터페이스를 먼저 고려합니다. 구현을 바꾸거나 테스트에서 대신 끼우기 쉽습니다. 자식들이 같은 필드와 처리 순서를 공유할 때 추상 클래스를 씁니다.`,
      keywords: [
        '공통 상태와 뼈대',
        '할 수 있는 일의 약속',
        '단일 상속 / 다중 구현',
        'default 메서드',
        '인터페이스 먼저',
      ],
      followUps: ['why-single-inheritance'],
      sources: [
        {
          title: 'Oracle 튜토리얼 — 추상 메서드와 클래스',
          url: 'https://docs.oracle.com/javase/tutorial/java/IandI/abstract.html',
        },
      ],
    },
    {
      id: 'static-override',
      level: 'practical',
      frequent: true,
      question: 'static 메서드도 오버라이딩되나요?',
      answer: `되지 않습니다. static 메서드는 객체가 아니라 클래스에 속하므로, 실제 객체를 보고 고르는 과정이 없습니다. 자식에 같은 모양의 static 메서드를 적으면 부모 것을 가릴 뿐이고, 변수의 타입에 따라 불리는 것이 정해집니다.

@Override를 붙이면 컴파일 오류가 납니다. private 메서드와 필드도 재정의되지 않습니다.

static 메서드 안에서는 this가 없어 인스턴스 필드를 쓸 수 없습니다. 바뀌는 값을 static 필드에 두면 모든 스레드가 공유하므로 동시성 문제가 생기고, 계속 참조되어 메모리가 새기도 합니다.`,
      keywords: [
        '클래스에 속함',
        '숨기기(hiding)',
        '변수의 타입으로 결정',
        'this가 없음',
        '공유 상태의 위험',
      ],
      sources: [
        {
          title: 'Oracle 튜토리얼 — 오버라이딩과 숨기기',
          url: 'https://docs.oracle.com/javase/tutorial/java/IandI/override.html',
        },
      ],
    },
    {
      id: 'access-and-final',
      level: 'basic',
      frequent: true,
      question: '접근 제어자 네 가지와 final의 쓰임을 설명해 주세요.',
      answer: `private은 같은 클래스, 아무것도 적지 않으면 같은 패키지, protected는 같은 패키지와 다른 패키지의 자식, public은 어디서나 접근할 수 있습니다. 가장 좁게 시작해 필요할 때 넓히는 것이 안전합니다.

final은 변수에 붙으면 다시 대입할 수 없고, 메서드에 붙으면 재정의할 수 없으며, 클래스에 붙으면 상속할 수 없습니다.

final 변수가 객체를 가리키면 참조만 고정됩니다. final List에도 값을 넣고 뺄 수 있으므로, 불변으로 만들려면 List.copyOf처럼 내용도 막아야 합니다.`,
      keywords: [
        'private < 기본 < protected < public',
        '좁게 시작',
        '재대입, 재정의, 상속 금지',
        '참조만 고정',
      ],
      sources: [
        {
          title: 'Oracle 튜토리얼 — 접근 제어',
          url: 'https://docs.oracle.com/javase/tutorial/java/javaOO/accesscontrol.html',
        },
      ],
    },
    {
      id: 'annotation-reflection',
      level: 'practical',
      frequent: true,
      question: '리플렉션이 무엇이고, 스프링은 어디에 쓰나요?',
      answer: `실행 중에 클래스의 필드, 메서드, 생성자, 애너테이션을 조사하고 이름으로 찾아 부르거나 값을 넣는 기능입니다. private 멤버도 setAccessible로 열 수 있습니다.

스프링은 어떤 클래스가 올지 미리 알 수 없으므로 리플렉션으로 @Service 같은 표시를 읽어 빈을 만들고 의존성을 넣습니다. JPA나 Jackson이 객체를 만들고 필드를 채우는 데도 쓰입니다.

단점은 컴파일러의 검사를 받지 못하고, 이름이 바뀌면 실행 중에 실패하며, 캡슐화를 깨뜨린다는 것입니다. 일반 업무 코드보다는 프레임워크에 어울립니다.`,
      keywords: [
        '실행 중에 조사하고 호출',
        '빈 생성과 주입',
        '애너테이션은 표시일 뿐',
        '컴파일 검사 없음',
        '캡슐화를 깬다',
      ],
      sources: [
        {
          title: 'Oracle 튜토리얼 — 리플렉션',
          url: 'https://docs.oracle.com/javase/tutorial/reflect/index.html',
        },
      ],
    },
    {
      id: 'serialization',
      level: 'practical',
      frequent: true,
      question: '직렬화란 무엇이고, 자바 기본 직렬화를 피하는 이유는 무엇인가요?',
      answer: `객체를 저장하거나 전송할 수 있는 바이트로 바꾸는 것이고, 되돌리는 것이 역직렬화입니다. 자바에서는 Serializable을 구현하면 기본 방식을 쓸 수 있고, transient 필드는 빠집니다.

피하는 이유는 셋입니다. 신뢰할 수 없는 바이트를 역직렬화하면 원격 코드 실행으로 이어질 수 있고, 클래스가 바뀌면 옛 데이터를 못 읽을 수 있으며, 자바끼리만 통합니다.

serialVersionUID를 직접 적으면 필드를 더하는 정도의 변경은 견디지만 근본 해결은 아닙니다. 보통 JSON이나 Protobuf처럼 값과 형식만 담는 방식을 씁니다.`,
      keywords: [
        '객체 ↔ 바이트',
        'serialVersionUID',
        'transient',
        '역직렬화 공격',
        'JSON, Protobuf',
      ],
      sources: [
        {
          title: 'OWASP — 역직렬화 안내서',
          url: 'https://cheatsheetseries.owasp.org/cheatsheets/Deserialization_Cheat_Sheet.html',
        },
      ],
    },
    {
      id: 'why-single-inheritance',
      level: 'advanced',
      question: '자바는 왜 클래스 다중 상속을 막았나요? 인터페이스의 default 메서드가 겹치면요?',
      answer: `두 부모가 같은 메서드를 다르게 구현하면 어느 것을 물려받을지 모호해집니다. 다이아몬드 문제라고 합니다. 상태까지 두 벌이 되면 더 복잡해져서 클래스는 하나만 상속하게 했습니다.

인터페이스는 여러 개 구현할 수 있고 default 메서드가 겹칠 수 있습니다. 이때는 컴파일 오류가 나며, 구현 클래스가 직접 재정의해야 합니다. 특정 쪽을 쓰려면 X.super.hello()로 부릅니다.

부모 클래스에 같은 메서드가 있으면 인터페이스의 default보다 클래스의 것이 우선합니다.`,
      keywords: [
        '다이아몬드 문제',
        '상태의 중복',
        '직접 재정의해야 컴파일',
        'X.super',
        '클래스가 우선',
      ],
      sources: [
        {
          title: 'Oracle 튜토리얼 — 상태, 구현, 타입의 다중 상속',
          url: 'https://docs.oracle.com/javase/tutorial/java/IandI/multipleinheritance.html',
        },
      ],
    },
    {
      id: 'sealed-switch',
      level: 'advanced',
      question: 'sealed 클래스는 왜 쓰나요?',
      answer: `상속할 수 있는 클래스를 목록으로 제한해, 올 수 있는 종류가 정해져 있다는 것을 타입으로 나타냅니다. 결제 수단이나 처리 결과처럼 경우가 정해진 값에 잘 맞습니다.

switch의 패턴 매칭과 함께 쓰면 컴파일러가 모든 경우를 다뤘는지 확인합니다. default 없이 적어 두면 종류를 추가했을 때 고쳐야 할 곳이 모두 컴파일 오류로 드러납니다.

반대로 누구나 새 구현을 추가할 수 있어야 하는 확장 지점에는 맞지 않습니다. 그런 곳에는 보통 인터페이스를 씁니다.`,
      keywords: [
        '상속 목록 제한',
        '경우를 빠짐없이',
        'default 없이',
        'record와 함께',
        '열린 확장에는 부적합',
      ],
      sources: [
        { title: 'OpenJDK — JEP 409: Sealed Classes', url: 'https://openjdk.org/jeps/409' },
        {
          title: 'OpenJDK — JEP 441: Pattern Matching for switch',
          url: 'https://openjdk.org/jeps/441',
        },
      ],
    },
  ],
};
