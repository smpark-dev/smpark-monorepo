import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const WIKI_SOLID = { title: 'Wikipedia — SOLID', url: 'https://en.wikipedia.org/wiki/SOLID' };
const UNCLE_BOB_SRP = {
  title: 'Robert C. Martin — The Single Responsibility Principle',
  url: 'https://blog.cleancoder.com/uncle-bob/2014/05/08/SingleReponsibilityPrinciple.html',
};
const WIKI_LSP = {
  title: 'Wikipedia — Liskov substitution principle',
  url: 'https://en.wikipedia.org/wiki/Liskov_substitution_principle',
};
const WIKI_COMPOSITION = {
  title: 'Wikipedia — Composition over inheritance',
  url: 'https://en.wikipedia.org/wiki/Composition_over_inheritance',
};
const FOWLER_TDA = {
  title: 'Martin Fowler — TellDontAsk',
  url: 'https://martinfowler.com/bliki/TellDontAsk.html',
};

export const oopSolid: Chapter = {
  slug: 'oop-solid',
  order: 1,
  title: '객체지향과 SOLID — 레고와 접착제',
  summary:
    '캡슐화·추상화·다형성·상속, 결합도와 응집도, SOLID 다섯 원칙, 상속보다 조합, 원칙을 과하게 쓰지 않기',
  importance: 'core',
  goals: [
    '객체지향의 네 가지 특징을 예와 함께 설명할 수 있습니다.',
    'SOLID 다섯 원칙을 어긴 예와 고친 예로 말할 수 있습니다.',
    '상속보다 조합을 권하는 이유를 설명할 수 있습니다.',
  ],
  minutes: 17,
  prerequisites: '클래스와 인터페이스를 써 본 경험, 백엔드 1장(계층형 구조와 의존성 주입)',
  Note,
  deep: {
    summary: '물려받았더니 셋을 여섯으로 세는 코드와, 정사각형이 약속을 깨는 순간을 돌려 봅니다.',
    minutes: 12,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'oop-features',
      level: 'basic',
      frequent: true,
      must: true,
      question: '객체지향 프로그래밍의 특징을 설명해 주세요.',
      answer: `객체지향은 데이터와 그 데이터를 다루는 동작을 객체로 묶고, 객체끼리 메시지를 주고받으며 문제를 해결하는 방식입니다. 대표적인 특징은 네 가지입니다.

캡슐화는 객체의 내부 상태를 숨기고 정해진 메서드로만 바꾸게 해 규칙을 지키고 내부 변경의 영향을 줄입니다. 추상화는 세부 구현을 감추고 무엇을 할 수 있는지만 드러냅니다. 다형성은 같은 인터페이스로 요청해도 객체마다 다른 구현이 동작하게 해, 호출하는 쪽을 고치지 않고 구현을 갈아 끼울 수 있게 합니다. 상속은 부모의 기능을 물려받아 재사용하지만 결합이 강해지므로 조심해서 씁니다. 이 특징들의 목적은 응집도는 높이고 결합도는 낮춰 변경하기 쉬운 코드를 만드는 것입니다.`,
      keywords: [
        '데이터 + 동작을 객체로',
        '캡슐화 = 내부 숨김',
        '추상화 = 할 일만 드러냄',
        '다형성 = 같은 약속·다른 구현',
        '상속 = 재사용, 결합 강함',
        '높은 응집·낮은 결합',
      ],
      followUps: ['solid', 'composition'],
      sources: [FOWLER_TDA],
    },
    {
      id: 'solid',
      level: 'basic',
      frequent: true,
      must: true,
      question: 'SOLID 원칙을 설명해 주세요.',
      answer: `단일 책임 원칙은 클래스가 바뀌는 이유가 하나여야 한다는 것으로, 가입 처리와 메일 발송, 엑셀 내보내기를 한 서비스가 모두 하면 각각을 분리합니다. 개방-폐쇄 원칙은 확장에는 열려 있고 수정에는 닫혀 있어야 한다는 것으로, 결제 수단이 늘 때 기존 if-else를 고치지 않고 새 구현을 추가하게 만듭니다. 리스코프 치환 원칙은 자식 타입이 부모 타입의 자리에 들어가도 프로그램의 기대가 깨지지 않아야 한다는 것입니다.

인터페이스 분리 원칙은 클라이언트가 쓰지 않는 메서드에 의존하지 않도록 큰 인터페이스를 역할별로 작게 나누는 것이고, 의존성 역전 원칙은 상위 업무 코드가 하위 구현 세부가 아닌 추상에 의존하게 하는 것으로, 서비스가 구체적인 MySQL 리포지토리 대신 리포지토리 인터페이스에 의존하고 구현은 의존성 주입으로 받습니다.`,
      keywords: [
        'S = 바뀌는 이유 하나',
        'O = 수정 없이 확장',
        'L = 자식이 부모 약속 유지',
        'I = 작은 인터페이스',
        'D = 추상에 의존·DI',
      ],
      followUps: ['lsp-example', 'over-engineering'],
      sources: [WIKI_SOLID, UNCLE_BOB_SRP],
    },
    {
      id: 'composition',
      level: 'practical',
      frequent: true,
      question: '상속보다 조합(composition)을 권하는 이유는?',
      answer: `상속은 자식이 부모의 구현에 강하게 묶이는 관계라서, 부모의 내부를 바꾸면 모든 자식이 영향을 받고, 자식이 부모의 세부 동작을 알아야 하는 경우가 많아 캡슐화가 약해집니다. 또 기능의 조합마다 클래스를 만들어야 해 경우의 수가 늘면 클래스가 폭발적으로 늘어납니다.

조합은 필요한 기능을 가진 객체를 필드로 가지고 일을 맡기는 방식으로, 정해진 인터페이스만 지키면 부품을 실행 중에도 바꿔 끼울 수 있고 기능을 자유롭게 조합할 수 있습니다. 그래서 진짜 종류 관계(is-a)이거나 프레임워크가 요구하는 경우가 아니라면, 기능 재사용은 조합을 먼저 고려합니다.`,
      keywords: [
        '상속 = 부모 구현에 강한 결합',
        '부모 변경이 자식에 전파',
        '조합마다 클래스 폭증',
        '조합 = 부품을 가지고 위임',
        '인터페이스만 지키면 교체 가능',
        'is-a일 때만 상속',
      ],
      sources: [WIKI_COMPOSITION],
    },
    {
      id: 'lsp-example',
      level: 'practical',
      question: '리스코프 치환 원칙을 어긴 예를 들어 주세요.',
      answer: `대표적인 예는 정사각형을 직사각형의 자식으로 만드는 경우입니다. 직사각형은 너비와 높이를 따로 바꿀 수 있다는 기대가 있는데, 정사각형은 너비를 바꾸면 높이도 함께 바뀌어야 하므로, 직사각형을 받아 너비만 바꾼 뒤 넓이를 확인하는 코드에 정사각형을 넣으면 결과가 기대와 달라집니다.

또 부모의 메서드를 오버라이드하면서 예외를 던져 사실상 지원하지 않거나, 더 강한 입력 조건을 요구하거나, 더 약한 결과를 돌려주는 것도 위반입니다. 이런 경우 부모 타입을 믿고 쓰는 코드가 자식 종류를 일일이 확인해야 해 다형성의 이점이 사라집니다. 억지로 상속하지 말고 공통 인터페이스만 공유하거나 별도의 타입으로 두어 해결합니다.`,
      keywords: [
        '정사각형-직사각형',
        '부모의 기대(계약)를 깸',
        '지원 안 함 예외',
        '입력 조건 강화·결과 약화',
        '타입 확인 코드 발생',
        '공통 인터페이스나 별도 타입',
      ],
      sources: [WIKI_LSP],
    },
    {
      id: 'over-engineering',
      level: 'advanced',
      question: '설계 원칙을 과하게 적용하면 어떤 문제가 있나요? 언제 추상화하나요?',
      answer: `구현이 하나뿐이고 바뀔 계획도 없는데 인터페이스를 만들고, 작은 클래스를 지나치게 잘게 나누면, 코드를 이해하려고 여러 파일을 오가야 하고 간접 계층이 늘어 오히려 변경이 어려워집니다. 미래를 예측해 만든 추상화가 실제 변경 방향과 다르면 그 추상화를 걷어 내는 비용까지 생깁니다.

그래서 추상화는 실제로 구현이 여러 개이거나 곧 늘어날 곳, 외부 시스템처럼 바뀔 가능성이 높은 곳, 테스트에서 가짜로 바꿔야 하는 경계에 둡니다. 비슷한 코드가 한두 번 반복될 때는 성급하게 묶지 않고, 반복이 분명해지고 바뀌는 방향이 보일 때 정리합니다. 원칙은 변경을 쉽게 하기 위한 수단이므로, 이 추상화가 어떤 변경을 쉽게 해 주는지 설명할 수 있을 때 적용합니다.`,
      keywords: [
        '구현 하나에 인터페이스',
        '과도한 분할·간접 계층',
        '빗나간 예측의 비용',
        '여러 구현·외부 시스템·테스트 경계에만',
        '반복이 분명할 때 정리',
        '어떤 변경을 쉽게 하는지 설명 가능해야',
      ],
      sources: [WIKI_SOLID],
    },
  ],
};
