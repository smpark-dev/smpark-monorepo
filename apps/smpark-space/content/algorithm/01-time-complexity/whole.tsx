import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '코드를 받는다',
      rows: [
        [
          {
            id: 'see',
            title: '무엇이 늘어나나',
            tag: 'n',
            text: '사용자 수, 주문 수',
            tone: 'link',
          },
        ],
      ],
    },
    {
      title: '횟수를 센다: 시간 복잡도',
      rows: [
        [{ id: 'q', title: '반복이 있나?', ask: true }],
        [
          { id: 'one', title: '한 번에 끝', tag: 'O(1)', text: '몇 번째 값 꺼내기', tone: 'link' },
          { id: 'half', title: '반씩 줄어드나?', ask: true },
        ],
        [
          { id: 'log', title: '반씩 줄이기', tag: 'O(log n)', text: '100만도 20번', tone: 'link' },
          {
            id: 'nest',
            title: '반복이 겹쳤나?',
            tag: '숨은 반복',
            text: 'includes도 반복',
            ask: true,
          },
        ],
        [
          { id: 'lin', title: '한 번씩 보기', tag: 'O(n)', text: '이어진 반복은 더한다' },
          { id: 'sq', title: '모든 짝 보기', tag: 'O(n²)', text: '겹치면 곱한다', tone: 'accent' },
        ],
      ],
    },
    {
      title: '큰 줄기만 남긴다',
      rows: [
        [
          {
            id: 'big',
            title: '상수와 작은 항을 버린다',
            tag: '빅오 표기법',
            text: '3n² + 50n → O(n²)',
          },
        ],
        [
          {
            id: 'worst',
            title: '가장 나쁠 때로 말한다',
            tag: '최악',
            text: '평균이 다르면 함께',
            tone: 'link',
          },
        ],
      ],
    },
  ],
  edges: [
    { from: 'see', to: 'q' },
    { from: 'q', to: 'one', label: '없다' },
    { from: 'q', to: 'half', label: '있다' },
    { from: 'half', to: 'log', label: '그렇다' },
    { from: 'half', to: 'nest', label: '아니다' },
    { from: 'nest', to: 'lin', label: '아니다' },
    { from: 'nest', to: 'sq', label: '겹쳤다' },
    { from: 'lin', to: 'big' },
    { from: 'sq', to: 'big' },
    { from: 'big', to: 'worst' },
  ],
};

const APART: IStage[] = [
  {
    title: '더 있는 모양',
    rows: [
      {
        parts: [
          { title: '정렬', tag: 'O(n log n)', text: '100만이면 0.2초' },
          { title: '모든 경우', tag: 'O(2ⁿ)', text: '20개까지만', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '가끔만 비싼 일',
    rows: [
      {
        parts: [
          { title: '끝에 더하기', tag: '분할 상환', text: '나눠 보면 O(1)' },
          {
            title: '빠른 대신 자리를 쓴다',
            tag: '공간 복잡도',
            text: 'Set, 콜 스택',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: 'n을 보고 고르기: 1초에 약 1억 번',
    rows: [
      {
        parts: [
          { title: '20 안팎', tag: 'O(2ⁿ)' },
          { title: '수천', tag: 'O(n²)' },
          { title: '수십만', tag: 'O(n log n)' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
