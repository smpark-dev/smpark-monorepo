import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const MDN = 'https://developer.mozilla.org/ko/docs';
const FIRST_CLASS = { title: 'MDN — 일급 함수', url: `${MDN}/Glossary/First-class_Function` };
const MAP = {
  title: 'MDN — Array.prototype.map()',
  url: `${MDN}/Web/JavaScript/Reference/Global_Objects/Array/map`,
};
const REDUCE = {
  title: 'MDN — Array.prototype.reduce()',
  url: `${MDN}/Web/JavaScript/Reference/Global_Objects/Array/reduce`,
};
const FOR_EACH = {
  title: 'MDN — Array.prototype.forEach()',
  url: `${MDN}/Web/JavaScript/Reference/Global_Objects/Array/forEach`,
};
const FROM = {
  title: 'MDN — Array.from()',
  url: `${MDN}/Web/JavaScript/Reference/Global_Objects/Array/from`,
};
const ARGUMENTS = {
  title: 'MDN — arguments 객체',
  url: `${MDN}/Web/JavaScript/Reference/Functions/arguments`,
};
const OPTIONAL_CHAINING = {
  title: 'MDN — 옵셔널 체이닝(?.)',
  url: `${MDN}/Web/JavaScript/Reference/Operators/Optional_chaining`,
};
const DESTRUCTURING = {
  title: 'MDN — 구조 분해',
  url: `${MDN}/Web/JavaScript/Reference/Operators/Destructuring`,
};
const SPREAD = {
  title: 'MDN — 전개 구문',
  url: `${MDN}/Web/JavaScript/Reference/Operators/Spread_syntax`,
};
const CLOSURE = { title: 'MDN — 클로저', url: `${MDN}/Web/JavaScript/Guide/Closures` };
const REACT_PURE = {
  title: 'React 공식 문서 — 컴포넌트를 순수하게 유지하기',
  url: 'https://react.dev/learn/keeping-components-pure',
};

export const functionalJs: Chapter = {
  slug: 'functional',
  order: 10,
  title: '함수형으로 쓰기 — 꽃집의 작업대',
  summary:
    '고차 함수와 콜백, map·filter·reduce·forEach, 순수 함수와 부수 효과, 커링과 합성, 구조 분해·옵셔널 체이닝',
  importance: 'frequent',
  goals: [
    '고차 함수가 무엇인지 말하고 map·filter·reduce·forEach를 골라 쓸 수 있습니다.',
    '순수 함수의 뜻과 좋은 점을 예를 들어 설명할 수 있습니다.',
    '커링과 map을 직접 구현하고 어떻게 동작하는지 말할 수 있습니다.',
  ],
  minutes: 16,
  prerequisites: '1장(스코프와 클로저), 3장(값과 참조)',
  Note,
  deep: {
    summary:
      '콜백이 몇 번 불리는지 세고, 원본을 안 고치려다 느려지는 코드와 조용히 틀리는 한 줄들을 돌려 봅니다.',
    minutes: 10,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'higher-order',
      level: 'basic',
      frequent: true,
      question: '고차 함수란 무엇인가요? 써 본 예를 들어 주세요.',
      answer: `함수를 인자로 받거나 함수를 돌려주는 함수입니다. 자바스크립트의 함수는 변수에 담고 넘기고 돌려줄 수 있는 일급 함수라서 가능합니다. 배열의 map, filter, reduce, 이벤트를 등록하는 addEventListener, 디바운스 함수가 모두 고차 함수입니다.

반복하거나 때를 기다리는 공통 부분과 실제로 할 일을 나눌 수 있다는 것이 장점입니다. 공통 부분은 한 번만 작성하고, 달라지는 부분만 콜백으로 넘깁니다.`,
      keywords: [
        '함수를 받거나 돌려준다',
        '일급 함수',
        'map·filter·addEventListener',
        '공통 흐름과 할 일의 분리',
      ],
      followUps: ['map-foreach', 'currying'],
      sources: [FIRST_CLASS],
    },
    {
      id: 'map-foreach',
      level: 'basic',
      frequent: true,
      must: true,
      question: 'map, filter, reduce, forEach의 차이는 무엇인가요?',
      answer: `map은 각 요소를 바꾼 같은 길이의 새 배열을, filter는 조건에 맞는 요소만 담은 새 배열을, reduce는 요소를 차례로 쌓아 만든 하나의 값을 돌려줍니다. forEach는 각 요소에 대해 실행만 하고 undefined를 돌려줍니다. 앞의 셋은 원본 배열을 바꾸지 않지만, 콜백 안에서 요소 객체를 직접 고치면 원본의 객체도 바뀝니다.

새 배열이 필요하면 map, 부수 효과를 실행할 때는 forEach나 for...of를 씁니다. forEach는 도중에 멈출 수 없고 콜백의 Promise를 기다리지 않으므로, 멈추거나 순서대로 기다려야 하면 for...of를 씁니다. reduce에는 빈 배열에서 오류가 나지 않게 초깃값을 넘깁니다.`,
      keywords: [
        'map = 같은 길이의 새 배열',
        'filter = 골라 담기',
        'reduce = 하나의 값·초깃값',
        'forEach = 반환 없음',
        'forEach는 break·await 불가',
      ],
      followUps: ['implement-map', 'chain-performance'],
      sources: [MAP, REDUCE, FOR_EACH],
    },
    {
      id: 'pure-function',
      level: 'basic',
      frequent: true,
      must: true,
      question: '순수 함수란 무엇이고, 어떤 점이 좋은가요?',
      answer: `같은 입력에 항상 같은 출력을 내고, 바깥의 상태를 바꾸는 부수 효과가 없는 함수입니다. 전역 변수나 현재 시각을 읽거나, 받은 객체를 직접 고치면 순수하지 않습니다.

입력과 출력만 확인하면 되어 테스트가 쉽고, 여러 번 실행하거나 결과를 기억해 다시 써도 안전합니다. React가 컴포넌트를 순수하게 쓰라고 하는 것도 렌더링을 여러 번 하거나 도중에 버릴 수 있어야 하기 때문입니다. 저장이나 요청 같은 부수 효과는 없앨 수 없으므로, 계산과 나눠 이벤트 핸들러처럼 가장자리에 모읍니다.`,
      keywords: [
        '같은 입력 → 같은 출력',
        '부수 효과 없음',
        '테스트·메모이제이션 쉬움',
        'React 렌더링',
        '부수 효과는 가장자리로',
      ],
      followUps: ['higher-order', 'reduce-spread'],
      sources: [REACT_PURE],
    },
    {
      id: 'es6',
      level: 'basic',
      frequent: true,
      question: 'ES6에서 추가된 기능 가운데 자주 쓰는 것과 좋아진 점을 말해 주세요.',
      answer: `let과 const는 블록 스코프를 가져 변수가 바깥으로 새지 않고, 화살표 함수는 짧을 뿐 아니라 자기 this가 없어 콜백에서 바깥 this를 그대로 씁니다. 구조 분해와 전개 구문, 기본값으로 필요한 값을 꺼내고 새 객체를 만들기 쉬워졌습니다.

비동기 결과를 다루는 Promise, 파일을 나누는 import와 export, 클래스 문법, 템플릿 문자열, Map과 Set도 ES6에서 들어왔습니다. async와 await는 ES2017, 옵셔널 체이닝과 ??는 ES2020에 추가된 것이라 ES6와 구분합니다.`,
      keywords: [
        'let·const 블록 스코프',
        '화살표 함수와 this',
        '구조 분해·전개',
        'Promise·모듈·클래스',
        'async/await은 ES2017',
      ],
      followUps: ['optional-chaining', 'spread-rest'],
      sources: [DESTRUCTURING, SPREAD],
    },
    {
      id: 'spread-rest',
      level: 'basic',
      question: '전개 구문과 나머지 매개변수는 둘 다 점 세 개인데 무엇이 다른가요?',
      answer: `전개 구문은 배열이나 객체를 만드는 자리, 함수를 부르는 자리에서 안의 것을 펼칩니다. 나머지는 함수의 매개변수나 구조 분해처럼 받는 자리에서 남은 것을 배열이나 객체로 모읍니다.

전개로 복사하면 한 층만 새로 만드는 얕은 복사라서, 안쪽 객체는 원본과 같은 것을 가리킵니다. 안쪽을 고치면 원본도 바뀌므로 그 층도 새로 만들어야 합니다.`,
      keywords: ['전개 = 펼치기', '나머지 = 모으기', '얕은 복사'],
      followUps: ['reduce-spread'],
      sources: [SPREAD],
    },
    {
      id: 'optional-chaining',
      level: 'practical',
      question: '옵셔널 체이닝(?.)은 어떻게 동작하고, 쓸 때 조심할 점은 무엇인가요?',
      answer: `앞의 값이 null이나 undefined이면 오류를 내지 않고 뒤에 이어진 접근을 모두 건너뛴 뒤 undefined를 돌려줍니다. 그래서 a?.b.c에서 a가 없으면 전체가 undefined가 되고, a는 있는데 b가 없으면 오류가 납니다. ??와 함께 쓰면 없을 때의 기본값을 정할 수 있습니다.

모든 점에 붙이면 반드시 있어야 할 값이 없는 버그를 숨기고, 원인에서 먼 곳에서 undefined로 나타납니다. 정말 없을 수 있는 자리에만 붙이고, TypeScript를 쓰면 타입으로 없을 수 있는지를 드러냅니다.`,
      keywords: [
        'null·undefined에서 멈춤',
        '단락 평가',
        '??와 함께 기본값',
        '남용하면 버그를 숨김',
      ],
      followUps: ['es6'],
      sources: [OPTIONAL_CHAINING],
    },
    {
      id: 'array-like',
      level: 'practical',
      question: 'NodeList에서 map을 쓰면 오류가 납니다. 왜 그렇고 어떻게 하나요?',
      answer: `NodeList나 arguments는 인덱스와 length가 있지만 Array.prototype을 물려받지 않은 유사 배열이라 map 같은 배열 메서드가 없습니다. Array.from이나 전개 구문으로 진짜 배열을 만든 다음 씁니다.

전개 구문은 이터러블에만 쓸 수 있고, Array.from은 이터러블이 아니어도 length만 있으면 됩니다. 함수의 인자는 arguments 대신 나머지 매개변수를 쓰면 처음부터 배열로 받을 수 있고, 화살표 함수에는 자기 arguments가 없습니다.`,
      keywords: [
        '인덱스와 length만 있음',
        'Array.from·전개',
        '나머지 매개변수',
        '화살표 함수에는 arguments 없음',
      ],
      followUps: ['spread-rest'],
      sources: [FROM, ARGUMENTS],
    },
    {
      id: 'chain-performance',
      level: 'practical',
      question: 'filter, map, reduce를 이어 쓰면 배열을 여러 번 도는데 괜찮은가요?',
      answer: `대부분 괜찮습니다. 수백, 수천 개라면 차이를 느끼기 어렵고, 단계마다 하는 일이 드러나 읽기 쉬운 이점이 더 큽니다. 여러 번 도는 것보다 단계마다 중간 배열을 만드는 것이 비용입니다.

수십만 개를 자주 처리하는 자리라면 먼저 재 보고, 한 번에 도는 for...of나 reduce로 합치거나 이터레이터로 필요한 만큼만 계산합니다. 하나만 찾을 때 filter를 쓰는 것처럼 끝까지 도는 선택을 find나 some으로 바꾸는 것이 먼저입니다.`,
      keywords: [
        '읽기 쉬움이 먼저',
        '중간 배열이 비용',
        '재 보고 바꾸기',
        'find·some은 도중에 멈춤',
      ],
      followUps: ['reduce-spread'],
      sources: [MAP, REDUCE],
    },
    {
      id: 'reduce-spread',
      level: 'practical',
      question: 'reduce 안에서 { ...acc, [key]: value }로 객체를 만들면 어떤 문제가 있나요?',
      answer: `반복할 때마다 지금까지 쌓은 속성을 모두 새 객체로 복사하므로 전체 시간이 O(n²)이 됩니다. 개수가 10배가 되면 일은 약 100배가 되어, 만 개만 넘어도 눈에 띄게 느려집니다.

초깃값으로 만든 객체는 reduce 밖에서 아직 아무도 참조하지 않으므로 직접 속성을 넣어도 안전하고, 바깥에서 보면 여전히 순수한 계산입니다. 단순히 키와 값으로 바꾸는 일이라면 Object.fromEntries를 쓰면 의도도 분명합니다.`,
      keywords: [
        '매번 전체 복사 → O(n²)',
        '지역 객체는 직접 고쳐도 안전',
        'Object.fromEntries',
        '불변성은 공유된 값에 대한 약속',
      ],
      followUps: ['pure-function'],
      sources: [REDUCE, SPREAD],
    },
    {
      id: 'currying',
      level: 'advanced',
      frequent: true,
      question: '커링이란 무엇이고, 언제 쓰나요?',
      answer: `여러 인자를 받는 함수를 인자를 하나씩 받는 함수의 이어짐으로 바꾸는 것입니다. 먼저 받은 인자는 클로저로 기억하므로, 일부를 미리 정해 둔 함수를 만들어 다시 쓸 수 있습니다. 목록의 항목마다 id를 정해 둔 이벤트 핸들러를 만들거나, 설정을 먼저 받는 미들웨어를 만들 때 씁니다.

직접 구현하면 받은 인자 수가 원래 함수의 length보다 적을 때 더 받는 함수를 돌려주고, 다 모이면 실행합니다. 인자 몇 개를 미리 채우는 부분 적용과는 비슷하지만, 커링은 하나씩 받는 형태로 바꾼다는 점이 다릅니다. 많이 쓰면 읽기 어려워 미리 정해 둘 값이 있을 때만 씁니다.`,
      keywords: [
        '인자를 하나씩 받는 함수로',
        '클로저로 앞 인자 기억',
        'fn.length까지 모으기',
        '부분 적용과의 차이',
      ],
      followUps: ['higher-order', 'implement-map'],
      sources: [CLOSURE],
    },
    {
      id: 'implement-map',
      level: 'advanced',
      question: 'map을 직접 구현해 보세요. 무엇을 신경 써야 하나요?',
      answer: `새 배열을 만들고, 원본을 처음부터 돌며 콜백의 결과를 넣어 돌려줍니다. 반복문이나 reduce로 만들 수 있습니다. 원본을 바꾸지 않아야 하고, 콜백에 값뿐 아니라 인덱스와 원본 배열까지 넘겨야 실제 map과 같습니다.

실제 map은 비어 있는 칸은 콜백을 부르지 않고 그대로 비워 두며, 두 번째 인자로 콜백의 this를 받습니다. 콜백에 인덱스가 넘어가기 때문에 ['1', '2', '3'].map(parseInt)가 [1, NaN, NaN]이 되는 것까지 말하면 좋습니다.`,
      keywords: [
        '새 배열 반환·원본 유지',
        '콜백에 값·인덱스·배열',
        '빈 칸은 건너뜀',
        'parseInt 함정',
      ],
      followUps: ['map-foreach'],
      sources: [MAP],
    },
  ],
};
