import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const DP = {
  title: 'cp-algorithms — Introduction to Dynamic Programming',
  url: 'https://cp-algorithms.com/dynamic_programming/intro-to-dp.html',
};
const USACO_DP = {
  title: 'USACO Guide — Introduction to DP',
  url: 'https://usaco.guide/gold/intro-dp',
};
const USACO_GREEDY = {
  title: 'USACO Guide — Greedy Algorithms with Sorting',
  url: 'https://usaco.guide/bronze/intro-greedy',
};
const MDN_RECURSION = {
  title: 'MDN — 재귀',
  url: 'https://developer.mozilla.org/ko/docs/Glossary/Recursion',
};

export const recursionDp: Chapter = {
  slug: 'recursion-dp',
  order: 8,
  title: '재귀와 동적 계획법 — 계단마다 선 사람에게 묻기',
  summary:
    '재귀의 조건, 겹치는 부분 문제, 메모이제이션과 타뷸레이션, 식을 세우는 법, 그리디와의 차이',
  importance: 'frequent',
  goals: [
    '재귀 함수를 쓸 때 지켜야 할 조건을 말할 수 있습니다.',
    '동적 계획법으로 풀 수 있는 문제를 알아보고 식을 세울 수 있습니다.',
    '그리디를 써도 되는지 반례로 확인할 수 있습니다.',
  ],
  minutes: 16,
  prerequisites: '1장(시간 복잡도), 4장(스택과 큐)',
  Note,
  deep: {
    summary: '2억 번 불린 함수를 세어 보고, 반복문 순서만 바꿔 답이 달라지는 모습을 봅니다.',
    minutes: 13,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'recursion-basics',
      level: 'basic',
      frequent: true,
      question: '재귀 함수를 쓸 때 주의할 점은 무엇인가요?',
      answer: `더 부르지 않고 답을 돌려주는 멈추는 조건이 있어야 하고, 부를 때마다 그 조건에 가까워져야 합니다. 아니면 끝없이 불러 콜 스택이 넘칩니다.

조건이 맞아도 깊이가 문제입니다. 부를 때마다 스택을 쓰므로 공간이 깊이만큼 들고, 자바스크립트에서는 대략 만 겹 안팎이면 넘칩니다. 깊이를 짐작할 수 없으면 반복문이나 직접 만든 스택으로 바꿉니다. 또 같은 인자로 거듭 부르고 있지 않은지 보고, 그렇다면 결과를 적어 둡니다.`,
      keywords: [
        '멈추는 조건',
        '조건에 가까워지기',
        '콜 스택 깊이',
        '반복문으로 바꾸기',
        '같은 호출의 반복',
      ],
      followUps: ['memo-vs-tabulation'],
      sources: [MDN_RECURSION],
    },
    {
      id: 'what-is-dp',
      level: 'basic',
      frequent: true,
      question: '동적 계획법이란 무엇이고, 언제 쓸 수 있나요?',
      answer: `큰 문제를 작은 문제로 나누고, 작은 문제의 답을 한 번만 구해 저장해 두고 다시 쓰는 방법입니다. 계단 오르기를 단순 재귀로 풀면 같은 계산이 거듭되어 지수적으로 늘지만, 저장하면 서로 다른 작은 문제의 수만큼만 계산해 O(n)이 됩니다.

두 가지가 필요합니다. 같은 작은 문제가 겹쳐 나와야 하고, 작은 문제의 최적 답으로 큰 문제의 최적 답을 만들 수 있어야 합니다. 병합 정렬처럼 나눈 문제가 겹치지 않으면 저장해도 이득이 없고, 그것은 분할 정복이라고 부릅니다.`,
      keywords: [
        '작은 답을 저장해 재사용',
        '겹치는 부분 문제',
        '최적 부분 구조',
        '지수 → O(n)',
        '분할 정복과 구분',
      ],
      followUps: ['memo-vs-tabulation', 'greedy-vs-dp'],
      sources: [DP, USACO_DP],
    },
    {
      id: 'memo-vs-tabulation',
      level: 'practical',
      question: '메모이제이션과 타뷸레이션은 어떻게 다르고 무엇을 고르나요?',
      answer: `메모이제이션은 재귀로 큰 문제부터 내려가며 구한 답을 저장하고, 타뷸레이션은 작은 문제부터 반복문으로 표를 채웁니다.

메모이제이션은 점화식을 그대로 옮겨 쓰기 쉽고 필요한 문제만 풀지만, 깊으면 스택이 넘칩니다. 타뷸레이션은 스택 걱정이 없고, 바로 앞 몇 칸만 필요하면 나머지를 버려 메모리를 줄일 수 있지만 채우는 순서를 정해야 합니다. 식을 찾을 때는 메모이제이션으로 시작하고, 깊이나 메모리가 문제면 타뷸레이션으로 바꿉니다.`,
      keywords: ['위에서 vs 아래에서', '필요한 것만', '스택 넘침', '메모리 줄이기', '채우는 순서'],
      sources: [DP, USACO_DP],
    },
    {
      id: 'dp-formulate',
      level: 'practical',
      frequent: true,
      question: '동전 종류가 주어질 때 금액을 만드는 가장 적은 동전 수를 구해 보세요.',
      answer: `dp[i]를 "i원을 만드는 가장 적은 동전 수"로 정합니다. 마지막에 낸 동전이 c라면 그 전에 i - c원을 만들었으므로, dp[i]는 모든 동전 c에 대해 dp[i - c] + 1 가운데 가장 작은 값입니다. dp[0]은 0이고, 나머지는 만들 수 없다는 뜻으로 무한대로 둡니다. 작은 금액부터 채웁니다.

시간은 O(금액 × 동전 종류), 공간은 O(금액)입니다. 끝까지 무한대면 만들 수 없는 금액이므로 -1을 돌려줍니다. 큰 동전부터 내는 방법은 1, 3, 4원으로 6원을 만들 때 세 개를 내서, 정답인 3원 두 개를 놓칩니다.`,
      keywords: [
        '칸의 뜻을 문장으로',
        '마지막 한 걸음',
        'dp[0] = 0',
        'O(금액 × 종류)',
        '그리디 반례',
      ],
      followUps: ['greedy-vs-dp'],
      sources: [DP, USACO_DP],
    },
    {
      id: 'greedy-vs-dp',
      level: 'advanced',
      question: '그리디로 풀어도 되는지는 어떻게 판단하나요?',
      answer: `그리디는 매 순간 가장 좋아 보이는 것을 고르고 되돌아보지 않습니다. 빠르지만 그 선택이 전체 최적을 해치지 않는 문제에서만 맞습니다.

먼저 작은 예로 반례를 찾습니다. 나오면 동적 계획법을 씁니다. 나오지 않으면, 최적 답의 첫 선택을 그리디의 선택으로 바꿔도 나빠지지 않는다는 것을 보입니다. 회의실 배정에서 가장 빨리 끝나는 회의를 고르면, 어떤 최적 답의 첫 회의를 이것으로 바꿔도 뒤의 회의와 겹치지 않으므로 옳습니다. 증명이 어려우면 작은 입력에서 완전 탐색의 답과 견줘 봅니다.`,
      keywords: ['되돌아보지 않음', '반례 찾기', '교환 논증', '회의실 배정', '완전 탐색과 대조'],
      sources: [USACO_GREEDY, DP],
    },
    {
      id: 'memo-in-practice',
      level: 'advanced',
      question: '함수 결과를 저장해 두는 방식을 실무에 쓸 때 무엇을 조심해야 하나요?',
      answer: `같은 입력에 늘 같은 답을 내는 함수여야 합니다. 시각, DB, 바깥 상태를 읽으면 옛 답을 계속 주게 되므로 만료 시간이나 지우는 규칙이 필요합니다. 열쇠에는 결과를 바꾸는 인자를 모두 넣습니다. 사용자 id를 빠뜨리면 남의 정보가 나갈 수 있습니다.

저장하는 양에도 한도를 둡니다. 계속 쌓이면 메모리 누수가 되므로 LRU 같은 방법으로 버립니다. 저장한 객체를 받은 쪽에서 고치면 다음에 꺼낸 값도 바뀌므로 고치지 않게 합니다. 계산이 싸거나 같은 입력이 드물면 저장하지 않는 편이 빠릅니다.`,
      keywords: [
        '순수 함수',
        '열쇠에 모든 인자',
        '만료와 무효화',
        '크기 한도(LRU)',
        '저장한 객체 수정 금지',
      ],
      sources: [DP],
    },
  ],
};
