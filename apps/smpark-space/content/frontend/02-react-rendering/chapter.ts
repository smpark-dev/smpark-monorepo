import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const REACT_RENDER = {
  title: 'React 공식 문서 — 렌더링 그리고 커밋',
  url: 'https://react.dev/learn/render-and-commit',
};
const REACT_STATE_RESET = {
  title: 'React 공식 문서 — State를 보존하고 초기화하기',
  url: 'https://react.dev/learn/preserving-and-resetting-state',
};
const REACT_LIST = {
  title: 'React 공식 문서 — 리스트 렌더링(key)',
  url: 'https://react.dev/learn/rendering-lists',
};
const REACT_MEMO = {
  title: 'React 공식 문서 — memo',
  url: 'https://react.dev/reference/react/memo',
};
const REACT_USEMEMO = {
  title: 'React 공식 문서 — useMemo',
  url: 'https://react.dev/reference/react/useMemo',
};
const REACT_RECONCILE = {
  title: 'React 문서(레거시) — 재조정',
  url: 'https://legacy.reactjs.org/docs/reconciliation.html',
};

export const reactRendering: Chapter = {
  slug: 'react-rendering',
  order: 2,
  title: 'React 렌더링 — 무대 감독과 장면 지시서',
  summary:
    '컴포넌트·props·state, 렌더와 커밋, 가상 DOM과 재조정, key가 필요한 이유, memo·useMemo·useCallback',
  importance: 'core',
  goals: [
    '가상 DOM과 재조정으로 React가 화면을 갱신하는 과정을 설명할 수 있습니다.',
    '컴포넌트가 다시 렌더링되는 세 가지 경우를 말할 수 있습니다.',
    'key의 역할과 index key의 문제, memo·useMemo·useCallback의 쓰임을 말할 수 있습니다.',
  ],
  minutes: 19,
  prerequisites: '1장(브라우저 렌더링), 자바스크립트 3장(값과 참조)',
  Note,
  deep: {
    summary:
      '컴포넌트가 몇 번 실행되고 화면은 실제로 어디가 바뀌는지, key를 잘못 쓰면 글이 어디로 가는지 봅니다.',
    minutes: 12,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'virtual-dom',
      level: 'basic',
      frequent: true,
      must: true,
      question: '가상 DOM이란 무엇이고, 왜 쓰나요?',
      answer: `가상 DOM은 화면이 어떻게 보여야 하는지를 표현한 가벼운 자바스크립트 객체 트리로, React에서는 컴포넌트가 반환한 React 요소들의 트리입니다. state가 바뀌면 React는 새 트리를 만들고 이전 트리와 비교해, 실제 DOM에서 바뀌어야 할 부분만 찾아 한 번에 반영합니다.

가상 DOM의 핵심 가치는 개발자가 DOM을 직접 조작하지 않고 상태에 따른 화면을 선언적으로 작성하면, 필요한 최소한의 DOM 변경을 React가 대신 계산해 준다는 점입니다. 직접 최적화한 DOM 조작보다 항상 빠른 것은 아니지만, 복잡한 화면에서도 무엇을 어떻게 바꿀지 신경 쓰지 않고 일관된 성능과 유지보수성을 얻을 수 있습니다.`,
      keywords: [
        '화면을 표현한 JS 객체 트리',
        '새 트리와 이전 트리 비교',
        '바뀐 부분만 DOM 반영',
        '선언형 개발',
        '항상 더 빠른 것은 아님',
      ],
      followUps: ['reconciliation-key', 'when-rerender'],
      sources: [REACT_RENDER, REACT_RECONCILE],
    },
    {
      id: 'when-rerender',
      level: 'basic',
      frequent: true,
      must: true,
      question: 'React 컴포넌트는 언제 다시 렌더링되나요?',
      answer: `컴포넌트 자신의 state가 setState로 바뀔 때, 부모 컴포넌트가 다시 렌더링될 때, 그리고 useContext로 구독한 Context 값이 바뀔 때 다시 렌더링됩니다. 부모가 다시 렌더링되면 자식은 props가 바뀌지 않았더라도 기본적으로 함께 다시 렌더링됩니다.

여기서 렌더링은 컴포넌트 함수를 다시 실행해 새 React 요소를 만드는 것이고, 실제 DOM 변경은 이전 결과와 비교해 차이가 있는 부분만 커밋 단계에서 이루어집니다. 그래서 렌더링이 일어나도 화면이 바뀌지 않을 수 있으며, 같은 값으로 setState하면 React는 렌더링을 생략할 수 있습니다.`,
      keywords: [
        '자기 state 변경',
        '부모 렌더링(props 같아도)',
        'Context 값 변경',
        '렌더 = 함수 재실행',
        '커밋은 차이만',
        '같은 값 setState는 생략',
      ],
      followUps: ['memo-usememo'],
      sources: [REACT_RENDER],
    },
    {
      id: 'reconciliation-key',
      level: 'basic',
      frequent: true,
      must: true,
      question: '리스트를 렌더링할 때 key는 왜 필요하고, index를 key로 쓰면 어떤 문제가 있나요?',
      answer: `React의 재조정은 이전과 새 요소 트리를 비교할 때, 목록의 항목들을 key로 짝지어 같은 항목인지 판단합니다. key가 같으면 기존 컴포넌트와 DOM, state를 유지한 채 갱신하고, 새 key는 새로 만들며, 사라진 key는 제거합니다.

index를 key로 쓰면 항목을 앞에 추가하거나 삭제, 정렬해 순서가 바뀔 때 같은 index에 다른 데이터가 오게 됩니다. React는 같은 항목으로 판단해 기존 state와 DOM을 재사용하므로, 입력값이나 체크 상태가 엉뚱한 항목에 남는 버그와 불필요한 갱신이 생깁니다. 그래서 데이터의 고유하고 바뀌지 않는 id를 key로 쓰고, index는 순서가 절대 바뀌지 않는 정적 목록에서만 씁니다.`,
      keywords: [
        'key로 항목 식별',
        '같은 key = state 유지',
        'index key + 순서 변경 = 상태 꼬임',
        '고유·불변 id',
        '정적 목록만 index',
      ],
      followUps: ['reset-state-key', 'virtual-dom'],
      sources: [REACT_LIST, REACT_STATE_RESET],
    },
    {
      id: 'memo-usememo',
      level: 'practical',
      frequent: true,
      must: true,
      question: 'React.memo, useMemo, useCallback의 차이와 언제 써야 하나요?',
      answer: `React.memo는 컴포넌트를 감싸서, props가 이전과 얕은 비교로 같으면 다시 렌더링하지 않게 합니다. useMemo는 계산 결과를, useCallback은 함수 자체를 의존성 배열이 바뀌지 않는 동안 재사용합니다.

객체나 함수는 렌더링마다 새로 만들어져 참조가 달라지므로, memo로 감싼 자식에 넘길 때 useMemo나 useCallback으로 참조를 유지해야 memo가 효과를 냅니다. 또 정렬·필터링 같은 비싼 계산을 매 렌더링 반복하지 않을 때 useMemo를 씁니다. 다만 메모이제이션 자체에도 비교와 메모리 비용이 있으므로, 모든 곳에 쓰기보다 Profiler로 실제 느린 곳을 확인한 뒤 적용하고, 그 전에 state를 필요한 곳으로 내려 렌더링 범위를 줄이는 것을 먼저 고려합니다.`,
      keywords: [
        'memo = props 얕은 비교로 렌더링 생략',
        'useMemo = 값 재사용',
        'useCallback = 함수 재사용',
        '참조 유지해야 memo 효과',
        '비용 있음 → 측정 후 적용',
        'state 위치 조정 먼저',
      ],
      followUps: ['when-rerender', 'fiber-concurrent'],
      sources: [REACT_MEMO, REACT_USEMEMO],
    },
    {
      id: 'reset-state-key',
      level: 'practical',
      question: '같은 컴포넌트의 state를 초기화하고 싶을 때는 어떻게 하나요?',
      answer: `React는 트리에서 같은 위치에 같은 타입의 컴포넌트가 렌더링되는 동안 그 state를 유지합니다. 그래서 프로필 화면에서 보는 사용자만 바뀌어도 이전 사용자의 입력 state가 남아 있을 수 있습니다.

이때 컴포넌트에 key를 주고 대상이 바뀔 때 key도 바뀌게 하면(예: key={userId}), React는 다른 컴포넌트로 판단해 이전 것을 제거하고 새로 만들어 state가 초기화됩니다. useEffect로 props 변화를 감지해 state를 직접 되돌리는 방식보다 단순하고, 불필요한 렌더링도 줄어듭니다.`,
      keywords: [
        '같은 위치·같은 타입 = state 유지',
        'key 변경 = 새 컴포넌트',
        'key={userId}',
        'useEffect 초기화보다 단순',
      ],
      sources: [REACT_STATE_RESET],
    },
    {
      id: 'fiber-concurrent',
      level: 'advanced',
      question: 'React Fiber와 동시성 렌더링(startTransition)은 무엇을 해결하나요?',
      answer: `예전 React는 업데이트가 시작되면 트리 전체를 재귀적으로 끝까지 비교해야 해서, 큰 화면을 갱신하는 동안 메인 스레드가 막혀 타이핑이나 클릭 반응이 늦어졌습니다. Fiber는 렌더 작업을 작은 단위로 나눠, 작업 중간에 멈추고 더 급한 업데이트를 먼저 처리한 뒤 다시 이어 갈 수 있게 한 구조입니다.

React 18의 동시성 기능은 이를 활용합니다. startTransition이나 useDeferredValue로 감싼 업데이트는 급하지 않은 것으로 표시되어, 입력 반영 같은 긴급한 업데이트가 먼저 처리되고 무거운 목록 갱신은 뒤로 밀리거나 중단될 수 있습니다. 렌더 단계가 중단·재실행될 수 있으므로 컴포넌트는 부수 효과 없는 순수 함수여야 하며, 부수 효과는 커밋 이후 실행되는 useEffect에 둡니다.`,
      keywords: [
        '기존 = 한 번에 끝까지, 메인 스레드 차단',
        'Fiber = 작업 단위 분할·중단·재개',
        '우선순위',
        'startTransition·useDeferredValue',
        '렌더는 순수해야',
        '부수 효과는 useEffect',
      ],
      sources: [REACT_RENDER],
    },
    {
      id: 'error-boundary',
      level: 'practical',
      frequent: true,
      question:
        '렌더링 중에 오류가 나면 화면은 어떻게 되나요? 에러 바운더리는 무엇을 잡고 무엇을 못 잡나요?',
      answer: `아무도 잡지 않으면 React는 화면 전체를 지웁니다. 잘못된 화면을 보여 주는 것보다 낫다고 보기 때문입니다. 그래서 구역마다 에러 바운더리를 두어 문제가 난 곳만 대신 보여 줄 화면으로 바꿉니다.

에러 바운더리는 자식 컴포넌트가 렌더링하는 중에 낸 오류를 잡습니다. 이벤트 핸들러, setTimeout이나 Promise 안, 서버 렌더링 중의 오류는 잡지 못합니다. 이벤트 핸들러에서는 try/catch로 받아 state로 보여 줍니다.

훅으로는 만들 수 없어 클래스로 쓰거나 react-error-boundary를 씁니다. Next.js에서는 error.tsx가 이 역할을 합니다. componentDidCatch에서는 오류를 모니터링 도구로 보냅니다.`,
      keywords: [
        '화면 전체가 사라짐',
        '렌더링 중 오류만',
        '이벤트 핸들러는 try/catch',
        '클래스 컴포넌트',
        'error.tsx',
      ],
      sources: [
        {
          title: 'React — 에러 바운더리로 오류 잡기',
          url: 'https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary',
        },
      ],
    },
  ],
};
