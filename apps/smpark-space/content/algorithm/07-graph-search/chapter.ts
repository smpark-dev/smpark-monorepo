import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const GRAPHS = {
  title: 'Princeton Algorithms — Undirected Graphs',
  url: 'https://algs4.cs.princeton.edu/41graph/',
};
const BFS = {
  title: 'cp-algorithms — Breadth-first search',
  url: 'https://cp-algorithms.com/graph/breadth-first-search.html',
};
const DFS = {
  title: 'cp-algorithms — Depth First Search',
  url: 'https://cp-algorithms.com/graph/depth-first-search.html',
};
const DIJKSTRA = {
  title: 'cp-algorithms — Dijkstra Algorithm',
  url: 'https://cp-algorithms.com/graph/dijkstra.html',
};
const SHORTEST = {
  title: 'Princeton Algorithms — Shortest Paths',
  url: 'https://algs4.cs.princeton.edu/44sp/',
};
const TOPO = {
  title: 'cp-algorithms — Topological Sorting',
  url: 'https://cp-algorithms.com/graph/topological-sort.html',
};
const DSU = {
  title: 'cp-algorithms — Disjoint Set Union',
  url: 'https://cp-algorithms.com/data_structures/disjoint_set_union.html',
};

export const graphSearch: Chapter = {
  slug: 'graph-search',
  order: 7,
  title: '그래프 탐색 — 지하철 노선도에서 길 찾기',
  summary: '그래프를 담는 방법, BFS와 DFS, 다익스트라, 위상 정렬, 유니온 파인드',
  importance: 'frequent',
  goals: [
    'BFS와 DFS의 차이와 각각이 맞는 문제를 말할 수 있습니다.',
    '최단 거리 문제에서 BFS와 다익스트라 가운데 고를 수 있습니다.',
    '순환이 있는지 찾는 방법을 설명할 수 있습니다.',
  ],
  minutes: 18,
  prerequisites: '4장(스택과 큐), 6장(트리와 힙)',
  Note,
  deep: {
    summary:
      '백만 칸 격자와 역 1만 개로, 표시 한 줄을 빠뜨렸을 때와 A*가 얼마나 덜 보는지를 셉니다.',
    minutes: 14,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'bfs-vs-dfs',
      level: 'basic',
      frequent: true,
      must: true,
      question: 'BFS와 DFS의 차이와 쓰이는 곳을 설명해 주세요.',
      answer: `BFS는 큐를 써서 시작점에서 가까운 정점부터 차례로 보고, DFS는 스택이나 재귀로 한 길을 끝까지 간 뒤 돌아와 다른 길로 갑니다. 인접 리스트라면 둘 다 O(정점 + 간선)입니다.

BFS는 간선의 값이 모두 같을 때 최단 거리를 보장하므로 "최소 몇 번에" 같은 문제에 씁니다. DFS는 순환 찾기, 위상 정렬, 모든 경로 살피기에 씁니다. 이어진 덩어리 세기는 둘 다 됩니다. 메모리는 옆으로 넓은 그래프에서는 BFS가, 깊은 그래프에서는 DFS가 많이 씁니다.`,
      keywords: [
        '큐 vs 스택·재귀',
        '가까운 곳부터 vs 깊이',
        '최단 거리는 BFS',
        '순환은 DFS',
        'O(정점 + 간선)',
      ],
      followUps: ['bfs-visited-timing', 'bfs-vs-dijkstra'],
      sources: [BFS, DFS],
    },
    {
      id: 'graph-representation',
      level: 'basic',
      question: '그래프를 인접 리스트와 인접 행렬로 나타내는 방법은 어떻게 다른가요?',
      answer: `인접 리스트는 정점마다 이웃 목록을 저장합니다. 메모리가 O(정점 + 간선)이고 이웃을 도는 일이 빨라, 간선이 적은 대부분의 그래프에 씁니다.

인접 행렬은 정점의 모든 짝을 표로 만들어 이어졌는지 적습니다. 두 정점이 이어졌는지를 O(1)에 알지만 메모리가 O(정점²)이고, 이웃을 돌려면 한 줄을 모두 봐야 합니다. 간선이 아주 많거나 정점이 수백 개 정도일 때, 모든 짝의 거리를 구할 때 씁니다.`,
      keywords: [
        '이웃 목록',
        'O(V + E) 메모리',
        '표 O(V²)',
        '연결 확인 O(1)',
        '대부분 희소 그래프',
      ],
      sources: [GRAPHS],
    },
    {
      id: 'bfs-visited-timing',
      level: 'practical',
      question: 'BFS가 시간 초과가 납니다. 방문 표시를 언제 해야 하나요?',
      answer: `큐에 넣을 때 해야 합니다. 꺼낼 때 표시하면, 아직 꺼내지 않은 정점을 여러 이웃이 거듭 넣어 큐가 크게 불어납니다. 격자에서는 한 칸을 최대 네 방향에서 넣을 수 있고, 이것이 층마다 겹치며 커집니다.

그다음으로 배열의 shift로 앞에서 빼고 있는지 봅니다. 뒤를 당기는 비용이 들어 큰 큐에서 느려지므로, 읽을 위치만 옮기거나 덱을 씁니다. 방문 여부를 배열의 includes로 확인하는 것도 O(n)이라 Set이나 방문 배열로 바꿉니다.`,
      keywords: ['넣을 때 표시', '중복으로 큐가 불어남', 'shift 대신 위치', 'includes 대신 Set'],
      sources: [BFS],
    },
    {
      id: 'bfs-vs-dijkstra',
      level: 'practical',
      frequent: true,
      question: '최단 거리를 구할 때 BFS와 다익스트라는 어떻게 골라 쓰나요?',
      answer: `모든 간선의 값이 같으면 BFS가 가장 간단하고 O(V + E)입니다. 값이 다르면 간선 수가 적은 길이 가장 싼 길이 아닐 수 있어 다익스트라를 씁니다. 우선순위 큐에서 지금까지 가장 가까운 정점을 꺼내 확정하고, 그 이웃의 거리를 줄여 나갑니다. 힙을 쓰면 O((V + E) log V)입니다.

값이 음수인 간선이 있으면 확정한 거리가 나중에 더 줄 수 있어 다익스트라는 틀립니다. 벨만-포드를 쓰고, 돌수록 값이 줄어드는 음수 순환도 함께 찾습니다. 목적지가 하나이고 남은 거리를 어림할 수 있으면 A*로 살피는 범위를 줄입니다.`,
      keywords: ['값이 같으면 BFS', '다르면 다익스트라', '우선순위 큐', '음수면 벨만-포드', 'A*'],
      sources: [DIJKSTRA, SHORTEST, BFS],
    },
    {
      id: 'detect-cycle',
      level: 'practical',
      question: '모듈 사이의 순환 의존은 어떻게 찾아내나요?',
      answer: `모듈을 정점, 불러오기를 방향 간선으로 보고 순환을 찾습니다. DFS로 하면 정점을 아직 안 봄, 보는 중, 다 봄 세 가지로 표시합니다. 보는 중인 정점을 다시 만나면 순환입니다. 단순히 방문했는지만 보면, 두 길이 한곳에서 만나는 정상적인 경우를 순환으로 잘못 봅니다.

위상 정렬로도 찾습니다. 먼저 할 일이 없는 정점부터 빼 나가다가, 뺄 것이 없는데 정점이 남으면 그 안에 순환이 있습니다. 찾은 순환은 함께 쓰는 부분을 제3의 모듈로 옮겨 끊습니다.`,
      keywords: [
        '방향 그래프',
        '안 봄·보는 중·다 봄',
        '보는 중을 다시 만나면 순환',
        '위상 정렬로 남는 정점',
        '공통 부분 분리',
      ],
      sources: [DFS, TOPO],
    },
    {
      id: 'union-find',
      level: 'advanced',
      question: '유니온 파인드는 무엇이고, 왜 빠른가요?',
      answer: `여러 원소를 겹치지 않는 무리로 관리하며, 두 원소가 같은 무리인지 묻고 두 무리를 합치는 자료구조입니다. 원소마다 부모를 가리키게 하고, 맨 위의 대표가 같으면 같은 무리로 봅니다.

그대로 두면 한 줄로 길어질 수 있어 두 가지를 합니다. 대표를 찾으며 지나온 원소를 대표에 바로 붙이는 경로 압축과, 작은 무리를 큰 무리 아래에 붙이는 방법입니다. 함께 쓰면 연산 하나가 분할 상환으로 사실상 상수입니다. 크루스칼의 최소 신장 트리나 간선이 계속 더해지는 연결 확인에 쓰고, 이은 것을 끊는 일에는 맞지 않습니다.`,
      keywords: ['대표로 무리 구분', '경로 압축', '작은 것을 큰 것에', '사실상 상수', '크루스칼'],
      sources: [DSU],
    },
  ],
};
