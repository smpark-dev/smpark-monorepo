import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const MDN_TYPES = {
  title: 'MDN — 자바스크립트의 타입과 자료구조',
  url: 'https://developer.mozilla.org/ko/docs/Web/JavaScript/Data_structures',
};
const MDN_EQ = {
  title: 'MDN — 동등 비교와 동일성',
  url: 'https://developer.mozilla.org/ko/docs/Web/JavaScript/Equality_comparisons_and_sameness',
};
const MDN_CLONE = {
  title: 'MDN — structuredClone',
  url: 'https://developer.mozilla.org/ko/docs/Web/API/Window/structuredClone',
};
const MDN_PRIMITIVE = {
  title: 'MDN — 원시값',
  url: 'https://developer.mozilla.org/ko/docs/Glossary/Primitive',
};

export const valueReference: Chapter = {
  slug: 'value-reference',
  order: 3,
  title: '값과 참조, 비교와 복사 — 값을 적은 쪽지와 집 주소를 적은 쪽지',
  summary:
    '원시값과 객체가 복사되는 방식, ==와 ===, 얕은 복사와 깊은 복사, React가 불변성을 요구하는 이유',
  importance: 'core',
  goals: [
    '원시값과 참조값이 복사·비교될 때의 차이를 설명할 수 있습니다.',
    '==와 ===의 차이, falsy 값과 ?? 연산자를 말할 수 있습니다.',
    '얕은 복사와 깊은 복사, 불변성이 필요한 이유를 설명할 수 있습니다.',
  ],
  minutes: 17,
  prerequisites: '1장(스코프와 클로저)',
  Note,
  deep: {
    summary: '부수고, 복사하고, 재면서 주소와 값의 차이를 확인합니다',
    minutes: 11,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'primitive-vs-reference',
      level: 'basic',
      frequent: true,
      must: true,
      question: '원시 타입과 참조 타입의 차이는 무엇인가요?',
      answer: `원시 타입은 number, string, boolean, null, undefined, bigint, symbol로, 변수에 값 자체가 저장되고 값을 변경할 수 없습니다. 다른 변수에 대입하면 값이 복사되어 서로 독립적입니다.

객체, 배열, 함수 같은 참조 타입은 변수에 객체를 가리키는 참조가 저장됩니다. 대입하거나 함수 인자로 넘기면 참조가 복사되어 같은 객체를 공유하므로, 한쪽에서 속성을 바꾸면 다른 쪽에서도 바뀐 값이 보입니다. 비교할 때도 원시값은 값이 같으면 같지만, 객체는 내용이 같아도 서로 다른 객체면 ===가 false입니다.`,
      keywords: [
        '원시 7종',
        '값 복사·변경 불가',
        '참조 복사·객체 공유',
        '함수 인자도 참조 전달',
        '객체 ===는 같은 참조일 때만',
      ],
      followUps: ['shallow-deep', 'immutability-react'],
      sources: [MDN_TYPES, MDN_PRIMITIVE],
    },
    {
      id: 'double-triple-equal',
      level: 'basic',
      frequent: true,
      question: '==와 ===의 차이는?',
      answer: `==는 두 값의 타입이 다르면 정해진 규칙에 따라 형 변환을 한 뒤 비교하는 느슨한 동등 비교이고, ===는 형 변환 없이 타입과 값이 모두 같아야 true인 엄격한 동등 비교입니다.

==의 변환 규칙은 '1' == 1, 0 == '', [] == false가 모두 true가 될 만큼 직관적이지 않아 버그의 원인이 됩니다. 그래서 일반적으로 ===를 쓰고, null과 undefined를 함께 검사하는 x == null 정도만 예외로 허용하기도 합니다. NaN은 자기 자신과도 같지 않으므로 Number.isNaN으로 검사하고, Object.is는 NaN과 +0/-0까지 구분하는 비교입니다.`,
      keywords: [
        '== = 형 변환 후 비교',
        '=== = 타입까지 비교',
        '예상 밖 결과',
        'x == null 예외',
        'NaN·Number.isNaN·Object.is',
      ],
      sources: [MDN_EQ],
    },
    {
      id: 'shallow-deep',
      level: 'basic',
      frequent: true,
      must: true,
      question: '얕은 복사와 깊은 복사의 차이와 방법은?',
      answer: `얕은 복사는 객체의 최상위 속성만 새로 복사하고, 속성 값이 객체라면 그 참조를 그대로 복사합니다. 그래서 복사본의 중첩 객체를 바꾸면 원본도 바뀝니다. 펼침 문법({...obj}, [...arr]), Object.assign, Array.from이 얕은 복사입니다.

깊은 복사는 중첩된 객체까지 재귀적으로 모두 새로 만들어 원본과 완전히 분리합니다. 현재는 structuredClone이 표준 방법이며 Date, Map, Set, 순환 참조도 처리하지만 함수나 DOM 노드는 복사할 수 없습니다. 예전에 쓰던 JSON.parse(JSON.stringify(obj))는 Date가 문자열이 되고 undefined와 함수가 사라지는 한계가 있습니다.`,
      keywords: [
        '얕은 = 최상위만, 중첩은 공유',
        '펼침·Object.assign',
        '깊은 = 중첩까지 새로',
        'structuredClone',
        'JSON 방식의 한계',
      ],
      followUps: ['immutability-react', 'primitive-vs-reference'],
      sources: [MDN_CLONE],
    },
    {
      id: 'immutability-react',
      level: 'practical',
      frequent: true,
      question: 'React에서 state를 직접 수정하면 안 되는 이유는?',
      answer: `React는 state가 바뀌었는지를 이전 값과 새 값의 참조를 비교(Object.is)해서 판단합니다. 배열에 push하거나 객체 속성을 직접 바꾼 뒤 같은 객체로 setState하면 참조가 같아 변경이 없다고 판단해 다시 렌더링하지 않거나, memo·useEffect 의존성 비교가 어긋나 화면이 실제 데이터와 달라질 수 있습니다.

그래서 기존 값을 고치지 않고 변경 내용을 담은 새 객체나 배열을 만들어 설정하는 불변성을 지킵니다. 펼침 문법, map·filter, toSorted 같은 새 배열을 반환하는 메서드를 쓰고, 중첩이 깊으면 Immer로 수정하듯 쓰면서 새 객체를 얻습니다. 불변성은 변경 감지를 참조 비교 한 번으로 빠르게 할 수 있게 하고, 이전 상태를 보존해 되돌리기 같은 기능도 쉽게 합니다.`,
      keywords: [
        '참조 비교로 변경 감지',
        '직접 수정 → 같은 참조',
        '렌더링 누락·의존성 어긋남',
        '새 객체 생성',
        'Immer·toSorted',
        '빠른 비교·이전 상태 보존',
      ],
      sources: [MDN_TYPES],
    },
    {
      id: 'falsy-nullish',
      level: 'practical',
      question: 'falsy 값에는 무엇이 있고, ||와 ??는 어떻게 다른가요?',
      answer: `조건문에서 거짓으로 취급되는 falsy 값은 false, 0, -0, 0n, 빈 문자열, null, undefined, NaN입니다. 이 밖의 값은 빈 배열이나 빈 객체를 포함해 모두 참으로 취급됩니다.

||는 왼쪽이 falsy면 오른쪽 값을 쓰므로, 0이나 빈 문자열처럼 의미 있는 값도 기본값으로 바뀌어 버립니다. ??(널 병합 연산자)는 왼쪽이 null이나 undefined일 때만 오른쪽 값을 쓰므로, 0이나 빈 문자열이 유효한 값일 수 있는 곳에서는 ??를 씁니다. 같은 이유로 선택적 체이닝 ?.과 함께 자주 사용됩니다.`,
      keywords: [
        'falsy 8종',
        '[]·{}는 truthy',
        '|| = falsy면 대체',
        '?? = null·undefined만',
        '0·빈 문자열 보존',
      ],
      sources: [MDN_EQ],
    },
  ],
};
