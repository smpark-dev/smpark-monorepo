import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const MDN_MODULES = {
  title: 'MDN — 자바스크립트 모듈',
  url: 'https://developer.mozilla.org/ko/docs/Web/JavaScript/Guide/Modules',
};
const NODE_ESM = { title: 'Node.js — ECMAScript modules', url: 'https://nodejs.org/api/esm.html' };
const NODE_CJS = {
  title: 'Node.js — CommonJS modules',
  url: 'https://nodejs.org/api/modules.html',
};
const MDN_TREE = {
  title: 'MDN — Tree shaking',
  url: 'https://developer.mozilla.org/en-US/docs/Glossary/Tree_shaking',
};
const WEBPACK_TREE = {
  title: 'webpack — Tree Shaking',
  url: 'https://webpack.js.org/guides/tree-shaking/',
};

export const moduleBundler: Chapter = {
  slug: 'module-bundler',
  order: 7,
  title: '모듈과 번들러 — 이사할 때 짐 싸기',
  summary: 'ES 모듈과 CommonJS의 차이, 번들러가 하는 일, 트리 셰이킹과 코드 분할',
  importance: 'frequent',
  goals: [
    'ES 모듈과 CommonJS의 차이를 표로 말할 수 있습니다.',
    '번들러가 하는 일과 쓰는 이유를 설명할 수 있습니다.',
    '트리 셰이킹과 코드 분할로 첫 로딩을 줄이는 방법을 말할 수 있습니다.',
  ],
  minutes: 12,
  prerequisites: '1장(스코프와 클로저)',
  Note,
  deep: {
    summary:
      '모듈이 실행되는 순서를 찍고, 한 줄 바꿔 23분의 1로 가벼워진 번들과 폭포 요청을 쟀습니다.',
    minutes: 8,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'esm-vs-cjs',
      level: 'basic',
      frequent: true,
      question: 'ES 모듈과 CommonJS의 차이는 무엇인가요?',
      answer: `ES 모듈은 import와 export를 쓰는 자바스크립트 표준 모듈 시스템이고, CommonJS는 require와 module.exports를 쓰는 Node.js의 기존 모듈 시스템입니다.

ES 모듈의 import는 파일 최상위에 정적으로 선언되어 실행 전에 의존 관계를 분석할 수 있고, 비동기로 불러올 수 있어 브라우저에서도 동작하며, 가져온 값은 원본 모듈과 연결된 라이브 바인딩입니다. CommonJS의 require는 실행 중에 동기적으로 호출되는 함수라 조건문 안이나 동적 경로로도 부를 수 있지만, 미리 분석하기 어려워 트리 셰이킹이 잘 되지 않고, 가져온 값은 그 시점의 복사본입니다.`,
      keywords: [
        'import/export vs require',
        '정적 분석 vs 실행 중 호출',
        '비동기·브라우저 지원',
        '라이브 바인딩 vs 복사',
        '트리 셰이킹 가능 여부',
      ],
      followUps: ['tree-shaking'],
      sources: [MDN_MODULES, NODE_ESM, NODE_CJS],
    },
    {
      id: 'why-bundler',
      level: 'basic',
      frequent: true,
      question: '번들러(webpack, Vite 등)는 왜 쓰나요?',
      answer: `번들러는 import 관계를 따라가며 여러 모듈 파일을 브라우저가 효율적으로 받을 수 있는 몇 개의 파일로 묶어 줍니다. 수백 개의 파일을 각각 요청하는 것보다 요청 수가 줄고 압축 효율이 좋아집니다.

그 밖에 TypeScript나 JSX를 브라우저가 이해하는 자바스크립트로 변환하고, 코드를 압축하며, 쓰지 않는 코드를 제거하는 트리 셰이킹, 필요한 시점에 불러오는 코드 분할, CSS와 이미지 같은 자원 처리, 내용 해시를 붙인 파일 이름으로 장기 캐싱을 가능하게 하는 일도 합니다. Vite는 개발 중에는 묶지 않고 ES 모듈을 그대로 제공해 빠르게 시작하고, 배포할 때만 번들링합니다.`,
      keywords: [
        '모듈 묶기·요청 수 감소',
        'TS·JSX 변환',
        '압축',
        '트리 셰이킹·코드 분할',
        '해시 파일명 캐싱',
        'Vite 개발 서버',
      ],
      sources: [WEBPACK_TREE],
    },
    {
      id: 'tree-shaking',
      level: 'practical',
      frequent: true,
      question: '트리 셰이킹이란 무엇이고, 잘 되게 하려면?',
      answer: `트리 셰이킹은 번들링할 때 가져오기만 하고 실제로 사용하지 않는 export 코드를 결과물에서 제거하는 최적화입니다. ES 모듈의 import/export가 정적으로 분석되기 때문에 가능합니다.

잘 되게 하려면 ES 모듈 형식의 패키지를 쓰고, 라이브러리 전체 대신 필요한 함수만 이름으로 가져오며, import만 해도 전역을 바꾸는 부수 효과가 없는 코드로 작성합니다. 패키지는 package.json의 sideEffects 필드로 제거해도 안전한 파일을 번들러에 알려 줄 수 있습니다. CommonJS 패키지나 부수 효과가 있는 모듈은 제거되지 않을 수 있습니다.`,
      keywords: [
        '미사용 export 제거',
        'ESM 정적 분석',
        '필요한 것만 named import',
        '부수 효과 없는 코드',
        'sideEffects 필드',
        'CJS는 어려움',
      ],
      sources: [MDN_TREE, WEBPACK_TREE],
    },
    {
      id: 'code-splitting',
      level: 'practical',
      question: '초기 로딩 속도를 줄이기 위한 코드 분할은 어떻게 하나요?',
      answer: `코드 분할은 하나의 큰 번들을 여러 조각으로 나눠, 첫 화면에 필요한 코드만 먼저 내려받고 나머지는 필요할 때 불러오는 방법입니다. 동적 import()를 쓰면 번들러가 해당 모듈을 별도 조각으로 만들고, 호출되는 시점에 네트워크로 가져옵니다.

페이지(라우트) 단위로 나누는 것이 가장 기본이고, 차트나 에디터처럼 무거운 컴포넌트는 React.lazy나 Next.js의 dynamic으로 지연 로딩합니다. 자주 바뀌지 않는 라이브러리 코드는 별도 조각으로 분리해 캐시 효율을 높입니다. 너무 잘게 나누면 요청이 많아지므로 번들 분석 도구로 크기를 보며 조정합니다.`,
      keywords: [
        '큰 번들 나누기',
        '동적 import()',
        '라우트 단위 분할',
        'React.lazy·next/dynamic',
        '라이브러리 분리 캐싱',
        '과도한 분할 주의',
      ],
      sources: [MDN_MODULES],
    },
    {
      id: 'live-binding-cycle',
      level: 'advanced',
      question: '두 모듈이 서로를 import하면 어떤 일이 생기나요? ES 모듈과 CommonJS가 다른가요?',
      answer: `먼저 실행되던 모듈이 끝나기 전에 상대가 그 값을 쓰려고 하면 문제가 생깁니다. CommonJS는 그때까지 채워진 만큼의 exports 객체를 돌려주므로, 아직 없는 값은 조용히 undefined가 됩니다.

ES 모듈의 import는 값을 복사한 것이 아니라 원본 변수와 이어져 있습니다(라이브 바인딩). 그래서 나중에 함수 안에서 쓰면 채워진 값이 보이지만, 모듈이 실행되는 도중에 바로 읽으면 let·const는 아직 초기화 전이라 ReferenceError가 납니다.

고치는 방법은 둘이 함께 쓰는 부분을 셋째 파일로 옮겨 한 방향으로만 부르게 하는 것입니다.`,
      keywords: [
        '라이브 바인딩',
        'CommonJS는 덜 채워진 exports',
        'ESM은 초기화 전 ReferenceError',
        '공통 부분 분리',
      ],
      followUps: ['esm-vs-cjs'],
      sources: [MDN_MODULES, NODE_ESM, NODE_CJS],
    },
  ],
};
