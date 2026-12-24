import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '양동이가 간다',
      rows: [
        [
          {
            id: 'rd',
            title: '우물에서 한 통씩 푼다',
            tag: '스트림',
            text: '64KB쯤씩',
            tone: 'link',
          },
        ],
        [{ id: 'bf', title: '발밑에 몇 통 둔다', tag: '버퍼', text: '잠깐의 차이만 견딘다' }],
        [{ id: 'q1', title: '발밑이 찼나?', tag: 'highWaterMark', ask: true }],
        [{ id: 'wr', title: '불에 붓는다', tag: '쓰기' }],
      ],
    },
    {
      title: '느릴 때',
      rows: [
        [
          {
            id: 'st',
            title: '"잠깐!" 하고 멈춘다',
            tag: '백프레셔',
            text: 'write()가 false',
            tone: 'link',
          },
        ],
        [{ id: 'dr', title: '비면 다시 푼다', tag: 'drain' }],
      ],
    },
  ],
  edges: [
    { from: 'rd', to: 'bf' },
    { from: 'bf', to: 'q1' },
    { from: 'q1', to: 'wr', label: '아니다' },
    { from: 'q1', to: 'st', label: '찼다' },
    { from: 'st', to: 'dr' },
    { from: 'dr', to: 'rd', label: '이어서', back: true, side: 'left' },
  ],
};

const APART: IStage[] = [
  {
    title: '기다려 줄 수 없으면',
    from: [2],
    rows: [
      {
        parts: [
          { title: '새것이 옛것을 대신한다', tag: '버리기', text: '마우스 위치' },
          { title: '받지 않겠다고 한다', tag: '거절', text: '503, 429' },
        ],
      },
      {
        parts: [
          { title: '붓는 손을 늘린다', tag: '확장' },
          {
            title: '끝없이 쌓는다',
            tag: '메모리 부족',
            text: '무시해도 오류가 안 난다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '직접 하지 말고',
    from: [1],
    rows: [
      {
        parts: [
          { title: '속도도 맞추고 모두 닫는다', tag: 'pipeline()' },
          { title: '실패하면 한쪽이 남는다', tag: 'pipe()', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '같은 생각이 있는 곳',
    rows: [
      {
        parts: [
          { title: '컴퓨터 사이', tag: '수신 윈도', text: 'TCP의 흐름 제어' },
          { title: '서버 사이', tag: 'prefetch', text: '메시지 큐' },
        ],
      },
      {
        parts: [
          { title: '한꺼번에 여덟까지', tag: '동시 실행 수', text: 'Promise.all은 끝이 없다' },
          { title: '신호가 없는 곳', tag: 'bufferedAmount', text: 'WebSocket', tone: 'accent' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
