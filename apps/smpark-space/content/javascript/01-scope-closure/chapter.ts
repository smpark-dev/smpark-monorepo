import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const MDN_CLOSURE = {
  title: 'MDN — 클로저',
  url: 'https://developer.mozilla.org/ko/docs/Web/JavaScript/Guide/Closures',
};
const MDN_LET = {
  title: 'MDN — let (TDZ)',
  url: 'https://developer.mozilla.org/ko/docs/Web/JavaScript/Reference/Statements/let',
};
const MDN_VAR = {
  title: 'MDN — var',
  url: 'https://developer.mozilla.org/ko/docs/Web/JavaScript/Reference/Statements/var',
};
const MDN_HOISTING = {
  title: 'MDN — 호이스팅',
  url: 'https://developer.mozilla.org/ko/docs/Glossary/Hoisting',
};

export const scopeClosure: Chapter = {
  slug: 'scope-closure',
  order: 1,
  title: '스코프와 클로저 — 방 안의 화이트보드와 열쇠',
  summary:
    '변수가 통하는 범위, 호이스팅과 var·let·const의 차이, 함수가 태어난 곳을 기억하는 클로저',
  importance: 'core',
  goals: [
    '렉시컬 스코프와 스코프 체인을 설명할 수 있습니다.',
    '호이스팅과 TDZ, var·let·const의 차이를 표로 말할 수 있습니다.',
    '클로저가 무엇이고 어디에 쓰이며 어떤 함정이 있는지 말할 수 있습니다.',
  ],
  minutes: 18,
  prerequisites: '자바스크립트 함수를 써 본 경험',
  Note,
  deep: {
    summary: '함수가 들고 있는 방을 디버거로 꺼내고, 남은 메모리를 재 봅니다',
    minutes: 12,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'what-closure',
      level: 'basic',
      frequent: true,
      must: true,
      question: '클로저란 무엇인가요?',
      answer: `클로저는 함수가 자신이 선언된 위치의 스코프(렉시컬 환경)를 기억해서, 그 스코프 밖에서 실행되더라도 당시의 변수에 접근할 수 있는 것입니다. 바깥 함수의 실행이 끝나도, 안쪽 함수가 그 변수를 참조하고 있으면 변수는 사라지지 않고 유지됩니다.

예를 들어 카운터 함수를 만들 때 count 변수를 바깥 함수 안에 두고 증가 함수만 반환하면, 외부에서는 count를 직접 바꿀 수 없고 반환된 함수로만 다룰 수 있습니다. 이렇게 정보 은닉, 설정값을 기억하는 함수 팩토리, 콜백과 이벤트 핸들러, React 훅 등에 쓰입니다.`,
      keywords: [
        '선언 위치의 스코프 기억',
        '바깥 함수 종료 후에도 접근',
        '정보 은닉',
        '함수 팩토리·콜백·React 훅',
      ],
      followUps: ['loop-var-closure', 'closure-memory'],
      sources: [MDN_CLOSURE],
    },
    {
      id: 'var-let-const',
      level: 'basic',
      frequent: true,
      must: true,
      question: 'var, let, const의 차이는 무엇인가요?',
      answer: `var는 함수 스코프이고, let과 const는 블록 스코프입니다. var는 같은 이름으로 다시 선언할 수 있지만 let과 const는 안 되고, const는 재할당도 할 수 없습니다. 다만 const로 선언한 객체의 속성은 바꿀 수 있습니다.

호이스팅에서도 다릅니다. 셋 모두 선언이 실행 전에 등록되지만, var는 undefined로 초기화되어 선언 전에 접근해도 undefined가 나오고, let과 const는 초기화 전 구간인 TDZ에 있어 접근하면 ReferenceError가 납니다. 실수를 일찍 드러내 주기 때문에 기본은 const, 재할당이 필요하면 let을 쓰고 var는 쓰지 않는 것이 일반적입니다.`,
      keywords: [
        'var = 함수 스코프',
        'let·const = 블록 스코프',
        '재선언·재할당',
        'const 객체 속성은 변경 가능',
        'TDZ',
      ],
      followUps: ['hoisting-tdz'],
      sources: [MDN_VAR, MDN_LET],
    },
    {
      id: 'hoisting-tdz',
      level: 'basic',
      question: '호이스팅과 TDZ를 설명해 주세요.',
      answer: `호이스팅은 변수와 함수 선언이 코드의 맨 위로 끌어올려진 것처럼 동작하는 현상입니다. 실제로 코드가 옮겨지는 것이 아니라, 자바스크립트 엔진이 실행 컨텍스트를 만들 때 해당 스코프의 선언을 먼저 등록하기 때문입니다. 함수 선언문은 함수 전체가 등록되어 선언 전에 호출할 수 있습니다.

TDZ(일시적 사각지대)는 let, const, class 선언이 등록은 되었지만 아직 초기화되지 않은 구간으로, 스코프 시작부터 선언문이 실행될 때까지입니다. 이 구간에서 변수에 접근하면 ReferenceError가 발생해, var처럼 조용히 undefined가 되는 실수를 막아 줍니다.`,
      keywords: [
        '선언 먼저 등록',
        '함수 선언문은 통째로',
        'var = undefined',
        'TDZ = 초기화 전 구간',
        'ReferenceError',
      ],
      sources: [MDN_HOISTING, MDN_LET],
    },
    {
      id: 'lexical-scope',
      level: 'practical',
      question: '렉시컬 스코프와 스코프 체인이란?',
      answer: `렉시컬 스코프는 함수의 스코프가 호출한 위치가 아니라 코드에 선언한 위치에 따라 정해지는 방식입니다. 그래서 함수를 다른 곳으로 전달해 호출해도, 그 함수는 자신이 정의된 곳의 바깥 변수를 봅니다.

스코프 체인은 변수를 찾는 경로입니다. 엔진은 현재 스코프에서 변수를 찾고, 없으면 바로 바깥 스코프, 그다음 바깥으로 차례로 올라가 전역까지 찾습니다. 끝까지 없으면 ReferenceError가 납니다. 안쪽 스코프에서 같은 이름을 선언하면 바깥 변수가 가려지는 섀도잉이 일어납니다.`,
      keywords: [
        '선언 위치 기준',
        '호출 위치 무관',
        '안 → 바깥 → 전역',
        'ReferenceError',
        '섀도잉',
      ],
      sources: [MDN_CLOSURE],
    },
    {
      id: 'loop-var-closure',
      level: 'practical',
      frequent: true,
      question: 'for 문에서 var로 setTimeout을 쓰면 왜 같은 값만 출력되나요?',
      answer: `var는 함수 스코프라서 반복문 전체에 변수 i가 하나만 존재합니다. setTimeout의 콜백들은 모두 같은 i를 클로저로 기억하는데, 콜백은 반복이 끝난 뒤에 실행되므로 그때의 i, 즉 마지막 값을 출력합니다.

let을 쓰면 블록 스코프라서 반복마다 새로운 바인딩이 만들어지고, 각 콜백이 자기 반복의 값을 기억하므로 0, 1, 2가 차례로 출력됩니다. let이 없던 시절에는 즉시 실행 함수로 반복마다 새 스코프를 만들어 해결했습니다.`,
      keywords: [
        'var = 변수 하나 공유',
        '콜백은 반복 후 실행',
        'let = 반복마다 새 바인딩',
        '즉시 실행 함수(IIFE)',
      ],
      sources: [MDN_CLOSURE, MDN_LET],
    },
    {
      id: 'closure-memory',
      level: 'advanced',
      question: '클로저가 메모리 누수를 일으키는 경우와 예방 방법은?',
      answer: `클로저가 참조하는 바깥 변수는 클로저가 살아 있는 동안 가비지 컬렉션되지 않습니다. 그래서 오래 사는 객체에 등록한 이벤트 리스너나 계속 도는 setInterval 콜백이 큰 데이터를 참조하면, 더 이상 필요 없어도 메모리에서 해제되지 않습니다.

예방하려면 다 쓴 이벤트 리스너와 타이머를 해제하고(React에서는 useEffect의 정리 함수), 캐시처럼 오래 두는 저장소에는 키 객체가 사라지면 함께 정리되는 WeakMap을 고려합니다. 크롬 개발자 도구의 메모리 스냅샷으로 남아 있는 참조를 추적해 원인을 찾을 수 있습니다.`,
      keywords: [
        '참조 중이면 GC 안 됨',
        '리스너·타이머 미해제',
        'useEffect 정리 함수',
        'WeakMap',
        '힙 스냅샷',
      ],
      sources: [MDN_CLOSURE],
    },
  ],
};
