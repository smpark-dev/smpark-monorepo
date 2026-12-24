import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const PYRAMID = {
  title: 'Martin Fowler — The Practical Test Pyramid',
  url: 'https://martinfowler.com/articles/practical-test-pyramid.html',
};
const DOUBLE = {
  title: 'Martin Fowler — Test Double',
  url: 'https://martinfowler.com/bliki/TestDouble.html',
};
const CONTRACT = {
  title: 'Martin Fowler — Contract Test',
  url: 'https://martinfowler.com/bliki/ContractTest.html',
};
const PACT = {
  title: 'Pact 문서',
  url: 'https://docs.pact.io/',
};
const TC = {
  title: 'Testcontainers — Introducing Testcontainers',
  url: 'https://testcontainers.com/guides/introducing-testcontainers/',
};
const FLAKY = {
  title: 'Martin Fowler — Eradicating Non-Determinism in Tests',
  url: 'https://martinfowler.com/articles/nonDeterminism.html',
};

export const testingStrategy: Chapter = {
  slug: 'testing-strategy',
  order: 9,
  title: '백엔드 테스트 전략 — 공연 전의 연습',
  summary:
    '무엇을 어디서 볼지, 진짜 데이터베이스, 실패하는 대역, 계약 테스트, 동시성, 가끔 깨지는 테스트',
  importance: 'frequent',
  goals: [
    '기능 하나를 놓고 어떤 테스트를 어디에 둘지 나눌 수 있습니다.',
    '대역이 숨기는 버그를 알고 실패까지 시험할 수 있습니다.',
    '서버 사이의 약속을 계약 테스트로 지키는 방법을 설명할 수 있습니다.',
  ],
  minutes: 16,
  prerequisites:
    '1장(계층 구조와 의존성 주입), 3장(동시성과 멱등성). 테스트의 종류는 프론트엔드 6장',
  Note,
  deep: {
    summary:
      '같은 버그가 어떤 테스트에서는 보이고 어떤 테스트에서는 숨는지, 진짜 PostgreSQL로 견줬습니다.',
    minutes: 5,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'test-layers-backend',
      level: 'basic',
      frequent: true,
      question: '주문 기능을 만든다면 어떤 테스트를 어디에 두겠습니까?',
      answer: `할인이나 상태 변화처럼 경우가 많은 규칙은 단위 테스트로 봅니다. 저장, 유일 제약, 트랜잭션, 권한, 상태 코드는 진짜 데이터베이스를 띄운 통합 테스트로 봅니다. 결제 서버와의 요청과 답의 모양은 계약 테스트로 지킵니다.

담고 주문하고 결제하는 길 하나는 E2E로 확인합니다. 느리고 원인을 찾기 어려워 중요한 것만 둡니다. 규칙을 바깥과 떼어 놓을수록 빠른 단위 테스트로 볼 수 있는 것이 늘어납니다.`,
      keywords: ['규칙은 단위', 'DB와 HTTP는 통합', '서버 사이는 계약', '핵심만 E2E'],
      followUps: ['real-db', 'external-failure'],
      sources: [PYRAMID],
    },
    {
      id: 'real-db',
      level: 'practical',
      frequent: true,
      question: '테스트에서 데이터베이스를 가짜로 바꾸면 안 되나요?',
      answer: `업무 규칙만 보는 단위 테스트라면 괜찮습니다. 하지만 저장소 코드를 가짜로 바꾸면 SQL 오류, 제약, 잠금, 트랜잭션을 확인하지 못합니다. 메모리 데이터베이스도 문법과 동작이 달라 시험에서만 통과할 수 있습니다.

그래서 운영과 같은 종류와 버전을 컨테이너로 띄우고 마이그레이션을 그대로 적용합니다. 한 번 띄워 함께 쓰고, 테스트마다 데이터를 되돌리거나 서로 다른 데이터를 써서 물들지 않게 합니다.`,
      keywords: ['SQL과 제약', '동작 차이', '컨테이너', '마이그레이션 적용', '데이터 격리'],
      sources: [TC, PYRAMID],
    },
    {
      id: 'external-failure',
      level: 'practical',
      frequent: true,
      question: '외부 결제 API를 쓰는 코드는 어떻게 테스트하나요?',
      answer: `실제로 부르면 돈이 움직이므로 대역으로 바꿉니다. 성공만 흉내 내면 잘되는 날만 보게 되므로 거절, 서버 오류, 시간 초과, 처리됐지만 답을 못 받은 경우를 각각 만듭니다. 그때 주문 상태가 어떻게 남고 다시 시도해도 두 번 결제되지 않는지 봅니다.

대역이 실제와 어긋날 수 있으니 결제사가 주는 시험 환경을 하루에 한 번쯤 진짜로 불러 견줍니다. 이 테스트는 상대 사정으로 깨질 수 있어 머지를 막는 검사와는 나눕니다.`,
      keywords: ['대역', '거절·오류·지연·모름', '중복 결제 확인', '시험 환경으로 견주기'],
      followUps: ['mock-too-much'],
      sources: [DOUBLE, CONTRACT],
    },
    {
      id: 'mock-too-much',
      level: 'practical',
      question: 'mock을 많이 쓴 테스트의 문제는 무엇인가요?',
      answer: `결과가 아니라 부르는 순서와 인자를 확인하게 되어, 동작은 그대로인데 코드를 정리하기만 해도 깨집니다. 반대로 실제 부품끼리 안 맞는 것은 통과합니다. 고치기도 어렵고 믿기도 어려운 테스트가 됩니다.

내 코드끼리는 진짜를 쓰고, 데이터베이스는 컨테이너로, 바깥 회사만 대역으로 바꿉니다. 메일이 나갔는지처럼 부른 것 자체가 결과일 때는 호출을 확인해도 됩니다.`,
      keywords: ['구현에 묶임', '리팩터링에 깨짐', '경계에만', '결과를 확인'],
      sources: [DOUBLE],
    },
    {
      id: 'contract-test-why',
      level: 'advanced',
      question: '계약 테스트는 통합 테스트와 무엇이 다른가요?',
      answer: `통합 테스트는 부품을 실제로 붙여 함께 돌려 봅니다. 계약 테스트는 두 서버를 함께 띄우지 않고, 부르는 쪽이 기대하는 요청과 답을 파일로 남겨 답하는 쪽이 자기 검사에서 지키는지 봅니다. 상대가 필드를 바꾸면 배포 전에 드러납니다.

따로 배포되는 팀 사이에 알맞습니다. 모양만 지키므로 값이 업무에 맞는지는 각자의 테스트가 봅니다. 한 저장소에서 함께 배포하고 타입을 나눠 쓴다면 과할 수 있습니다.`,
      keywords: ['함께 안 띄움', '기대를 파일로', '배포 전 발견', '모양만 확인'],
      sources: [PACT, CONTRACT],
    },
    {
      id: 'concurrency-test',
      level: 'advanced',
      question: '동시성 버그는 어떻게 테스트하나요?',
      answer: `진짜 데이터베이스에 연결을 여러 개 두고 같은 요청을 한꺼번에 보낸 뒤, 성공한 수와 남은 재고, 저장된 주문 수를 확인합니다. 연결이 하나면 저절로 차례를 지켜 늘 통과하므로 주의합니다.

막는 코드를 뺐을 때 실제로 깨지는지 먼저 봅니다. 그래야 이 테스트가 그 버그를 잡는다고 말할 수 있습니다. 때가 운에 달려 통과가 증명은 아니므로, 유일 제약이나 조건부 갱신처럼 데이터베이스가 보장하는 방법을 함께 씁니다.`,
      keywords: ['한꺼번에 요청', '여러 연결', '상태까지 확인', '먼저 깨뜨려 보기', 'DB 보장'],
      sources: [TC, FLAKY],
    },
    {
      id: 'flaky-test-cause',
      level: 'practical',
      question: '가끔 실패하는 테스트가 있습니다. 어떻게 하겠습니까?',
      answer: `다시 돌려 통과시키고 넘어가지 않습니다. 정해진 시간만 기다리는 코드, 지금 시각에 기대는 코드, 앞 테스트가 남긴 데이터, 실제 경쟁 상태 가운데 무엇인지 봅니다. 앞의 셋은 조건을 되풀이해 확인하기, 시계를 넣어 주기, 데이터 나누기로 고칩니다.

마지막은 서비스의 버그이니 코드를 고칩니다. 바로 못 고치면 따로 떼어 담당과 기한을 적습니다. 실패했을 때의 로그와 순서를 남겨 재현할 수 있게 합니다.`,
      keywords: ['재시도로 덮지 않기', '시간·시각·데이터', '진짜 경쟁', '격리와 기한'],
      sources: [FLAKY],
    },
    {
      id: 'mock-vs-stub',
      level: 'basic',
      frequent: true,
      question: 'mock과 stub의 차이는 무엇인가요?',
      answer: `스텁은 정해 둔 답을 돌려주는 대역이고, 우리 코드가 낸 결과를 확인할 때 씁니다. 목은 어떻게 불려야 하는지를 미리 정해 두고, 실제로 그렇게 불렸는지를 확인하는 대역입니다. 스텁은 상태를, 목은 행동을 검증한다고 말합니다.

그 밖에 불린 기록을 남기는 스파이, 간단하지만 실제로 돌아가는 페이크, 자리만 채우는 더미가 있습니다.

목이 많으면 테스트가 구현에 묶여 리팩터링만 해도 깨집니다. 그래서 되도록 결과를 확인하고, 메일 발송처럼 호출 자체가 결과인 곳에만 목을 씁니다.`,
      keywords: [
        '스텁: 정해 둔 답, 상태 검증',
        '목: 호출 기대, 행동 검증',
        '스파이, 페이크, 더미',
        '구현에 묶이는 문제',
      ],
      followUps: ['mock-too-much'],
      sources: [
        {
          title: 'Martin Fowler — Mocks Aren’t Stubs',
          url: 'https://martinfowler.com/articles/mocksArentStubs.html',
        },
      ],
    },
  ],
};
