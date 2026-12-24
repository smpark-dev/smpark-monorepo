import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const TL_PRINCIPLES = {
  title: 'Testing Library — 기본 원칙',
  url: 'https://testing-library.com/docs/guiding-principles',
};
const TL_QUERIES = {
  title: 'Testing Library — 쿼리 우선순위',
  url: 'https://testing-library.com/docs/queries/about',
};
const TROPHY = {
  title: 'Kent C. Dodds — The Testing Trophy',
  url: 'https://kentcdodds.com/blog/the-testing-trophy-and-testing-classifications',
};
const PYRAMID = {
  title: 'Martin Fowler — The Practical Test Pyramid',
  url: 'https://martinfowler.com/articles/practical-test-pyramid.html',
};
const PLAYWRIGHT = { title: 'Playwright — 시작하기', url: 'https://playwright.dev/docs/intro' };
const MSW = { title: 'Mock Service Worker 문서', url: 'https://mswjs.io/docs/' };

export const frontendTesting: Chapter = {
  slug: 'testing',
  order: 6,
  title: '프론트엔드 테스트 — 부품, 장치, 완성차 검사',
  summary:
    '단위·통합·E2E 테스트의 차이, 사용자 관점으로 테스트하기, mock을 쓸 때와 주의점, 커버리지',
  importance: 'frequent',
  goals: [
    '단위, 통합, E2E 테스트의 차이와 쓰임을 표로 말할 수 있습니다.',
    '구현이 아니라 사용자 행동을 테스트해야 하는 이유를 설명할 수 있습니다.',
    'mock을 언제 쓰고 무엇을 조심해야 하는지 말할 수 있습니다.',
  ],
  minutes: 15,
  prerequisites: '3장(훅과 상태 관리)',
  Note,
  deep: {
    summary:
      '코드를 여섯 가지로 망가뜨려 테스트가 잡는지 보고, 기다리는 방법에 따라 몇 번 실패하는지 셌습니다.',
    minutes: 6,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'test-types',
      level: 'basic',
      frequent: true,
      question: '단위 테스트, 통합 테스트, E2E 테스트의 차이는?',
      answer: `단위 테스트는 함수나 컴포넌트 하나처럼 작은 단위를 다른 부분과 분리해 검증합니다. 빠르고 실패 원인이 분명하지만, 조각들이 함께 동작할 때의 문제는 잡지 못합니다. 통합 테스트는 컴포넌트, 상태, API 호출처럼 여러 부분을 함께 묶어 실제 사용에 가깝게 검증하며, 외부 서버 같은 경계만 가짜로 바꿉니다.

E2E 테스트는 실제 브라우저에서 사용자처럼 클릭하고 입력하며 로그인부터 결제까지 전체 흐름을 검증합니다. 가장 실제와 가까워 신뢰도가 높지만 느리고 환경 영향을 받아 불안정해지기 쉬우므로, 핵심 흐름 위주로 적게 작성합니다. 비용과 신뢰도의 균형을 위해 세 가지를 섞어 쓰고, 프론트엔드에서는 통합 테스트의 비중을 높이는 경우가 많습니다.`,
      keywords: [
        '단위 = 작은 조각, 빠름·원인 명확',
        '통합 = 여러 부분 함께, 경계만 가짜',
        'E2E = 실제 브라우저·전체 흐름',
        'E2E는 느리고 불안정 → 핵심만',
        '피라미드·트로피',
      ],
      followUps: ['user-centric-test', 'when-mock'],
      sources: [PYRAMID, TROPHY],
    },
    {
      id: 'user-centric-test',
      level: 'basic',
      frequent: true,
      question: '컴포넌트 테스트는 무엇을 기준으로 작성해야 하나요?',
      answer: `내부 구현이 아니라 사용자가 보고 하는 행동을 기준으로 작성합니다. state 변수 이름이나 내부 함수 호출 횟수를 검사하면 동작은 같아도 구현을 바꾸는 순간 테스트가 깨지고, 반대로 화면이 잘못돼도 통과할 수 있습니다.

그래서 "이 버튼을 누르면 이 글자가 보인다", "잘못된 이메일을 입력하면 오류 메시지가 나온다"처럼 입력과 화면 결과를 검증합니다. Testing Library는 이 원칙에 따라 요소를 클래스나 테스트 id보다 getByRole, getByLabelText처럼 사용자와 보조 기술이 인식하는 방식으로 찾도록 권장하며, 준비-실행-확인 순서로 작성하면 읽기 쉽습니다.`,
      keywords: [
        '사용자 행동 기준',
        '구현 세부에 묶이면 리팩터링 시 깨짐',
        '입력 → 화면 결과 검증',
        'getByRole·getByLabelText',
        'Arrange-Act-Assert',
      ],
      sources: [TL_PRINCIPLES, TL_QUERIES],
    },
    {
      id: 'when-mock',
      level: 'practical',
      question: 'mock은 언제 쓰고, 지나치게 쓰면 어떤 문제가 있나요?',
      answer: `외부 API, 현재 시각과 타이머, 무작위 값처럼 실행할 때마다 결과가 달라지거나 느리고 통제하기 어려운 의존성을 가짜로 바꿔, 테스트를 빠르고 예측 가능하게 만들 때 씁니다. 오류 응답이나 느린 응답처럼 실제로 재현하기 어려운 상황을 만들 때도 유용합니다.

하지만 mock을 많이 쓰면 테스트가 실제 코드가 아닌 가짜와의 약속만 검증하게 되어, 실제 연동은 깨졌는데 테스트는 통과하는 일이 생기고, 내부 모듈을 mock할수록 구현에 묶여 리팩터링이 어려워집니다. 그래서 MSW처럼 네트워크 같은 시스템 경계에서만 가짜로 바꾸고 안쪽 코드는 실제로 실행하며, 실제 연동은 소수의 E2E나 계약 테스트로 보완합니다.`,
      keywords: [
        '외부 API·시간·난수 고정',
        '빠르고 예측 가능',
        '오류 상황 재현',
        '과도하면 가짜만 검증',
        '경계(네트워크)에서만 mock',
        'MSW',
      ],
      sources: [MSW],
    },
    {
      id: 'flaky-e2e',
      level: 'practical',
      question: 'E2E 테스트가 가끔 실패하는(flaky) 이유와 해결 방법은?',
      answer: `가장 흔한 원인은 비동기 타이밍입니다. 데이터가 오거나 애니메이션이 끝나기 전에 요소를 찾거나 확인해서 실패하고, 이를 고정 시간 대기로 막으면 환경에 따라 여전히 실패하거나 테스트가 느려집니다. 테스트끼리 같은 데이터를 공유해 순서에 따라 결과가 바뀌는 경우, 외부 서비스나 네트워크 상태에 의존하는 경우도 원인입니다.

해결하려면 고정 sleep 대신 요소가 보이거나 조건이 만족될 때까지 기다리는 자동 대기를 쓰고(Playwright의 locator와 expect는 기본으로 재시도), 역할과 label 같은 안정적인 선택자를 쓰며, 테스트마다 데이터를 새로 준비해 격리합니다. 외부 의존은 테스트 환경에서 고정하고, 실패 시 스크린샷과 트레이스를 남겨 원인을 확인합니다.`,
      keywords: [
        '비동기 타이밍',
        '고정 sleep의 한계',
        '데이터 공유·순서 의존',
        '자동 대기·재시도',
        '안정적인 선택자',
        '데이터 격리·트레이스',
      ],
      sources: [PLAYWRIGHT],
    },
    {
      id: 'coverage',
      level: 'advanced',
      question: '테스트 커버리지는 높을수록 좋은가요?',
      answer: `커버리지는 테스트가 실행한 코드의 비율로, 테스트되지 않은 영역을 찾는 데 유용합니다. 하지만 코드가 실행됐다는 것만 알려 줄 뿐 결과를 제대로 검증했는지는 알려 주지 않아, 확인 없는 테스트로도 커버리지를 높일 수 있습니다.

100%를 목표로 하면 가치가 낮은 코드까지 억지로 테스트하고 구현에 묶인 테스트가 늘어 유지보수 비용이 커집니다. 그래서 핵심 비즈니스 로직과 변경이 잦거나 버그가 났던 곳을 우선 테스트하고, 버그를 고칠 때 재현 테스트를 먼저 작성하며, 커버리지는 갑자기 떨어지지 않는지 보는 보조 지표로 씁니다.`,
      keywords: [
        '실행 비율일 뿐 검증 품질 아님',
        '확인 없는 테스트로도 상승',
        '100% 목표의 부작용',
        '핵심 로직·버그 지점 우선',
        '회귀 테스트',
        '보조 지표',
      ],
      sources: [PYRAMID],
    },
  ],
};
