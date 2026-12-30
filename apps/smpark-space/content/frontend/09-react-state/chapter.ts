import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const SNAPSHOT = {
  title: 'React 공식 문서 — 스냅샷으로서의 State',
  url: 'https://react.dev/learn/state-as-a-snapshot',
};
const QUEUE = {
  title: 'React 공식 문서 — State 업데이트 큐',
  url: 'https://react.dev/learn/queueing-a-series-of-state-updates',
};
const ARRAYS = {
  title: 'React 공식 문서 — 배열 State 업데이트하기',
  url: 'https://react.dev/learn/updating-arrays-in-state',
};
const REACT_18 = {
  title: 'React 블로그 — React v18.0',
  url: 'https://react.dev/blog/2022/03/29/react-v18',
};
const REACT_19 = {
  title: 'React 블로그 — React v19',
  url: 'https://react.dev/blog/2024/12/05/react-19',
};
const EFFECT_LIFECYCLE = {
  title: 'React 공식 문서 — 반응형 effect의 생명주기',
  url: 'https://react.dev/learn/lifecycle-of-reactive-effects',
};
const COMPONENT = {
  title: 'React 공식 문서 — Component(클래스)',
  url: 'https://react.dev/reference/react/Component',
};
const REFS = {
  title: 'React 공식 문서 — Ref로 값 참조하기',
  url: 'https://react.dev/learn/referencing-values-with-refs',
};
const LAYOUT_EFFECT = {
  title: 'React 공식 문서 — useLayoutEffect',
  url: 'https://react.dev/reference/react/useLayoutEffect',
};
const STRICT_MODE = {
  title: 'React 공식 문서 — StrictMode',
  url: 'https://react.dev/reference/react/StrictMode',
};
const SUSPENSE = {
  title: 'React 공식 문서 — Suspense',
  url: 'https://react.dev/reference/react/Suspense',
};
const TRANSITION = {
  title: 'React 공식 문서 — useTransition',
  url: 'https://react.dev/reference/react/useTransition',
};
const OPTIMISTIC = {
  title: 'React 공식 문서 — useOptimistic',
  url: 'https://react.dev/reference/react/useOptimistic',
};

export const reactState: Chapter = {
  slug: 'react-state',
  order: 9,
  title: 'React 상태 갱신 — 사진관의 주문 쪽지',
  summary:
    'setState 뒤에 옛날 값이 나오는 이유, 배치와 업데이터 함수, 불변성, 생명주기, useRef·useLayoutEffect, Suspense와 트랜지션',
  importance: 'frequent',
  goals: [
    'setState 바로 뒤에서 이전 값이 나오는 이유와 배치를 설명할 수 있습니다.',
    '생명주기를 useEffect로 옮겨 말하고, useRef와 useLayoutEffect를 쓸 곳을 고를 수 있습니다.',
    'Suspense와 트랜지션, React 18과 19에서 달라진 점을 말할 수 있습니다.',
  ],
  minutes: 17,
  prerequisites: '2장(React 렌더링), 3장(훅과 상태 관리), 자바스크립트 3장(값과 참조)',
  Note,
  deep: {
    summary:
      '기다려도 옛날 값이 나오는지, 17과 19에서 몇 번 렌더링되는지, 말풍선이 몇 번 깜빡이는지 직접 세어 봅니다.',
    minutes: 11,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'setstate-async',
      level: 'basic',
      frequent: true,
      must: true,
      question: 'setState를 부른 바로 다음 줄에서 state를 읽으면 왜 이전 값이 나오나요?',
      answer: `state는 렌더링할 때마다 그 순간의 값으로 정해지는 스냅샷이기 때문입니다. 컴포넌트 함수 안의 state 변수는 이번 실행에서 바뀌지 않는 상수이고, setState는 이 변수를 고치는 것이 아니라 새 값으로 다시 렌더링해 달라고 예약합니다. 새 값은 다음에 함수가 실행될 때 새 변수로 나타납니다.

그래서 잠시 기다렸다 읽어도 같은 함수 안에서는 계속 이전 값입니다. 바로 새 값이 필요하면 변수에 담아 setState와 다른 함수에 함께 넘기고, 앞의 값을 바탕으로 바꿀 때는 업데이터 함수를 씁니다.`,
      keywords: [
        '렌더링마다 고정된 스냅샷',
        'setState = 다음 렌더링 예약',
        '기다려도 이전 값(클로저)',
        '새 값은 변수에 담아 쓰기',
      ],
      followUps: ['batching', 'updater-function'],
      sources: [SNAPSHOT],
    },
    {
      id: 'props-vs-state',
      level: 'basic',
      frequent: true,
      question: 'props와 state의 차이는 무엇인가요?',
      answer: `props는 부모 컴포넌트가 자식에게 건네는 값으로, 자식은 읽기만 하고 고치지 않습니다. state는 컴포넌트가 스스로 기억하는 값으로, setState로 바꾸면 다시 렌더링됩니다. 자식이 부모의 값을 바꿔야 하면 부모가 바꾸는 함수를 props로 내려 주고 자식이 그 함수를 부릅니다.

주의할 점은 props를 useState의 처음 값으로 베껴 두는 것입니다. 처음 값은 마운트할 때 한 번만 쓰이므로, 부모가 새 값을 줘도 화면에는 옛 값이 남습니다. 특별한 이유가 없으면 props를 그대로 쓰거나 렌더링 중에 계산합니다.`,
      keywords: [
        'props = 부모가 주는 읽기 전용 값',
        'state = 스스로 기억하고 바꾸는 값',
        '함수를 내려 부모 state 변경',
        'props를 state에 베끼지 않기',
      ],
      followUps: ['setstate-async', 'immutability'],
      sources: [SNAPSHOT],
    },
    {
      id: 'updater-function',
      level: 'basic',
      frequent: true,
      question: 'setCount(count + 1)을 세 번 부르면 결과는 얼마이고, 3을 더하려면 어떻게 하나요?',
      answer: `count가 0이었다면 결과는 1입니다. 세 번 모두 이번 렌더링의 count인 0을 읽어 "1로 바꿔 달라"는 같은 요청을 하기 때문입니다.

3을 더하려면 setCount(c => c + 1)처럼 업데이터 함수를 넘깁니다. React는 요청을 차례로 처리하면서 앞의 변경까지 반영한 값을 함수에 넣어 줍니다. 업데이터는 렌더링 중에 실행되고 StrictMode에서는 두 번 실행되므로, 요청을 보내는 일 같은 부수 효과 없이 다음 값만 계산해야 합니다.`,
      keywords: ['결과는 1', '같은 스냅샷의 값', '업데이터 함수', '순수해야 한다'],
      followUps: ['setstate-async'],
      sources: [QUEUE],
    },
    {
      id: 'immutability',
      level: 'basic',
      frequent: true,
      must: true,
      question: 'React에서 state의 불변성을 지켜야 하는 이유는 무엇인가요?',
      answer: `React는 state가 바뀌었는지를 Object.is로, 즉 객체와 배열은 참조가 같은지로 판단합니다. push처럼 기존 배열을 직접 고친 뒤 같은 배열을 setState에 넘기면 참조가 같아 바뀌지 않은 것으로 보고 렌더링을 건너뜁니다. 나중에 다른 이유로 렌더링될 때 갑자기 나타나기도 해서 원인을 찾기 어렵습니다.

그래서 전개 구문, map, filter로 새 배열이나 객체를 만들어 넘깁니다. 참조만 견주면 되므로 변경을 빠르게 알 수 있고, memo나 의존성 배열도 같은 원리로 동작합니다. 깊은 객체는 지나가는 층마다 새로 만들어야 하므로 Immer를 쓰기도 합니다.`,
      keywords: [
        'Object.is 참조 비교',
        '직접 수정 → 렌더링 생략',
        '전개 구문·map·filter',
        'memo·의존성 배열도 같은 원리',
        'Immer',
      ],
      followUps: ['setstate-async', 'props-vs-state'],
      sources: [ARRAYS],
    },
    {
      id: 'use-ref',
      level: 'basic',
      frequent: true,
      question: 'useRef는 언제 쓰고, useState와 무엇이 다른가요?',
      answer: `둘 다 다시 렌더링해도 값을 기억하지만, useState는 바꾸면 다시 렌더링하고 useRef는 current를 바꿔도 렌더링하지 않습니다. 그래서 화면에 보이는 값은 state에, 타이머 번호나 이전 값처럼 화면과 상관없는 값은 ref에 둡니다.

입력칸에 포커스를 주거나 크기를 재는 것처럼 실제 DOM 요소를 직접 다룰 때도 씁니다. 화면에 보일 값을 ref에 두면 값이 바뀌어도 화면이 그대로인 버그가 되고, 렌더링 중에 ref를 읽거나 쓰면 결과를 예측하기 어려우므로 이벤트 핸들러나 effect에서 씁니다.`,
      keywords: [
        '바꿔도 렌더링 안 함',
        '렌더링 사이에 값 유지',
        'DOM 요소 접근',
        '렌더링 중 읽고 쓰지 않기',
      ],
      followUps: ['layout-effect'],
      sources: [REFS],
    },
    {
      id: 'batching',
      level: 'practical',
      frequent: true,
      question: 'React의 배치(batching)는 무엇이고, React 18에서 무엇이 달라졌나요?',
      answer: `배치는 여러 번의 setState를 모아 렌더링을 한 번만 하는 것입니다. 불필요한 렌더링을 줄이고, 일부 값만 바뀐 중간 화면이 보이는 것을 막습니다.

React 17까지는 onClick 같은 React 이벤트 핸들러 안에서만 모았고, setTimeout이나 Promise 안에서는 setState마다 렌더링했습니다. React 18부터는 createRoot를 쓰면 어디서 부르든 자동으로 모읍니다. 바뀐 DOM을 바로 읽어야 하는 드문 경우에는 flushSync로 즉시 반영할 수 있습니다.`,
      keywords: [
        '여러 변경 → 렌더링 한 번',
        '중간 화면 방지',
        '18 자동 배치(createRoot)',
        '17은 이벤트 핸들러 안에서만',
        'flushSync',
      ],
      followUps: ['updater-function', 'transition'],
      sources: [QUEUE, REACT_18],
    },
    {
      id: 'lifecycle',
      level: 'practical',
      frequent: true,
      question: '컴포넌트의 생명주기를 함수 컴포넌트에서는 어떻게 다루나요?',
      answer: `생명주기는 화면에 나타나는 마운트, state나 props가 바뀌어 다시 그려지는 업데이트, 사라지는 언마운트로 나뉩니다. 클래스에서는 componentDidMount, componentDidUpdate, componentWillUnmount로 다뤘고, 함수 컴포넌트에서는 useEffect와 그 정리 함수로 다룹니다.

빈 의존성 배열은 마운트 뒤 한 번, 값을 적으면 그 값이 바뀔 때도 실행되고, 정리 함수는 다시 실행되기 전과 언마운트할 때 실행됩니다. 다만 useEffect는 때에 맞춘 메서드라기보다 외부 시스템과 맞추는 도구이므로, 안에서 쓰는 값을 모두 의존성에 적어 값이 바뀌면 다시 맞춰지게 합니다.`,
      keywords: [
        '마운트·업데이트·언마운트',
        'useEffect와 정리 함수',
        '의존성 배열',
        '외부 시스템과 동기화',
      ],
      followUps: ['strict-mode', 'layout-effect'],
      sources: [EFFECT_LIFECYCLE, COMPONENT],
    },
    {
      id: 'layout-effect',
      level: 'practical',
      question: 'useEffect와 useLayoutEffect의 차이는 무엇인가요?',
      answer: `둘 다 DOM이 바뀐 뒤 실행되지만, useLayoutEffect는 브라우저가 화면을 그리기 전에 동기적으로 실행되고, useEffect는 보통 화면을 그린 뒤에 실행됩니다. 그래서 요소의 크기를 재서 위치를 고치는 일을 useEffect에서 하면 고치기 전 모습이 잠깐 보일 수 있고, useLayoutEffect에서 하면 보이지 않습니다.

useLayoutEffect가 끝날 때까지 화면 그리기가 막히므로 무거운 일을 넣지 않습니다. 기본은 useEffect로 하고 깜빡임이 있을 때만 바꿉니다. 서버 렌더링에서는 둘 다 실행되지 않습니다.`,
      keywords: [
        '그리기 전 vs 보통 그린 뒤',
        '크기 측정·위치 조정',
        '깜빡임 방지',
        '화면 그리기를 막음',
      ],
      followUps: ['use-ref', 'lifecycle'],
      sources: [LAYOUT_EFFECT],
    },
    {
      id: 'strict-mode',
      level: 'practical',
      frequent: true,
      question: '개발 중에 useEffect가 두 번 실행되어 요청이 두 번 나갑니다. 왜 그런가요?',
      answer: `StrictMode가 켜져 있기 때문입니다. 개발 환경에서만 컴포넌트를 두 번 실행해 렌더링이 순수한지 보고, 마운트할 때 effect를 실행하고 정리한 뒤 다시 실행해 정리 함수를 빠뜨렸는지 드러냅니다. 배포한 앱에서는 한 번만 실행됩니다.

StrictMode를 끄기보다 두 번 붙여도 문제없게 만듭니다. 구독과 타이머는 정리 함수로 해제하고, 데이터 요청은 AbortController나 무시 표시로 이전 결과를 버리거나 캐시가 있는 데이터 도구를 씁니다. 주문처럼 한 번만 해야 하는 일은 effect가 아니라 클릭 핸들러에 둡니다.`,
      keywords: [
        '개발 환경에서만',
        '실행 → 정리 → 다시 실행',
        '정리 함수 누락 찾기',
        '끄지 말고 고치기',
        '주문은 이벤트 핸들러에서',
      ],
      followUps: ['lifecycle'],
      sources: [STRICT_MODE],
    },
    {
      id: 'suspense',
      level: 'practical',
      question: 'Suspense는 무엇이고, 어떤 경우에 동작하나요?',
      answer: `Suspense는 안쪽 컴포넌트가 아직 준비되지 않았을 때 대신 보여 줄 fallback을 정하는 컴포넌트입니다. 컴포넌트마다 로딩 분기를 적지 않고, 화면의 어느 단위로 기다릴지를 바깥에서 정할 수 있습니다. 서버 렌더링에서는 준비된 부분부터 스트리밍하는 경계가 됩니다.

lazy로 나눈 코드, use로 읽는 Promise, Suspense를 지원하는 프레임워크나 데이터 라이브러리에서 동작합니다. useEffect나 이벤트 핸들러 안에서 직접 부른 fetch는 알아채지 못합니다. 오류는 처리하지 않으므로 에러 바운더리와 함께 씁니다.`,
      keywords: [
        '준비 전 fallback',
        'lazy·use·지원 라이브러리',
        'effect 안 fetch는 감지 못함',
        '에러 바운더리와 함께',
      ],
      followUps: ['transition'],
      sources: [SUSPENSE],
    },
    {
      id: 'transition',
      level: 'advanced',
      question: 'useTransition은 어떤 문제를 해결하나요? 디바운스와는 어떻게 다른가요?',
      answer: `state 변경 가운데 급하지 않은 것을 트랜지션으로 표시해, 입력 같은 급한 변경을 먼저 처리하게 합니다. 무거운 목록을 렌더링하는 중에 글자를 더 치면 하던 렌더링을 버리고 입력부터 반영합니다. Suspense와 함께 쓰면 새 화면이 준비될 때까지 이미 보이던 화면을 유지하고, isPending으로 진행 중임을 알릴 수 있습니다.

디바운스는 정한 시간 동안 시작을 미루므로 빠른 기기에서도 기다리지만, 트랜지션은 바로 시작하고 급한 일이 오면 비켜 줍니다. 트랜지션은 렌더링의 우선순위를 다루는 것이라 서버 요청 수를 줄이려면 디바운스가 맞습니다. 입력칸의 값을 직접 바꾸는 setState는 트랜지션으로 감싸지 않습니다.`,
      keywords: [
        '급하지 않은 변경 표시',
        '렌더링 중단·우선순위',
        '이전 화면 유지·isPending',
        '디바운스는 시작을 미룸',
      ],
      followUps: ['suspense', 'optimistic'],
      sources: [TRANSITION, REACT_18],
    },
    {
      id: 'optimistic',
      level: 'advanced',
      question: '좋아요 단추에 낙관적 업데이트를 넣는다면 무엇을 조심해야 하나요?',
      answer: `서버 답을 기다리지 않고 성공할 것으로 보고 화면을 먼저 바꾸는 방식입니다. 실패하면 이전 값으로 되돌리고 사용자에게 알려야 합니다. 빠르게 여러 번 눌렀을 때 늦게 온 답이 새 값을 덮지 않게 하고, 끝난 뒤에는 서버의 실제 값으로 맞춥니다.

React 19의 useOptimistic은 액션이 진행되는 동안만 임시 값을 보여 주고 끝나면 실제 state로 돌아가므로 되돌리는 코드가 줄어듭니다. TanStack Query의 onMutate에서 캐시를 바꾸고 onError에서 되돌리는 방법도 많이 씁니다. 결제나 재고처럼 실패했을 때 혼란이 큰 일에는 쓰지 않습니다.`,
      keywords: [
        '먼저 바꾸고 실패하면 되돌림',
        '늦은 응답 처리',
        '서버 값으로 다시 맞춤',
        'useOptimistic',
        '결제에는 쓰지 않음',
      ],
      followUps: ['transition'],
      sources: [OPTIMISTIC, REACT_19],
    },
  ],
};
