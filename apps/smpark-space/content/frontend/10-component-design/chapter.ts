import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const THINKING = {
  title: 'React 공식 문서 — React로 사고하기',
  url: 'https://react.dev/learn/thinking-in-react',
};
const PROPS_CHILDREN = {
  title: 'React 공식 문서 — 컴포넌트에 props 전달하기(children)',
  url: 'https://react.dev/learn/passing-props-to-a-component',
};
const CUSTOM_HOOK = {
  title: 'React 공식 문서 — 커스텀 훅으로 로직 재사용하기',
  url: 'https://react.dev/learn/reusing-logic-with-custom-hooks',
};
const HOC = {
  title: 'React 문서(레거시) — 고차 컴포넌트',
  url: 'https://legacy.reactjs.org/docs/higher-order-components.html',
};
const RADIX = {
  title: 'Radix Primitives — Introduction',
  url: 'https://www.radix-ui.com/primitives/docs/overview/introduction',
};
const FLUX = {
  title: 'Flux — In-Depth Overview',
  url: 'https://facebookarchive.github.io/flux/docs/in-depth-overview/',
};
const REDUX = {
  title: 'Redux 공식 문서 — 개념과 데이터 흐름',
  url: 'https://redux.js.org/tutorials/essentials/part-1-overview-concepts',
};
const RTK = {
  title: 'Redux 공식 문서 — Redux Toolkit이 지금의 Redux인 이유',
  url: 'https://redux.js.org/introduction/why-rtk-is-redux-today',
};
const ZUSTAND = {
  title: 'Zustand 공식 문서 — Introduction',
  url: 'https://zustand.docs.pmnd.rs/learn/getting-started/introduction',
};
const EXTERNAL_STORE = {
  title: 'React 공식 문서 — useSyncExternalStore',
  url: 'https://react.dev/reference/react/useSyncExternalStore',
};
const QUERY_DEFAULTS = {
  title: 'TanStack Query — Important Defaults',
  url: 'https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults',
};
const QUERY_CACHING = {
  title: 'TanStack Query — Caching Examples',
  url: 'https://tanstack.com/query/latest/docs/framework/react/guides/caching',
};
const QUERY_INVALIDATION = {
  title: 'TanStack Query — Query Invalidation',
  url: 'https://tanstack.com/query/latest/docs/framework/react/guides/query-invalidation',
};
const FSD = {
  title: 'Feature-Sliced Design — 개요',
  url: 'https://feature-sliced.design/kr/docs/get-started/overview',
};
const STORYBOOK = { title: 'Storybook 공식 문서', url: 'https://storybook.js.org/docs' };
const MICRO_FRONTENDS = {
  title: 'martinfowler.com — Micro Frontends',
  url: 'https://martinfowler.com/articles/micro-frontends.html',
};

export const componentDesign: Chapter = {
  slug: 'component-design',
  order: 10,
  title: '컴포넌트 설계와 전역 상태 — 방송국의 편성표',
  summary:
    '합성과 커스텀 훅, HOC와 헤드리스, Flux와 Redux, Zustand와 셀렉터, staleTime과 gcTime, 디자인 시스템과 폴더 구조',
  importance: 'frequent',
  goals: [
    '컴포넌트를 나누는 기준과 합성, 커스텀 훅, 헤드리스를 설명할 수 있습니다.',
    'Redux의 흐름을 말하고, 상태 관리 도구를 고른 까닭을 댈 수 있습니다.',
    'staleTime과 gcTime의 차이, 모노레포와 마이크로 프론트엔드의 차이를 말할 수 있습니다.',
  ],
  minutes: 17,
  prerequisites: '3장(훅과 상태 관리), 9장(React 상태 갱신)',
  Note,
  deep: {
    summary:
      '셀렉터를 쓸 때와 안 쓸 때 몇 번 다시 그리는지, 캐시 시간을 바꾸면 요청이 몇 번 나가는지 세고 스토어를 직접 만듭니다.',
    minutes: 11,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'split-component',
      level: 'basic',
      frequent: true,
      question: '컴포넌트를 나누는 기준은 무엇인가요?',
      answer: `바뀌는 이유가 다르면 나눕니다. 데이터를 가져오는 부분, 계산하는 부분, 보여 주는 부분이 서로 다른 때에 바뀐다면 떼어 두는 편이 고치기 쉽습니다. 여러 곳에서 다시 쓰거나, 자주 바뀌는 state를 좁은 범위로 가두고 싶을 때도 나눕니다.

줄 수만 보고 나누지는 않습니다. 너무 잘게 나누면 한 화면을 이해하려고 여러 파일을 오가고 props 전달이 늘어납니다. 비슷해 보이는 두 개를 서둘러 합치는 것도 조심합니다. 서로 다르게 바뀌기 시작하면 옵션만 늘어나기 때문입니다.`,
      keywords: [
        '바뀌는 이유가 다르면 분리',
        '재사용·state 범위 좁히기',
        '줄 수가 기준은 아님',
        '성급한 공통화 주의',
      ],
      followUps: ['composition', 'folder-structure'],
      sources: [THINKING],
    },
    {
      id: 'composition',
      level: 'basic',
      frequent: true,
      question: '공통 컴포넌트에 props가 계속 늘어납니다. 어떻게 개선하나요?',
      answer: `모양을 켜고 끄는 옵션을 더하는 대신 합성으로 바꿉니다. children이나 이름 붙인 자리로 내용을 받아, 공통 컴포넌트는 틀과 규칙만 맡고 안에 무엇을 넣을지는 쓰는 쪽이 정하게 합니다. 새 요구가 와도 공통 컴포넌트를 고치지 않아도 됩니다.

동작만 같고 모양이 다르면 동작을 커스텀 훅이나 헤드리스 컴포넌트로 떼어 냅니다. 아예 쓰임이 갈라졌다면 억지로 하나를 유지하지 않고 둘로 나눕니다. 합성은 자유로운 만큼 모양이 제각각이 될 수 있어, 허용할 조합을 문서나 스토리북으로 정해 둡니다.`,
      keywords: ['children·슬롯', '틀과 내용의 분리', '커스텀 훅·헤드리스', '쓰임이 다르면 분리'],
      followUps: ['headless', 'custom-hook'],
      sources: [PROPS_CHILDREN],
    },
    {
      id: 'custom-hook',
      level: 'basic',
      frequent: true,
      must: true,
      question: '커스텀 훅은 언제 만들고, 여러 컴포넌트가 함께 쓰면 state도 공유되나요?',
      answer: `state나 effect를 다루는 로직이 여러 컴포넌트에서 되풀이되거나, 복잡한 effect를 이름 붙여 감추고 싶을 때 만듭니다. use로 시작하는 이름을 쓰고 안에서 다른 훅을 부를 수 있습니다.

공유되는 것은 로직이지 state가 아닙니다. 훅을 부를 때마다 그 컴포넌트에 속한 독립된 state가 생깁니다. 값을 함께 보려면 공통 부모로 올리거나 Context, 외부 스토어를 씁니다. 예전에는 같은 목적으로 HOC나 render props를 썼지만, 여러 겹 감싸는 문제와 props의 출처가 불분명한 문제가 있어 대부분 훅으로 바뀌었습니다.`,
      keywords: [
        '상태 로직 재사용',
        'state는 각자 독립',
        '공유는 부모·Context·스토어',
        'HOC·render props를 대체',
      ],
      followUps: ['hoc', 'choose-state-tool'],
      sources: [CUSTOM_HOOK],
    },
    {
      id: 'redux-flow',
      level: 'basic',
      frequent: true,
      question: 'Redux의 데이터 흐름을 설명해 주세요. Flux 패턴이란 무엇인가요?',
      answer: `Flux는 화면이 상태를 직접 고치지 않고 액션을 보내 한 방향으로만 바뀌게 하는 구조입니다. Redux는 이를 바탕으로 상태를 스토어 하나에 두고, 컴포넌트가 액션을 dispatch하면 순수 함수인 리듀서가 지금 상태와 액션으로 다음 상태를 만들며, 구독하던 컴포넌트가 셀렉터로 고른 값이 달라졌을 때 다시 렌더링합니다.

모든 변경이 액션으로 남아 무엇이 왜 바뀌었는지 추적하기 쉽습니다. 대신 적을 코드가 많은데, 지금은 Redux Toolkit이 액션과 리듀서를 함께 만들어 주고 Immer로 불변 업데이트를 처리해 많이 줄었습니다.`,
      keywords: [
        '단방향 데이터 흐름',
        '액션 → 리듀서 → 스토어 → 구독',
        '리듀서는 순수 함수',
        '변경 추적',
        'Redux Toolkit·Immer',
      ],
      followUps: ['choose-state-tool', 'reducer-pure'],
      sources: [FLUX, REDUX, RTK],
    },
    {
      id: 'choose-state-tool',
      level: 'practical',
      frequent: true,
      must: true,
      question: 'Redux, Zustand, Context 중 무엇을 고르겠습니까? 이유는?',
      answer: `먼저 서버 데이터는 TanStack Query 같은 도구로 빼고, 가까운 곳에서만 쓰는 값은 useState에 둡니다. 남은 것 가운데 테마나 언어처럼 가끔 바뀌는 값은 Context로 충분합니다. Context는 값을 전하는 통로라 일부만 바뀌어도 구독하는 곳이 모두 렌더링되므로, 자주 바뀌는 값에는 셀렉터로 필요한 부분만 구독하는 스토어를 씁니다.

작거나 중간 크기의 앱은 코드가 적은 Zustand를, 여러 명이 오래 고치고 변경 규칙과 추적이 중요한 앱은 Redux Toolkit을 고르겠습니다. Zustand는 자유로운 대신 변경 규칙을 팀이 정해야 합니다. 어느 쪽이든 스토어를 통째로 구독하면 렌더링 이점은 없습니다.`,
      keywords: [
        '서버 상태 먼저 분리',
        'Context = 전달 통로',
        '셀렉터로 부분 구독',
        '팀 크기·규칙·추적',
        '포기한 것까지 말하기',
      ],
      followUps: ['selector-infinite', 'stale-gc-time', 'redux-flow'],
      sources: [ZUSTAND, RTK, EXTERNAL_STORE],
    },
    {
      id: 'stale-gc-time',
      level: 'practical',
      frequent: true,
      question: 'TanStack Query의 staleTime과 gcTime은 어떻게 다른가요?',
      answer: `staleTime은 받아 온 데이터를 신선하다고 보고 다시 요청하지 않을 시간이고 기본값은 0입니다. gcTime은 그 데이터를 쓰는 컴포넌트가 하나도 없어진 뒤 캐시에 남겨 둘 시간이며 기본값은 브라우저에서 5분입니다.

staleTime이 0이어도 캐시가 있으면 먼저 보여 주고 뒤에서 다시 가져오므로 빈 화면은 보이지 않습니다. 거의 바뀌지 않는 데이터는 staleTime을 늘려 요청을 줄입니다. gcTime이 staleTime보다 짧으면 화면을 떠난 사이 캐시가 지워져 처음부터 다시 가져올 수 있습니다. 데이터를 바꾼 뒤에는 invalidateQueries로 오래된 것으로 표시합니다.`,
      keywords: [
        'staleTime = 신선한 시간(기본 0)',
        'gcTime = 미사용 캐시 보관(기본 5분)',
        '캐시 먼저 보여 주고 재요청',
        'invalidateQueries',
      ],
      followUps: ['choose-state-tool'],
      sources: [QUERY_DEFAULTS, QUERY_CACHING, QUERY_INVALIDATION],
    },
    {
      id: 'headless',
      level: 'practical',
      question: '헤드리스 컴포넌트란 무엇이고, 왜 쓰나요?',
      answer: `열고 닫기, 키보드 이동, 포커스 관리, 접근성 속성 같은 동작만 제공하고 모양은 쓰는 쪽에 맡기는 컴포넌트나 훅입니다. Radix UI, React Aria, TanStack Table이 대표적입니다.

디자인이 정해진 라이브러리는 우리 디자인에 맞추려면 스타일을 덮어써야 하고, 직접 만들면 접근성을 놓치기 쉽습니다. 헤드리스는 어려운 동작은 검증된 것을 쓰고 모양은 자유롭게 정할 수 있습니다. 대신 스타일을 모두 직접 해야 하므로, 디자인이 중요하지 않은 내부 도구라면 완성된 UI 라이브러리가 빠릅니다.`,
      keywords: ['동작과 모양의 분리', '접근성·키보드 처리', 'Radix·React Aria', '스타일은 직접'],
      followUps: ['composition', 'design-system'],
      sources: [RADIX],
    },
    {
      id: 'folder-structure',
      level: 'practical',
      frequent: true,
      question: '프론트엔드 프로젝트의 폴더 구조는 어떻게 잡나요?',
      answer: `작을 때는 components, hooks처럼 종류별로 나눠도 충분합니다. 커지면 기능 하나를 고치려고 여러 폴더를 오가게 되므로, 함께 바뀌는 화면과 훅, API 코드를 기능별 폴더에 모읍니다. 다른 기능에서는 공개한 것만 가져다 쓰게 해 안쪽을 자유롭게 고칠 수 있게 합니다.

FSD는 여기에 app, pages, widgets, features, entities, shared라는 층을 두고 위에서 아래로만 가져다 쓰게 하는 방법입니다. 의존 방향이 분명해지는 대신 어느 층에 둘지 정하는 비용이 있으므로, 팀 크기와 앱 규모에 맞춰 일부만 쓰기도 합니다. 규칙은 lint로 확인해야 지켜집니다.`,
      keywords: [
        '종류별 → 기능별',
        '함께 바뀌는 것은 가까이',
        '공개한 것만 가져오기',
        'FSD 단방향 의존',
        'lint로 강제',
      ],
      followUps: ['split-component', 'monorepo-mfe'],
      sources: [FSD],
    },
    {
      id: 'design-system',
      level: 'practical',
      question: '디자인 시스템과 스토리북은 왜 쓰나요?',
      answer: `디자인 시스템은 색과 간격 같은 토큰, 공통 부품, 쓰는 규칙을 모아 여러 화면과 팀이 같은 모습과 접근성을 유지하게 합니다. 같은 단추를 화면마다 다시 만드는 일을 줄이고, 바꿀 때 한 곳만 고치면 됩니다.

스토리북은 부품을 앱과 떼어 상태별로 띄워 보는 도구입니다. 오류나 긴 글자처럼 앱에서 만들기 어려운 상태를 확인하고, 문서와 시각 회귀 테스트로도 씁니다. 부품을 관리하는 비용이 들기 때문에, 화면이 몇 개뿐인 초기에는 자주 쓰는 부품부터 작게 시작합니다.`,
      keywords: ['토큰·부품·규칙', '일관성·접근성', '상태별로 따로 보기', '시각 회귀 테스트'],
      followUps: ['headless'],
      sources: [STORYBOOK],
    },
    {
      id: 'hoc',
      level: 'advanced',
      question: 'HOC란 무엇이고, 렌더링 안에서 만들면 왜 안 되나요?',
      answer: `HOC는 컴포넌트를 받아 기능을 덧입힌 새 컴포넌트를 돌려주는 함수입니다. 로그인 확인이나 로깅처럼 여러 컴포넌트에 같은 처리를 씌울 때 썼고, React.memo도 같은 모양입니다.

컴포넌트 함수 안에서 HOC를 호출하면 렌더링할 때마다 새로운 컴포넌트 타입이 만들어집니다. React는 타입이 달라지면 기존 트리를 버리고 새로 마운트하므로, 안쪽 state와 입력하던 내용이 사라지고 effect도 다시 실행됩니다. 그래서 모듈 최상위에서 한 번만 만듭니다. 컴포넌트 안에서 다른 컴포넌트를 선언하는 것도 같은 이유로 피합니다.`,
      keywords: [
        '컴포넌트 → 새 컴포넌트',
        '렌더링마다 새 타입',
        '언마운트·state 손실',
        '모듈 최상위에서 생성',
      ],
      followUps: ['custom-hook'],
      sources: [HOC],
    },
    {
      id: 'reducer-pure',
      level: 'advanced',
      question: '리듀서는 왜 순수 함수여야 하나요? 비동기 요청은 어디서 처리하나요?',
      answer: `같은 상태와 액션에서 늘 같은 다음 상태가 나와야 변경을 기록하고 되짚고 테스트할 수 있기 때문입니다. 안에서 요청을 보내거나 현재 시각을 읽으면 같은 액션을 다시 처리했을 때 결과가 달라집니다. Redux는 참조가 바뀌었는지로 변경을 알기 때문에 상태를 직접 고쳐서도 안 됩니다.

요청은 미들웨어인 thunk나 createAsyncThunk, RTK Query에서 처리하고 결과를 액션으로 보냅니다. 서버 데이터가 대부분이라면 스토어에 넣지 않고 TanStack Query나 RTK Query로 캐시를 맡기는 편이 낫습니다. Redux Toolkit의 createSlice 안에서는 Immer가 있어 고치듯이 적어도 됩니다.`,
      keywords: [
        '같은 입력 → 같은 다음 상태',
        '되짚기·테스트',
        '비동기는 미들웨어',
        'Immer 덕분에 고치듯 작성',
      ],
      followUps: ['redux-flow'],
      sources: [REDUX, RTK],
    },
    {
      id: 'selector-infinite',
      level: 'advanced',
      question: 'Zustand 셀렉터에서 객체를 돌려줬더니 무한 렌더링이 납니다. 왜 그런가요?',
      answer: `셀렉터가 부를 때마다 새 객체를 만들기 때문입니다. Zustand 5는 React의 useSyncExternalStore로 값을 읽는데, React는 이전 값과 참조를 비교해 달라졌으면 다시 렌더링합니다. 매번 새 객체라 늘 달라진 것으로 보고 렌더링을 되풀이합니다.

필요한 값을 하나씩 따로 고르거나, 여러 값이 필요하면 useShallow로 감싸 안의 값이 같을 때 이전 객체를 돌려주게 합니다. 셀렉터 안에서 filter나 map으로 새 배열을 만드는 것도 같은 문제이므로, 원본을 고른 뒤 컴포넌트에서 계산합니다.`,
      keywords: ['매번 새 참조', 'useSyncExternalStore 비교', '값을 하나씩 선택', 'useShallow'],
      followUps: ['choose-state-tool'],
      sources: [EXTERNAL_STORE, ZUSTAND],
    },
    {
      id: 'monorepo-mfe',
      level: 'advanced',
      question: '모노레포와 마이크로 프론트엔드의 차이는 무엇인가요?',
      answer: `모노레포는 여러 앱과 패키지의 코드를 한 저장소에 두는 방법이고, 마이크로 프론트엔드는 한 서비스의 화면을 팀별로 따로 개발하고 배포하는 조각으로 나누는 구조입니다. 하나는 코드를 두는 곳, 다른 하나는 배포 단위의 이야기라서 함께 쓸 수도 있습니다.

모노레포는 공통 코드를 한 번에 고치고 도구를 통일하기 쉽지만, 저장소가 커지면 바뀐 것만 빌드하는 캐시가 필요합니다. 마이크로 프론트엔드는 팀이 독립적으로 배포할 수 있지만, 라이브러리 중복과 모양의 어긋남, 조각 사이의 통신이 어려워집니다. 팀 사이의 배포 충돌이 실제로 문제일 때 고려합니다.`,
      keywords: [
        '코드 위치 vs 배포 단위',
        '공통 코드·도구 통일',
        '팀별 독립 배포',
        '중복·일관성 비용',
      ],
      followUps: ['folder-structure'],
      sources: [MICRO_FRONTENDS],
    },
  ],
};
