import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '이야기꾼을 부른다',
      rows: [
        [{ id: 'ib', title: '불러 줄 수 있다', tag: '이터러블', text: 'Symbol.iterator' }],
        [
          {
            id: 'gn',
            title: '앉기만 한다',
            tag: '제너레이터',
            text: 'function* 을 불러도 아직 안 돈다',
          },
        ],
      ],
    },
    {
      title: '한 대목씩',
      rows: [
        [
          {
            id: 'nx',
            title: '"그다음은?"',
            tag: 'next()',
            text: '이터레이터가 value와 done을 준다',
          },
        ],
        [
          {
            id: 'yd',
            title: '책갈피를 꽂고 멈춘다',
            tag: 'yield',
            text: '변수와 자리를 기억한다',
            tone: 'link',
          },
        ],
        [{ id: 'q1', title: '더 들을까?', ask: true }],
      ],
    },
    {
      title: '끝난다',
      rows: [
        [
          { id: 'br', title: '중간에 일어난다', tag: 'return()' },
          { id: 'dn', title: '이야기가 다했다', tag: 'done: true' },
        ],
        [{ id: 'fi', title: '자리를 치운다', tag: 'finally' }],
      ],
    },
  ],
  edges: [
    { from: 'ib', to: 'gn' },
    { from: 'gn', to: 'nx' },
    { from: 'nx', to: 'yd' },
    { from: 'yd', to: 'q1' },
    { from: 'q1', to: 'nx', label: '그렇다', back: true, side: 'left' },
    { from: 'q1', to: 'br', label: '그만' },
    { from: 'q1', to: 'dn', label: '끝났다' },
    { from: 'br', to: 'fi' },
    { from: 'dn', to: 'fi' },
  ],
};

const APART: IStage[] = [
  {
    title: '이 약속을 쓰는 것',
    rows: [
      {
        parts: [
          { title: '하나씩 돈다', tag: 'for...of' },
          { title: '한꺼번에 편다', tag: '[...x]', text: '끝없는 것은 안 된다', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '물은 만큼만',
    from: [2],
    rows: [
      {
        parts: [
          { title: '필요할 때 만든다', tag: '지연 평가' },
          { title: '셋만 받고 멈춘다', tag: 'take(3)' },
        ],
      },
    ],
  },
  {
    title: '다음 대목이 늦게 오면',
    from: [2],
    rows: [
      {
        parts: [
          { title: '기다리며 하나씩', tag: 'for await', text: '비동기 제너레이터' },
          { title: '서로 상관없으면', tag: 'Promise.all' },
        ],
      },
      {
        parts: [
          { title: '끝나면 저절로 깨운다', tag: 'async/await', text: '이벤트 루프가 깨운다' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
