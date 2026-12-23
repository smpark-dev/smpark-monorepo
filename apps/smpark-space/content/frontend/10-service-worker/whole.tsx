import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '교대한다',
      rows: [
        [{ id: 'in', title: '창고를 채운다', tag: 'install', text: '하나라도 못 받으면 실패' }],
        [
          {
            id: 'q1',
            title: '옛 화면이 열려 있나?',
            tag: '대기(waiting)',
            text: '새로 고침으로는 안 바뀐다',
            ask: true,
          },
        ],
        [{ id: 'ac', title: '옛 창고를 치운다', tag: 'activate' }],
      ],
    },
    {
      title: '부탁을 받는다',
      rows: [
        [
          {
            id: 'rq',
            title: '가게로 가기 전에 받는다',
            tag: 'fetch 이벤트',
            text: 'HTTPS에서만',
            tone: 'link',
          },
        ],
        [{ id: 'q2', title: '어떤 물건인가?', tag: '캐시 전략', ask: true }],
      ],
    },
    {
      title: '내준다',
      rows: [
        [
          { id: 'cf', title: '안 바뀐다', tag: '캐시 우선', text: '해시 붙은 JS' },
          { id: 'nf', title: '새것이 중요하다', tag: '네트워크 우선', text: 'HTML', tone: 'link' },
        ],
        [
          {
            id: 'sw',
            title: '조금 낡아도 된다',
            tag: 'stale-while-revalidate',
            text: '주면서 새로 받는다',
          },
          {
            id: 'no',
            title: '틀리면 안 된다',
            tag: '네트워크만',
            text: '결제, 재고',
            tone: 'accent',
          },
        ],
      ],
    },
  ],
  edges: [
    { from: 'in', to: 'q1' },
    { from: 'q1', to: 'q1', label: '있다', back: true, side: 'left' },
    { from: 'q1', to: 'ac', label: '없다' },
    { from: 'ac', to: 'rq' },
    { from: 'rq', to: 'q2' },
    { from: 'q2', to: 'cf' },
    { from: 'q2', to: 'nf' },
    { from: 'q2', to: 'sw' },
    { from: 'q2', to: 'no' },
  ],
};

const APART: IStage[] = [
  {
    title: '길이 끊기면',
    from: [3],
    rows: [
      {
        parts: [
          { title: '대신 이 화면을', tag: 'offline.html' },
          { title: '쓴 것을 모아 둔다', tag: 'IndexedDB', text: '멱등성 키로 나중에' },
        ],
      },
    ],
  },
  {
    title: '급히 바꾸려면',
    from: [1],
    rows: [
      {
        parts: [
          {
            title: '기다리지 않는다',
            tag: 'skipWaiting()',
            text: '옛 화면이 깨질 수 있다',
            tone: 'accent',
          },
          { title: '스스로 물러난다', tag: 'unregister()', text: '같은 주소에 올린다' },
        ],
      },
    ],
  },
  {
    title: '이것으로 만드는 것',
    rows: [
      {
        parts: [
          { title: '앱처럼 설치한다', tag: 'PWA' },
          { title: '닫혀 있어도 온다', tag: '푸시 알림' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
