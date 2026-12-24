import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '노선도를 적는다: 그래프',
      rows: [
        [{ id: 'g', title: '역과 선', tag: '정점, 간선', tone: 'link' }],
        [
          {
            id: 'adj',
            title: '역마다 옆 역을 적는다',
            tag: '인접 리스트',
            text: '빽빽하면 인접 행렬',
          },
        ],
      ],
    },
    { title: '무엇을 묻나', rows: [[{ id: 'q1', title: '가장 짧은 길인가?', ask: true }]] },
    {
      title: '탐색을 고른다',
      rows: [
        [
          { id: 'dfs', title: '끝까지 갔다 돌아온다', tag: 'DFS', text: '스택, 재귀' },
          { id: 'q2', title: '선의 값이 같나?', ask: true },
        ],
        [
          { id: 'bfs', title: '한 정거장씩 넓힌다', tag: 'BFS', text: '큐', tone: 'link' },
          { id: 'q3', title: '음수가 있나?', ask: true },
        ],
        [
          { id: 'dij', title: '가까운 곳부터 확정', tag: '다익스트라', text: '우선순위 큐' },
          { id: 'bel', title: '거듭 고친다', tag: '벨만-포드', tone: 'accent' },
        ],
      ],
    },
    {
      title: 'BFS가 도는 모습',
      apart: true,
      rows: [
        [{ id: 'b1', title: '시작 역을 줄에 세운다', tag: '큐' }],
        [{ id: 'b2', title: '앞에서 하나 꺼낸다', text: '가장 가까운 역' }],
        [{ id: 'b3', title: '안 가 본 옆 역인가?', tag: '방문 표시', ask: true }],
        [
          { id: 'b5', title: '건너뛴다', text: '순환선을 막는다' },
          {
            id: 'b4',
            title: '표시하고 넣는다',
            tag: '거리 + 1',
            text: '넣을 때 표시',
            tone: 'accent',
          },
        ],
      ],
    },
    {
      title: '먼저 할 일의 순서: 위상 정렬',
      apart: true,
      rows: [
        [
          { id: 't1', title: '먼저 할 것이 없는 일' },
          { id: 't2', title: '기다리는 수를 줄인다' },
          { id: 't3', title: '남은 일이 있나', tag: '순환', tone: 'accent' },
        ],
      ],
    },
  ],
  edges: [
    { from: 'g', to: 'adj' },
    { from: 'adj', to: 'q1' },
    { from: 'q1', to: 'dfs', label: '아니다' },
    { from: 'q1', to: 'q2', label: '그렇다' },
    { from: 'q2', to: 'bfs', label: '같다' },
    { from: 'q2', to: 'q3', label: '다르다' },
    { from: 'q3', to: 'dij', label: '없다' },
    { from: 'q3', to: 'bel', label: '있다' },
    { from: 'b1', to: 'b2' },
    { from: 'b2', to: 'b3' },
    { from: 'b3', to: 'b5', label: '가 봤다' },
    { from: 'b3', to: 'b4', label: '처음이다' },
    { from: 'b4', to: 'b2', label: '큐가 빌 때까지', back: true },
    { from: 't1', to: 't2' },
    { from: 't2', to: 't3' },
  ],
};

const APART: IStage[] = [
  {
    title: '함께 알아 둘 것',
    rows: [
      {
        parts: [
          { title: '목적지 쪽부터', tag: 'A*', text: '남은 거리를 어림' },
          { title: '같은 무리인가', tag: '유니온 파인드', text: '대표 역' },
          { title: '미로와 섬', tag: '격자도 그래프' },
        ],
      },
    ],
  },
  {
    title: '걸리는 시간',
    rows: [
      {
        parts: [
          { title: 'BFS와 DFS', tag: 'O(정점 + 간선)' },
          { title: '다익스트라', tag: 'O((정점 + 간선) log 정점)' },
        ],
      },
    ],
  },
  {
    title: '노선이 아주 길 때',
    rows: [
      {
        parts: [
          { title: '쪽지 쌓을 자리가 정해져 있다', tag: '콜 스택', text: '재귀가 깊으면 무너진다' },
          { title: '내가 만든 배열에 쌓는다', tag: '직접 만든 스택', tone: 'accent' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
