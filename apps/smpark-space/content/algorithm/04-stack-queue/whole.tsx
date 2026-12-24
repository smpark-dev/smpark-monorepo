import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    { title: '할 일이 쌓인다', rows: [[{ id: 'q1', title: '무엇을 먼저 꺼내나?', ask: true }]] },
    {
      title: '순서를 정한다',
      rows: [
        [
          { id: 'st', title: '나중 것부터', tag: '스택', text: 'LIFO', tone: 'link' },
          { id: 'rest', title: '온 순서대로인가?', ask: true },
        ],
        [
          { id: 'qu', title: '먼저 온 것부터', tag: '큐', text: 'FIFO', tone: 'link' },
          {
            id: 'pq',
            title: '급한 것부터',
            tag: '우선순위 큐',
            text: '힙, O(log n)',
            tone: 'accent',
          },
        ],
      ],
    },
    {
      title: '큐를 배열로 만들 때',
      rows: [
        [
          {
            id: 'sh',
            title: '앞에서 빼면 모두 당긴다',
            tag: 'shift',
            text: 'O(n)',
            tone: 'accent',
          },
        ],
        [
          { id: 'idx', title: '읽은 위치만 옮긴다', tag: 'head', text: '한 번 쓰는 탐색' },
          {
            id: 'ring',
            title: '끝을 처음과 잇는다',
            tag: '원형 큐',
            text: '오래 쓰는 줄',
            tone: 'link',
          },
        ],
      ],
    },
    {
      title: '괄호 검사',
      apart: true,
      rows: [
        [
          { id: 'p1', title: '여는 괄호는 쌓는다', tag: 'push' },
          { id: 'p2', title: '닫는 괄호면 꺼내 짝을 본다', tag: 'pop' },
          { id: 'p3', title: '끝에 비어 있나', tag: '빈 스택', tone: 'accent' },
        ],
      ],
    },
    {
      title: '스택 두 개로 큐',
      apart: true,
      rows: [
        [
          { id: 's1', title: '넣는 더미', tag: '스택 1' },
          { id: 's2', title: '비었을 때만 옮긴다', tag: '순서가 뒤집힌다' },
          { id: 's3', title: '꺼내는 더미', tag: '스택 2', text: '분할 상환 O(1)', tone: 'accent' },
        ],
      ],
    },
  ],
  edges: [
    { from: 'q1', to: 'st', label: '방금 넣은 것' },
    { from: 'q1', to: 'rest', label: '다른 순서' },
    { from: 'rest', to: 'qu', label: '그렇다' },
    { from: 'rest', to: 'pq', label: '아니다' },
    { from: 'qu', to: 'sh' },
    { from: 'sh', to: 'idx' },
    { from: 'sh', to: 'ring' },
    { from: 'p1', to: 'p2' },
    { from: 'p2', to: 'p3' },
    { from: 's1', to: 's2' },
    { from: 's2', to: 's3' },
  ],
};

const APART: IStage[] = [
  {
    title: '스택이 쓰이는 곳',
    rows: [
      {
        parts: [
          { title: '함수 부르기', tag: '콜 스택' },
          { title: '실행 취소', tag: '스택 두 개' },
          { title: '깊이 파기', tag: 'DFS' },
        ],
      },
    ],
  },
  {
    title: '큐가 쓰이는 곳',
    rows: [
      {
        parts: [
          { title: '기다리는 일', tag: '태스크 큐' },
          { title: '서버 사이', tag: '메시지 큐' },
          { title: '가까운 곳부터', tag: 'BFS' },
        ],
      },
    ],
  },
  {
    title: '함께 알아 둘 것',
    rows: [
      {
        parts: [
          { title: '양쪽이 열린 줄', tag: '덱', text: 'ArrayDeque' },
          { title: '급한 일만 오면', tag: '기아', text: '기다린 만큼 올린다', tone: 'accent' },
          { title: '끝없이 자라는 줄', tag: '길이 한도', text: '빨리 거절' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
