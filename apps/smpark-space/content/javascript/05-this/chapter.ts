import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const MDN_THIS = {
  title: 'MDN — this',
  url: 'https://developer.mozilla.org/ko/docs/Web/JavaScript/Reference/Operators/this',
};
const MDN_ARROW = {
  title: 'MDN — 화살표 함수',
  url: 'https://developer.mozilla.org/ko/docs/Web/JavaScript/Reference/Functions/Arrow_functions',
};
const MDN_BIND = {
  title: 'MDN — Function.prototype.bind',
  url: 'https://developer.mozilla.org/ko/docs/Web/JavaScript/Reference/Global_Objects/Function/bind',
};

export const thisBinding: Chapter = {
  slug: 'this',
  order: 5,
  title: 'this — "우리 집"은 누가 말하느냐에 달렸다',
  summary:
    '함수를 부르는 방법에 따라 this가 정해지는 규칙, 콜백에서 this를 잃는 이유, 화살표 함수와 bind',
  importance: 'frequent',
  goals: [
    '호출 방법별로 this가 무엇이 되는지 표로 말할 수 있습니다.',
    '콜백에서 this를 잃어버리는 이유와 해결 방법을 설명할 수 있습니다.',
    '화살표 함수와 일반 함수의 this 차이를 말할 수 있습니다.',
  ],
  minutes: 12,
  prerequisites: '1장(스코프와 클로저)',
  Note,
  deep: {
    summary:
      '같은 함수를 여러 모양으로 부르고, 엔진이 읽는 명령까지 펼쳐 this가 어디서 오는지 확인했습니다.',
    minutes: 7,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'this-rules',
      level: 'basic',
      frequent: true,
      must: true,
      question: '자바스크립트에서 this는 어떻게 결정되나요?',
      answer: `this는 함수가 선언된 위치가 아니라 호출되는 방식에 따라 실행 시점에 결정됩니다.

new로 생성자를 호출하면 새로 만들어진 객체가 this가 됩니다. call, apply, bind로 호출하면 넘겨준 값이 this가 됩니다. obj.method()처럼 객체의 메서드로 호출하면 점 앞의 객체가 this가 됩니다. 아무것도 없이 일반 함수로 호출하면 엄격 모드에서는 undefined, 아니면 전역 객체가 됩니다. 화살표 함수는 예외로, 자신의 this를 갖지 않고 선언된 바깥 스코프의 this를 사용합니다.`,
      keywords: [
        '호출 방식으로 결정',
        'new → 새 객체',
        'call·apply·bind → 지정값',
        'obj.method() → obj',
        '일반 호출 → undefined(엄격)',
        '화살표 = 바깥 this',
      ],
      followUps: ['lost-this', 'arrow-vs-normal'],
      sources: [MDN_THIS],
    },
    {
      id: 'arrow-vs-normal',
      level: 'basic',
      frequent: true,
      question: '화살표 함수와 일반 함수의 차이는 무엇인가요?',
      answer: `가장 큰 차이는 this입니다. 일반 함수는 호출 방식에 따라 this가 정해지지만, 화살표 함수는 자신의 this가 없어 선언된 위치의 바깥 this를 그대로 사용하며, call이나 bind로도 바꿀 수 없습니다.

그 밖에 화살표 함수는 arguments 객체가 없고, prototype이 없어 new로 생성자처럼 호출할 수 없습니다. 그래서 콜백이나 짧은 함수에는 화살표 함수가 편리하고, 객체의 메서드나 생성자에는 일반 함수(또는 메서드 문법, 클래스)를 씁니다.`,
      keywords: [
        '자기 this 없음',
        '바깥 this 사용',
        'bind로 변경 불가',
        'arguments 없음',
        'new 불가',
        '메서드엔 일반 함수',
      ],
      sources: [MDN_ARROW],
    },
    {
      id: 'lost-this',
      level: 'practical',
      question: '메서드를 콜백으로 넘기면 this가 사라지는 이유와 해결 방법은?',
      answer: `obj.method를 setTimeout이나 이벤트 리스너에 넘기면 함수 참조만 전달되고, 어떤 객체의 메서드였는지는 함께 가지 않습니다. 그래서 this는 나중에 부르는 쪽이 정합니다. addEventListener는 리스너를 붙인 요소, setTimeout은 브라우저에서 window, 배열의 map이나 forEach는 엄격 모드에서 undefined입니다. 어느 쪽이든 obj는 아닙니다.

해결 방법은 bind로 this를 고정한 함수를 넘기거나, 화살표 함수로 감싸 바깥의 this를 쓰게 하는 것입니다. 클래스에서는 메서드를 클래스 필드의 화살표 함수로 정의하거나 생성자에서 bind해 두는 방식이 흔합니다.`,
      keywords: [
        '함수 참조만 전달',
        '부르는 쪽이 this를 정함',
        '리스너는 붙인 요소',
        'bind로 고정',
        '화살표 함수로 감싸기',
        '클래스 필드 화살표 함수',
      ],
      sources: [MDN_THIS, MDN_BIND],
    },
    {
      id: 'call-apply-bind',
      level: 'practical',
      question: 'call, apply, bind의 차이는?',
      answer: `세 메서드 모두 함수의 this를 직접 지정합니다. call은 this와 인자를 하나씩 받아 즉시 실행하고, apply는 인자를 배열로 받아 즉시 실행합니다.

bind는 즉시 실행하지 않고, this와 앞쪽 인자 일부를 고정한 새 함수를 반환합니다. 한 번 bind된 함수는 다시 bind하거나 call로 호출해도 this가 바뀌지 않습니다. 단, new로 호출하면 bind한 this 대신 새 객체가 this가 됩니다.`,
      keywords: [
        'call = 인자 나열, 즉시',
        'apply = 인자 배열, 즉시',
        'bind = 고정된 새 함수',
        '재bind 불가',
        'new가 우선',
      ],
      sources: [MDN_BIND],
    },
    {
      id: 'bind-new-arrow',
      level: 'advanced',
      question: 'bind한 함수를 new로 부르거나, 화살표 함수를 bind하면 this는 어떻게 되나요?',
      answer: `bind한 일반 함수를 new로 부르면 묶어 둔 this는 무시되고 새로 만든 객체가 this가 됩니다. 다만 bind할 때 미리 넣어 둔 인자는 그대로 쓰입니다. 그래서 우선순위는 new, 직접 지정(call·apply·bind), 점 앞의 객체, 그냥 부르기 순서입니다.

화살표 함수는 자기 this가 아예 없습니다. bind나 call로 넘긴 this는 무시되고, 인자만 전달됩니다. new로는 부를 수 없어서 TypeError가 납니다. 결국 화살표 함수의 this를 바꾸려면 그 함수를 만든 바깥 함수를 부르는 방법을 바꿔야 합니다.`,
      keywords: [
        'new가 bind보다 우선',
        '미리 넣은 인자는 유지',
        '화살표는 this가 없음',
        '화살표에 new는 TypeError',
      ],
      followUps: ['lost-this', 'call-apply-bind'],
      sources: [MDN_BIND, MDN_ARROW],
    },
  ],
};
