import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const MDN_PROTO = {
  title: 'MDN — 상속과 프로토타입 체인',
  url: 'https://developer.mozilla.org/ko/docs/Web/JavaScript/Inheritance_and_the_prototype_chain',
};
const MDN_CLASS = {
  title: 'MDN — 클래스',
  url: 'https://developer.mozilla.org/ko/docs/Web/JavaScript/Reference/Classes',
};
const MDN_PRIVATE = {
  title: 'MDN — 비공개 속성(#)',
  url: 'https://developer.mozilla.org/ko/docs/Web/JavaScript/Reference/Classes/Private_properties',
};

export const prototypeClass: Chapter = {
  slug: 'prototype-class',
  order: 6,
  title: '프로토타입과 클래스 — 모르는 건 선배에게 묻기',
  summary: '객체끼리 연결해 상속하는 프로토타입 체인, class 문법이 안에서 하는 일, 상속보다 조합',
  importance: 'frequent',
  goals: [
    '프로토타입과 프로토타입 체인으로 속성을 찾는 과정을 설명할 수 있습니다.',
    'class 문법이 프로토타입과 어떻게 연결되는지 말할 수 있습니다.',
    '__proto__와 prototype의 차이를 구분할 수 있습니다.',
  ],
  minutes: 12,
  prerequisites: '5장(this)',
  Note,
  deep: {
    summary:
      '선배를 따라 올라가는 길을 찍어 보고, 백 단계 위를 찾는 시간과 오염 공격을 직접 확인했습니다.',
    minutes: 8,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'what-prototype',
      level: 'basic',
      frequent: true,
      must: true,
      question: '프로토타입과 프로토타입 체인이란 무엇인가요?',
      answer: `자바스크립트의 모든 객체는 내부적으로 다른 객체 하나를 가리키는 연결을 가지며, 그 객체를 프로토타입이라고 합니다. 객체에서 속성을 찾을 때 자신에게 없으면 프로토타입에서 찾고, 거기에도 없으면 그 프로토타입의 프로토타입으로 올라가며, Object.prototype을 지나 null에 이르면 undefined를 반환합니다. 이 연결 경로가 프로토타입 체인입니다.

자바스크립트는 이 방식으로 상속을 구현합니다. 메서드를 프로토타입에 한 번만 정의하면 그 프로토타입을 공유하는 모든 객체가 같은 함수를 사용하므로 메모리를 절약할 수 있습니다. 배열에서 map을 쓸 수 있는 것도 Array.prototype에 정의되어 있기 때문입니다.`,
      keywords: [
        '객체마다 숨은 연결',
        '없으면 위로 찾기',
        'Object.prototype → null',
        '프로토타입 기반 상속',
        '메서드 공유로 메모리 절약',
      ],
      followUps: ['class-vs-prototype', 'proto-vs-prototype'],
      sources: [MDN_PROTO],
    },
    {
      id: 'class-vs-prototype',
      level: 'basic',
      question: '자바스크립트의 class는 다른 언어의 클래스와 같은가요?',
      answer: `문법은 비슷하지만 동작 방식은 프로토타입 기반입니다. class는 생성자 함수와 프로토타입 연결을 읽기 쉽게 쓰는 문법으로, 클래스에 정의한 메서드는 클래스의 prototype 객체에 들어가고, constructor 안에서 this에 넣은 속성은 각 인스턴스에 생깁니다. extends는 자식 prototype의 프로토타입을 부모 prototype으로 연결합니다.

그래도 단순한 겉모양만은 아닙니다. new 없이 호출하면 오류가 나고, 내부가 자동으로 엄격 모드이며, super 호출과 #으로 시작하는 비공개 필드, static 블록 같은 기능을 제공해 생성자 함수보다 안전하고 표현력이 좋습니다.`,
      keywords: [
        '프로토타입 기반 문법',
        '메서드 → prototype',
        'constructor 속성 → 인스턴스',
        'extends = 프로토타입 연결',
        'new 필수·엄격 모드·#비공개',
      ],
      sources: [MDN_CLASS, MDN_PRIVATE],
    },
    {
      id: 'proto-vs-prototype',
      level: 'practical',
      question: '__proto__와 prototype의 차이는?',
      answer: `__proto__는 모든 객체가 가진 접근자로, 그 객체 자신이 연결된 프로토타입을 가리킵니다. 표준 방법은 Object.getPrototypeOf와 Object.setPrototypeOf입니다.

prototype은 함수(생성자나 클래스)가 가진 속성으로, 그 함수를 new로 호출해 만들어질 객체들의 프로토타입이 될 객체입니다. 그래서 const d = new Dog()라면 Object.getPrototypeOf(d) === Dog.prototype이 성립합니다. 일반 객체에는 prototype 속성이 없고, 화살표 함수에도 없습니다.`,
      keywords: [
        '__proto__ = 내 프로토타입',
        'getPrototypeOf 권장',
        'prototype = 함수의 속성',
        'new로 만든 객체의 프로토타입',
        'getPrototypeOf(d) === Dog.prototype',
      ],
      sources: [MDN_PROTO],
    },
    {
      id: 'prototype-pollution',
      level: 'advanced',
      question: '프로토타입 오염(prototype pollution)이란 무엇이고 어떻게 막나요?',
      answer: `공격자가 __proto__나 constructor.prototype 같은 키를 담은 입력을 보내, 객체를 깊게 병합하거나 경로로 값을 설정하는 코드가 Object.prototype에 속성을 추가하게 만드는 공격입니다. 그러면 애플리케이션의 모든 객체가 그 속성을 상속받아 권한 검사 우회나 예기치 않은 동작, 경우에 따라 원격 코드 실행으로 이어질 수 있습니다.

막으려면 병합·설정 시 __proto__, constructor, prototype 키를 거부하고, 입력은 스키마로 검증하며, 키-값 저장에는 프로토타입이 없는 Object.create(null)이나 Map을 씁니다. 취약점이 알려진 병합 라이브러리는 최신 버전으로 유지하고, 필요하면 Object.freeze(Object.prototype)로 내장 프로토타입을 고정합니다.`,
      keywords: [
        '__proto__ 키 주입',
        '깊은 병합·경로 설정 취약',
        '모든 객체에 영향',
        '키 거부·스키마 검증',
        'Object.create(null)·Map',
        '라이브러리 업데이트',
      ],
      sources: [MDN_PROTO],
    },
  ],
};
