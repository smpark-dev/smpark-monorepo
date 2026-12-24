import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '무엇을 하고 싶나',
      rows: [
        [{ id: 'q1', title: '맨 위만 필요한가?', tag: '가장 작은 것 거듭 꺼내기', ask: true }],
      ],
    },
    {
      title: '모양을 고른다: 트리',
      rows: [
        [
          { id: 'heap', title: '위아래만 지킨다', tag: '힙', text: '배열로 만든다', tone: 'link' },
          { id: 'q2', title: '앞글자로 찾나?', ask: true },
        ],
        [
          { id: 'trie', title: '글자마다 내려간다', tag: '트라이', text: 'O(글자 수)' },
          { id: 'bst', title: '크기로 좌우를 가른다', tag: '이진 탐색 트리', text: '높이만큼' },
        ],
      ],
    },
    {
      title: '높이를 지킨다',
      rows: [
        [
          {
            id: 'q3',
            title: '한 줄로 늘어졌나?',
            tag: '차례로 커지는 값',
            text: 'O(n)이 된다',
            ask: true,
          },
        ],
        [
          {
            id: 'rot',
            title: '회전해 다시 고른다',
            tag: '균형 이진 탐색 트리',
            text: '레드-블랙 트리',
            tone: 'accent',
          },
          { id: 'ok', title: '그대로 쓴다', tag: 'O(log n)', tone: 'link' },
        ],
      ],
    },
    {
      title: '힙에 넣고 빼기',
      apart: true,
      rows: [
        [
          { id: 'h1', title: '끝에 붙인다', tag: '넣기' },
          { id: 'h2', title: '부모와 바꾸며 위로', tag: 'O(log n)' },
        ],
        [
          { id: 'h3', title: '맨 위를 꺼낸다', tag: '빼기' },
          { id: 'h4', title: '끝 값을 올려 아래로', tag: 'O(log n)', tone: 'accent' },
        ],
      ],
    },
  ],
  edges: [
    { from: 'q1', to: 'heap', label: '그렇다' },
    { from: 'q1', to: 'q2', label: '아니다' },
    { from: 'q2', to: 'trie', label: '그렇다' },
    { from: 'q2', to: 'bst', label: '아니다' },
    { from: 'bst', to: 'q3' },
    { from: 'q3', to: 'rot', label: '그렇다' },
    { from: 'q3', to: 'ok', label: '아니다' },
    { from: 'h1', to: 'h2' },
    { from: 'h3', to: 'h4' },
  ],
};

const APART: IStage[] = [
  {
    title: '나를 언제 보나: 순회',
    rows: [
      {
        parts: [
          { title: '나부터', tag: '전위 순회', text: '구조 베끼기' },
          { title: '가운데', tag: '중위 순회', text: '정렬된 순서', tone: 'accent' },
        ],
      },
      {
        parts: [
          { title: '나중에', tag: '후위 순회', text: '폴더 크기' },
          { title: '한 층씩', tag: '레벨 순회', text: '큐' },
        ],
      },
    ],
  },
  {
    title: '트리의 이름',
    rows: [
      {
        parts: [
          { title: '맨 위', tag: '루트' },
          { title: '이어진 칸', tag: '노드', text: '부모와 자식' },
          { title: '맨 끝', tag: '리프' },
        ],
      },
    ],
  },
  {
    title: '디스크에 둔다면',
    rows: [
      {
        parts: [
          { title: '가지를 수백 갈래로', tag: 'B-트리', text: '서너 층이면 끝난다' },
          { title: '맨 아래층을 옆으로 잇는다', tag: 'B+트리', text: '범위 검색' },
        ],
      },
    ],
  },
  {
    title: '힙이 쓰이는 곳',
    rows: [
      {
        parts: [
          { title: '급한 것부터', tag: '우선순위 큐' },
          { title: '상위 K개', tag: '크기 K인 최소 힙', text: '꼴찌와 견준다', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '힙을 배열로 짤 때',
    rows: [
      {
        parts: [
          { title: '맨 끝에 붙이고', tag: '올라간다', text: '부모보다 작으면' },
          {
            title: '맨 끝을 맨 위로 옮기고',
            tag: '내려간다',
            text: '더 작은 자식과',
            tone: 'accent',
          },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
