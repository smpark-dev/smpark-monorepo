import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const ANALYSIS = {
  title: 'Princeton Algorithms — Analysis of Algorithms',
  url: 'https://algs4.cs.princeton.edu/14analysis/',
};
const PYTHON_COMPLEXITY = {
  title: 'Python Wiki — TimeComplexity',
  url: 'https://wiki.python.org/moin/TimeComplexity',
};
const AMORTIZED = {
  title: 'Wikipedia — Amortized analysis',
  url: 'https://en.wikipedia.org/wiki/Amortized_analysis',
};

export const timeComplexity: Chapter = {
  slug: 'time-complexity',
  order: 1,
  title: '시간 복잡도 — 시험지 더미에서 한 장 찾기',
  summary: '빅오 표기법, 코드를 보고 재는 법, 최악과 평균, 분할 상환, 공간 복잡도',
  importance: 'core',
  goals: [
    '코드를 보고 시간 복잡도와 공간 복잡도를 말할 수 있습니다.',
    'O(1)부터 O(2ⁿ)까지 실제로 얼마나 차이 나는지 설명할 수 있습니다.',
    '데이터 크기를 보고 쓸 수 있는 방법을 좁힐 수 있습니다.',
  ],
  minutes: 15,
  prerequisites: '없음. 반복문을 읽을 수 있으면 됩니다.',
  Note,
  deep: {
    summary:
      '데이터를 10배씩 늘리며 직접 재 보고, 빅오가 버린 숫자가 언제 말을 뒤집는지, 한 줄에 숨은 반복문을 찾습니다.',
    minutes: 11,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'what-is-big-o',
      level: 'basic',
      frequent: true,
      must: true,
      question: '시간 복잡도와 빅오 표기법은 무엇인가요?',
      answer: `시간 복잡도는 입력 크기 n이 커질 때 연산 횟수가 어떤 모양으로 늘어나는지를 나타냅니다. 실제 걸린 시간은 컴퓨터와 데이터에 따라 달라지므로 횟수로 견줍니다.

빅오 표기법은 그중 가장 빨리 커지는 항만 남기고 상수 배를 버려 적는 방법입니다. 예를 들어 3n² + 50n은 O(n²)입니다. n이 크면 작은 항은 거의 영향을 주지 않고, 상수 배는 하드웨어에 따라 달라지는 차이이기 때문입니다. 보통 최악의 경우를 기준으로 말합니다.`,
      keywords: ['입력이 늘 때의 증가 모양', '가장 큰 항만', '상수 버리기', '보통 최악 기준'],
      followUps: ['constant-ignored', 'amortized-o1'],
      sources: [ANALYSIS],
    },
    {
      id: 'worst-vs-average',
      level: 'basic',
      question: '최악의 경우와 평균의 경우를 왜 나눠서 말하나요?',
      answer: `같은 코드도 데이터에 따라 횟수가 달라지기 때문입니다. 섞인 배열에서 값을 찾으면 맨 앞에 있을 때는 한 번, 없을 때는 n번입니다.

최악은 아무리 나빠도 이 안에 끝난다는 보장이라 기본으로 씁니다. 다만 최악이 매우 드문 경우에는 평균도 함께 봐야 실제에 가깝습니다. 해시 테이블 조회는 평균 O(1)이지만 충돌이 몰리면 O(n)이고, 퀵 정렬은 평균 O(n log n)이지만 최악은 O(n²)입니다. 그래서 둘이 다르면 함께 말합니다.`,
      keywords: ['데이터에 따라 다름', '최악은 보장', '해시 O(1)/O(n)', '퀵 정렬'],
      sources: [ANALYSIS, PYTHON_COMPLEXITY],
    },
    {
      id: 'hidden-loop',
      level: 'practical',
      frequent: true,
      question: '반복문이 하나뿐인데 O(n²)일 수 있나요? 예를 들어 설명해 주세요.',
      answer: `네. 반복문 안에서 부르는 메서드가 안에서 다시 전체를 돌 수 있습니다. 배열을 돌면서 result.includes(x)로 중복을 확인하면, includes가 매번 처음부터 훑으므로 O(n²)입니다. 배열의 앞에서 빼는 shift, 매번 전체를 베끼는 [...result, x]도 같습니다.

중복 확인은 Set을 쓰면 평균 O(1)이라 전체가 O(n)이 됩니다. 대신 Set을 담을 메모리가 O(n)만큼 듭니다. 실무에서는 반복문 안에서 DB나 API를 부르는 것도 숨은 비용이므로, 한 번에 묶어 가져오도록 바꿉니다.`,
      keywords: [
        'includes·indexOf',
        'shift·펼치기',
        'Set으로 O(n)',
        '메모리와 맞바꿈',
        '반복문 안의 DB 조회',
      ],
      sources: [PYTHON_COMPLEXITY],
    },
    {
      id: 'choose-by-n',
      level: 'practical',
      question: '코딩 테스트에서 입력 크기를 보고 어떻게 방법을 고르나요?',
      answer: `1초에 대략 1억 번 정도의 단순 연산을 한다고 어림하고, n을 넣어 봅니다. n이 20 안팎이면 모든 경우를 해 보는 O(2ⁿ)도 되고, 수천이면 O(n²), 수십만이면 O(n log n)이나 O(n), 그보다 크면 O(n)이나 O(log n)이 필요합니다.

그래서 n이 10만인데 이중 반복이 떠올랐다면 정렬, 해시 테이블, 이진 탐색, 투 포인터처럼 반복 하나를 없앨 방법을 찾습니다. 언어와 연산 종류에 따라 실제 속도는 몇 배씩 다르므로 어림으로만 씁니다.`,
      keywords: [
        '1초에 약 1억 번',
        'n = 수천이면 O(n²)',
        'n = 10만이면 O(n log n)',
        '반복 하나 없애기',
      ],
      sources: [ANALYSIS],
    },
    {
      id: 'amortized-o1',
      level: 'advanced',
      question: '동적 배열의 끝에 추가하는 일이 가끔 O(n)인데 왜 O(1)이라고 하나요?',
      answer: `자리가 꽉 찬 순간에는 더 큰 공간으로 모두 옮기므로 그 한 번은 O(n)입니다. 하지만 크기를 두 배처럼 비례해서 늘리면 옮기는 일이 점점 드물어집니다. n개를 넣는 동안 옮긴 횟수를 모두 더해도 2n보다 작아서, 한 번당 비용은 상수입니다. 이것을 분할 상환 O(1)이라고 합니다.

확률에 기대는 평균과 달리, 어떤 데이터가 와도 전체 합이 보장됩니다. 매번 한 칸씩만 늘리면 합이 n²에 비례하므로 이 성질은 비례해서 늘릴 때만 성립합니다. 한 번의 지연도 문제가 되는 곳에서는 미리 용량을 잡아 둡니다.`,
      keywords: [
        '가끔 전체 이동',
        '비례해서 늘리기',
        '합이 2n보다 작다',
        '평균과 다름',
        '미리 용량 잡기',
      ],
      sources: [AMORTIZED, ANALYSIS],
    },
    {
      id: 'constant-ignored',
      level: 'advanced',
      question: '빅오가 더 좋은데 실제로는 더 느린 경우가 있나요?',
      answer: `있습니다. 빅오는 n이 충분히 클 때의 모양만 말하고 버린 상수는 알려 주지 않습니다. 데이터가 적으면 상수가 작은 O(n²)이 O(n log n)보다 빠를 수 있어서, 실제 정렬 라이브러리는 작은 구간에 삽입 정렬을 섞어 씁니다.

메모리를 읽는 방식도 영향을 줍니다. 배열과 연결 리스트를 훑는 일은 둘 다 O(n)이지만, 이어진 메모리를 쓰는 배열이 캐시 덕분에 훨씬 빠릅니다. 네트워크나 디스크를 오가는 O(n)은 메모리 안의 O(n²)보다 느릴 수도 있습니다. 그래서 빅오로 방향을 정하고, 실제 데이터로 재서 확인합니다.`,
      keywords: [
        '상수와 작은 n',
        '삽입 정렬 섞기',
        '캐시와 지역성',
        '네트워크 왕복',
        '실제로 재기',
      ],
      sources: [ANALYSIS],
    },
  ],
};
