import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const REACT_EFFECT = {
  title: 'React 공식 문서 — useEffect',
  url: 'https://react.dev/reference/react/useEffect',
};
const REACT_NO_EFFECT = {
  title: 'React 공식 문서 — Effect가 필요하지 않을 수도 있습니다',
  url: 'https://react.dev/learn/you-might-not-need-an-effect',
};
const REACT_RULES = {
  title: 'React 공식 문서 — 훅의 규칙',
  url: 'https://react.dev/reference/rules/rules-of-hooks',
};
const REACT_LIFT = {
  title: 'React 공식 문서 — 컴포넌트 간 State 공유하기',
  url: 'https://react.dev/learn/sharing-state-between-components',
};
const REACT_CONTEXT = {
  title: 'React 공식 문서 — Context로 데이터 깊이 전달하기',
  url: 'https://react.dev/learn/passing-data-deeply-with-context',
};
const TANSTACK = {
  title: 'TanStack Query — 개요',
  url: 'https://tanstack.com/query/latest/docs/framework/react/overview',
};

export const hooksState: Chapter = {
  slug: 'hooks-state',
  order: 3,
  title: '훅과 상태 관리 — 가게의 메모판과 본사 재고',
  summary:
    '훅과 훅 규칙, useEffect를 쓸 때와 안 쓸 때, 상태를 어디에 둘지(끌어올리기, Context, 전역 상태), 서버 상태',
  importance: 'core',
  goals: [
    '훅 규칙이 왜 있는지 설명할 수 있습니다.',
    'useEffect를 써야 할 때와 쓰지 않아도 될 때를 구분할 수 있습니다.',
    '클라이언트 상태와 서버 상태를 나눠 관리하는 이유를 말할 수 있습니다.',
  ],
  minutes: 18,
  prerequisites: '2장(React 렌더링)',
  Note,
  deep: {
    summary:
      'useState를 스무 줄로 직접 만들어 보고, effect가 실행되는 순서와 늦게 온 답이 이기는 순간을 봅니다.',
    minutes: 12,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'rules-of-hooks',
      level: 'basic',
      frequent: true,
      question: '훅은 왜 조건문이나 반복문 안에서 호출하면 안 되나요?',
      answer: `React는 각 컴포넌트의 훅 상태를 이름이 아니라 호출된 순서로 저장하고 꺼냅니다. 첫 번째 useState는 첫 번째 칸, 두 번째 useState는 두 번째 칸에 대응하는 식입니다.

조건문 안에서 훅을 호출하면 렌더링마다 호출되는 훅의 개수나 순서가 달라질 수 있고, 그러면 이후 훅들이 다른 훅의 상태를 받아 값이 뒤섞입니다. 그래서 훅은 컴포넌트나 커스텀 훅의 최상위에서만, 항상 같은 순서로 호출해야 합니다. 조건이 필요하면 훅은 항상 호출하고 그 안에서 조건을 처리하며, eslint-plugin-react-hooks가 규칙 위반을 잡아 줍니다.`,
      keywords: [
        '호출 순서로 상태 구분',
        '조건부 호출 = 순서 어긋남',
        '최상위에서만',
        '조건은 훅 내부에서',
        'eslint-plugin-react-hooks',
      ],
      sources: [REACT_RULES],
    },
    {
      id: 'when-use-effect',
      level: 'basic',
      frequent: true,
      must: true,
      question: 'useEffect는 언제 쓰고, 의존성 배열과 정리 함수는 어떻게 동작하나요?',
      answer: `useEffect는 렌더링이 화면에 반영된 뒤, 서버 연결, 외부 라이브러리나 브라우저 API 구독, 타이머처럼 React 바깥 시스템과 컴포넌트를 동기화할 때 씁니다.

의존성 배열이 없으면 매 렌더링 후 실행되고, 빈 배열이면 처음 마운트될 때 한 번, 값이 있으면 그 값이 바뀐 렌더링 후에만 실행됩니다. Effect가 반환한 정리 함수는 다음 Effect 실행 직전과 컴포넌트가 사라질 때 실행되어 연결 해제나 구독 취소를 합니다. 의존성 배열에는 Effect 안에서 쓰는 반응형 값을 빠짐없이 넣어야 오래된 값을 참조하는 버그를 막을 수 있습니다.`,
      keywords: [
        '외부 시스템과 동기화',
        '렌더링 후 실행',
        '없음·[]·[값]',
        '정리 함수 = 다음 실행 전·언마운트',
        '의존성 누락 = 오래된 값',
      ],
      followUps: ['no-effect-needed', 'fetch-race'],
      sources: [REACT_EFFECT],
    },
    {
      id: 'no-effect-needed',
      level: 'practical',
      question: 'useEffect를 쓰지 않아도 되는 경우는?',
      answer: `props나 state에서 계산할 수 있는 값은 state로 따로 두고 Effect에서 동기화할 필요 없이 렌더링 중에 바로 계산하면 됩니다. 계산이 비싸면 useMemo로 감쌉니다. Effect에서 setState를 하면 렌더링이 한 번 더 일어나고 데이터 흐름을 추적하기 어려워집니다.

버튼 클릭이나 폼 제출처럼 특정 사용자 행동에 따른 처리는 Effect가 아니라 이벤트 핸들러에서 합니다. props가 바뀔 때 state를 초기화하려면 Effect 대신 key를 바꿔 컴포넌트를 새로 만듭니다. Effect는 렌더링 자체 때문에 일어나야 하는 외부 동기화에만 남겨 두는 것이 좋습니다.`,
      keywords: [
        '파생 값은 렌더링 중 계산',
        '비싼 계산은 useMemo',
        '이벤트 처리는 핸들러에서',
        'state 초기화는 key',
        'Effect 안 setState = 추가 렌더링',
      ],
      sources: [REACT_NO_EFFECT],
    },
    {
      id: 'context-vs-store',
      level: 'practical',
      frequent: true,
      must: true,
      question: 'Context API만으로 전역 상태 관리를 해도 되나요? 상태 관리 라이브러리는 왜 쓰나요?',
      answer: `Context는 props 드릴링 없이 깊은 컴포넌트에 값을 전달하는 도구입니다. 테마, 언어, 로그인 사용자처럼 자주 바뀌지 않는 값에는 충분합니다. 하지만 Context 값이 바뀌면 그 Context를 쓰는 모든 컴포넌트가 다시 렌더링되고, 객체의 일부만 골라 구독할 수 없어서, 자주 바뀌는 큰 상태를 하나의 Context에 넣으면 불필요한 렌더링이 많아집니다.

Zustand, Redux Toolkit, Jotai 같은 라이브러리는 컴포넌트가 상태의 필요한 부분만 선택해 구독하게 해 그 부분이 바뀔 때만 다시 렌더링되고, 상태 변경 로직을 한곳에 모으며 개발자 도구와 미들웨어를 제공합니다. 그래서 자주 바뀌고 여러 곳에서 쓰는 클라이언트 상태에 적합합니다. 서버 데이터는 별도로 서버 상태 라이브러리에 맡기는 것이 일반적입니다.`,
      keywords: [
        'Context = 전달 도구',
        '자주 안 바뀌는 값에 적합',
        '값 변경 시 구독자 전부 렌더링',
        '부분 구독 불가',
        '라이브러리 = 선택 구독·로직 집중·도구',
        '서버 상태는 별도',
      ],
      followUps: ['server-state'],
      sources: [REACT_CONTEXT, REACT_LIFT],
    },
    {
      id: 'server-state',
      level: 'practical',
      frequent: true,
      question: '서버 상태와 클라이언트 상태를 나눠야 하는 이유는? React Query는 무엇을 해 주나요?',
      answer: `클라이언트 상태는 모달 열림, 입력값처럼 브라우저가 원본을 가진 데이터이고, 서버 상태는 게시글 목록처럼 원본이 서버에 있어 화면의 값이 언제든 오래될 수 있는 데이터입니다. 서버 상태는 비동기로 가져오고, 다른 사용자가 바꿀 수 있으며, 캐싱과 갱신 시점이 중요하다는 점에서 성격이 다릅니다.

React Query 같은 서버 상태 라이브러리는 로딩·오류 상태 관리, 같은 키 요청의 중복 제거, 캐싱과 오래된 데이터 판단, 창 포커스나 재연결 시 자동 재요청, 요청 취소와 응답 순서 문제, 변경 후 관련 데이터 무효화, 낙관적 업데이트를 제공합니다. 이걸 useEffect와 전역 스토어로 직접 구현하면 코드가 많아지고 버그가 생기기 쉬워서, 두 상태를 나눠 각자 맞는 도구로 관리합니다.`,
      keywords: [
        '클라이언트 상태 = 브라우저가 원본',
        '서버 상태 = 원본은 서버, 오래될 수 있음',
        '캐싱·중복 제거',
        '자동 재요청',
        '무효화·낙관적 업데이트',
        '직접 구현은 복잡',
      ],
      sources: [TANSTACK],
    },
    {
      id: 'fetch-race',
      level: 'advanced',
      question: 'useEffect로 데이터를 가져올 때 생기는 경쟁 상태는 어떻게 막나요?',
      answer: `검색어처럼 의존값이 빠르게 바뀌면 요청이 여러 번 나가는데, 네트워크 상황에 따라 먼저 보낸 요청의 응답이 나중에 도착할 수 있습니다. 그러면 최신 검색어가 아닌 이전 검색어의 결과로 state가 덮어써집니다.

Effect의 정리 함수는 다음 Effect 실행 전에 호출되므로, 정리 함수에서 ignore 플래그를 true로 바꾸고 응답 처리 시 플래그를 확인해 오래된 응답을 무시합니다. AbortController로 이전 요청 자체를 취소하면 불필요한 네트워크 사용도 줄일 수 있습니다. React Query 같은 라이브러리는 쿼리 키별로 이를 자동 처리하며, 개발 모드의 StrictMode가 Effect를 두 번 실행하는 것은 이런 정리 누락을 드러내기 위함입니다.`,
      keywords: [
        '응답 순서 역전',
        '이전 결과로 덮어씀',
        '정리 함수 ignore 플래그',
        'AbortController 취소',
        '라이브러리 자동 처리',
        'StrictMode 이중 실행',
      ],
      sources: [REACT_EFFECT, REACT_NO_EFFECT],
    },
    {
      id: 'controlled-vs-uncontrolled',
      level: 'practical',
      frequent: true,
      question: '제어 컴포넌트와 비제어 컴포넌트의 차이는 무엇이고, 언제 무엇을 쓰나요?',
      answer: `입력값의 원본이 어디 있느냐가 다릅니다. 제어 컴포넌트는 value와 onChange로 state가 원본이고, 비제어 컴포넌트는 DOM이 원본이라 ref나 FormData로 필요할 때 읽습니다.

제어는 치는 동안 검사하거나 다른 칸을 함께 바꾸기 쉽습니다. 대신 글자마다 렌더링이 일어납니다. 비제어는 렌더링이 적어 칸이 많은 폼에 유리하고, React Hook Form이 이 방식을 바탕으로 합니다.

파일 입력은 항상 비제어입니다. 제어로 쓸 때 처음 값을 undefined로 두면 비제어에서 제어로 바뀐다는 경고가 나므로 빈 문자열로 시작합니다.`,
      keywords: [
        '원본이 state / DOM',
        'value + onChange',
        'defaultValue + ref',
        '글자마다 렌더링',
        '파일 입력은 비제어',
      ],
      sources: [
        { title: 'React — input', url: 'https://react.dev/reference/react-dom/components/input' },
      ],
    },
  ],
};
