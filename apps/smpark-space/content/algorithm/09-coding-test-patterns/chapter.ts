import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const TWO = {
  title: 'USACO Guide — Two Pointers',
  url: 'https://usaco.guide/silver/two-pointers',
};
const PREFIX = {
  title: 'USACO Guide — Introduction to Prefix Sums',
  url: 'https://usaco.guide/silver/prefix-sums',
};
const COMPLETE = {
  title: 'USACO Guide — Complete Search with Recursion',
  url: 'https://usaco.guide/bronze/complete-rec',
};
const MDN_MAP = {
  title: 'MDN — Map',
  url: 'https://developer.mozilla.org/ko/docs/Web/JavaScript/Reference/Global_Objects/Map',
};

export const codingTestPatterns: Chapter = {
  slug: 'coding-test-patterns',
  order: 9,
  title: '코딩 테스트 유형 — 수리공의 공구함',
  summary:
    '백트래킹, 투 포인터, 슬라이딩 윈도, 누적 합, 문제의 말투로 유형 고르기, 라이브 코딩 요령',
  importance: 'frequent',
  goals: [
    '문제의 표현과 입력 크기로 알맞은 방법을 고를 수 있습니다.',
    '투 포인터와 슬라이딩 윈도를 쓸 수 있는 조건을 설명할 수 있습니다.',
    '라이브 코딩에서 생각을 순서대로 말할 수 있습니다.',
  ],
  minutes: 17,
  prerequisites: '1장부터 8장까지. 급하면 1장, 3장, 7장만 먼저 읽어도 됩니다.',
  Note,
  deep: {
    summary:
      '공구마다 쓰기 전과 후를 재고, 조건이 안 맞는 곳에 썼을 때 조용히 틀리는 모습을 봅니다.',
    minutes: 14,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'two-sum',
      level: 'basic',
      frequent: true,
      question: '배열에서 더해 목표가 되는 두 수를 찾는 방법을 말해 주세요.',
      answer: `모든 짝을 보면 O(n²)입니다. 해시 테이블을 쓰면 한 번에 됩니다. 배열을 돌면서 "목표에서 지금 수를 뺀 값"이 이미 나왔는지 확인하고, 없으면 지금 수와 위치를 넣습니다. 시간 O(n), 공간 O(n)입니다.

배열이 정렬되어 있으면 투 포인터로 양 끝에서 좁혀 O(n), 추가 공간 O(1)에 풉니다. 정렬되어 있지 않은데 메모리를 아껴야 하면 정렬 후 투 포인터로 O(n log n)이며, 원래 위치가 필요하면 위치를 함께 정렬합니다. 같은 수를 두 번 쓰지 않도록 확인한 다음에 넣는 순서가 중요합니다.`,
      keywords: [
        '모든 짝 O(n²)',
        '해시로 O(n)',
        '정렬되어 있으면 투 포인터',
        '확인한 다음에 넣기',
        '시간과 공간 맞바꿈',
      ],
      followUps: ['why-two-pointers'],
      sources: [TWO, MDN_MAP],
    },
    {
      id: 'live-coding',
      level: 'basic',
      question: '라이브 코딩에서 문제를 받으면 어떤 순서로 풀어 가나요?',
      answer: `먼저 입력의 크기와 범위, 빈 입력, 중복, 답이 여럿일 때를 되묻고, 작은 예로 이해가 맞는지 확인합니다. 그다음 가장 단순한 방법과 복잡도를 말하고, 어디서 같은 일을 되풀이하는지 찾아 더 나은 방법을 제안합니다. 상대가 동의하면 코드를 씁니다.

쓰는 동안 무엇을 왜 하는지 말하고, 다 쓰면 작은 예를 한 줄씩 따라가 봅니다. 비었을 때, 하나일 때, 모두 같을 때를 넣어 확인하고 시간과 공간 복잡도로 마무리합니다. 막히면 조용히 있기보다 무엇이 막혔는지 말하는 편이 도움을 받기 쉽습니다.`,
      keywords: [
        '되묻기',
        '작은 예로 확인',
        '단순한 방법부터',
        '생각을 말로',
        '경계값 확인·복잡도',
      ],
      sources: [COMPLETE],
    },
    {
      id: 'sliding-window-use',
      level: 'practical',
      frequent: true,
      question: '겹치는 글자가 없는 가장 긴 부분 문자열을 구해 보세요.',
      answer: `슬라이딩 윈도를 씁니다. 오른쪽 끝을 한 글자씩 늘리면서 글자마다 마지막으로 나온 위치를 Map에 적습니다. 새 글자가 지금 창 안에 이미 있으면 왼쪽 끝을 그 글자의 다음 위치로 옮기고, 매번 창의 길이로 최댓값을 고칩니다.

왼쪽과 오른쪽이 앞으로만 움직이므로 O(n)입니다. 마지막 위치가 지금 창보다 왼쪽이면 무시해야 합니다. 이 확인을 빠뜨리면 abba 같은 입력에서 왼쪽 끝이 뒤로 돌아가 틀립니다.`,
      keywords: [
        '오른쪽을 늘리고 왼쪽을 옮김',
        '마지막 위치 Map',
        'O(n)',
        '창 밖의 위치는 무시',
        'abba 반례',
      ],
      followUps: ['why-two-pointers'],
      sources: [TWO],
    },
    {
      id: 'backtracking-basics',
      level: 'practical',
      question: '백트래킹은 완전 탐색과 어떻게 다른가요?',
      answer: `완전 탐색은 모든 경우를 끝까지 만들어 보고, 백트래킹은 하나씩 고르며 나아가다가 답이 될 수 없다고 확인되면 더 들어가지 않고 돌아옵니다. 고르기, 다음으로 가기, 되돌리기를 재귀로 되풀이합니다.

최악의 경우는 여전히 지수적이지만 가지치기를 잘하면 실제로 보는 경우가 크게 줄어듭니다. 고른 것을 담은 배열을 함께 쓰므로 돌아올 때 꼭 되돌리고, 답으로 저장할 때는 베껴 담습니다. 조합, 순열, N-Queen, 스도쿠처럼 n이 작고 조건이 있는 문제에 씁니다.`,
      keywords: [
        '고르기·가기·되돌리기',
        '가지치기',
        '최악은 여전히 지수',
        '베껴서 저장',
        'n이 작을 때',
      ],
      sources: [COMPLETE],
    },
    {
      id: 'why-two-pointers',
      level: 'advanced',
      question: '투 포인터는 왜 답을 놓치지 않나요? 언제 쓸 수 없나요?',
      answer: `정렬된 배열에서 두 끝의 합이 목표보다 크면, 오른쪽 수는 남은 수 가운데 가장 작은 왼쪽 수와 더해도 넘칩니다. 그러니 오른쪽 수가 들어간 모든 짝은 답이 될 수 없어 버려도 됩니다. 작을 때는 반대로 왼쪽 수를 버립니다. 한 번에 후보 하나를 확실히 없애므로 n번 안에 끝납니다.

이 논리는 포인터를 움직일 때 값이 한 방향으로만 변해야 성립합니다. 정렬되지 않은 배열이나, 음수가 섞인 배열의 구간 합에서는 어느 쪽을 버려도 되는지 알 수 없습니다. 그때는 해시 테이블이나 누적 합을 씁니다.`,
      keywords: [
        '버려도 되는 까닭',
        '한 방향으로만 변함',
        '정렬 필요',
        '음수 섞인 구간 합은 안 됨',
      ],
      followUps: ['subarray-sum-k'],
      sources: [TWO],
    },
    {
      id: 'subarray-sum-k',
      level: 'advanced',
      frequent: true,
      question: '음수가 섞인 배열에서 합이 k인 이어진 구간의 개수를 구해 보세요.',
      answer: `누적 합과 해시 테이블을 함께 씁니다. 구간의 합은 두 누적 합의 차이이므로, 지금까지의 누적 합이 S일 때 이전에 S - k였던 횟수만큼 여기서 끝나는 구간이 있습니다. 배열을 돌며 S를 고치고, Map에서 S - k의 횟수를 답에 더한 뒤 S의 횟수를 하나 늘립니다.

처음에 합 0이 한 번 나왔다고 넣어 두어야 맨 앞에서 시작하는 구간을 셉니다. 답에 더하는 일을 먼저 하고 기록을 나중에 해야 k가 0일 때 빈 구간을 세지 않습니다. 시간과 공간 모두 O(n)입니다. 음수가 있어 창을 줄이고 늘리는 방향을 정할 수 없으므로 슬라이딩 윈도는 쓰지 못합니다.`,
      keywords: ['누적 합의 차이', 'S - k의 횟수', '초기값 {0: 1}', '더한 다음 기록', 'O(n)'],
      sources: [PREFIX, MDN_MAP],
    },
  ],
};
