import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '떨어진다',
      rows: [
        [{ id: 'ex', ask: true, title: '늘 있을 수 있는 결과인가?' }],
        [
          { id: 'val', title: '값으로 돌려준다', tag: '결과 타입', text: '재고 없음' },
          { id: 'thr', title: '이름표를 달고 던진다', tag: 'Error', text: '스택과 cause' },
        ],
      ],
    },
    {
      title: '그물',
      rows: [
        [{ id: 'aw', ask: true, title: '내려올 때까지 기다렸나?', tag: 'await' }],
        [
          {
            id: 'ct',
            title: '그 자리에서 받는다',
            tag: 'try/catch',
            text: '모르는 것은 다시 던진다',
            tone: 'link',
          },
          { id: 'rej', title: '새어 나간다', tag: '놓친 거절', tone: 'accent' },
        ],
      ],
    },
    {
      title: '화면과 매트',
      rows: [
        [{ id: 'rd', ask: true, title: '그리다가 났나?' }, null],
        [
          { id: 'eb', title: '그 구역만 바꾼다', tag: '에러 바운더리', tone: 'link' },
          { id: 'mat', title: '바닥의 매트', tag: 'unhandledrejection', text: 'error 이벤트' },
        ],
        [{ id: 'col', title: '모아서 알린다', tag: '오류 수집', text: '소스 맵으로 자리 찾기' }],
      ],
    },
  ],
  edges: [
    { from: 'ex', to: 'val', label: '그렇다' },
    { from: 'ex', to: 'thr', label: '버그' },
    { from: 'thr', to: 'aw' },
    { from: 'aw', to: 'ct', label: '그렇다' },
    { from: 'aw', to: 'rej', label: '아니다' },
    { from: 'ct', to: 'rd', label: '다시 던짐' },
    { from: 'rej', to: 'mat' },
    { from: 'rd', to: 'eb', label: '그렇다' },
    { from: 'rd', to: 'mat', label: '아니다' },
    { from: 'eb', to: 'col' },
    { from: 'mat', to: 'col' },
  ],
};

const APART: IStage[] = [
  {
    title: 'fetch가 던지는 것',
    rows: [
      {
        parts: [
          { title: '답을 못 받았다', tag: 'TypeError', text: '끊김, CORS' },
          { title: '너무 오래 걸렸다', tag: 'TimeoutError' },
          { title: '내가 그만뒀다', tag: 'AbortError', text: '조용히 넘긴다' },
        ],
      },
    ],
  },
  {
    title: 'fetch가 안 던지는 것',
    rows: [
      {
        parts: [
          { title: '답은 받았다', tag: '404 · 500', text: '성공으로 끝난다', tone: 'accent' },
          { title: '직접 본다', tag: 'res.ok', tone: 'link' },
        ],
      },
    ],
  },
  {
    title: '여럿을 기다릴 때',
    rows: [
      {
        parts: [
          { title: '하나라도 실패하면', tag: 'Promise.all' },
          { title: '모두의 결과를', tag: 'Promise.allSettled' },
        ],
      },
    ],
  },
  {
    title: '받은 값의 타입',
    rows: [
      { parts: [{ title: '무엇이든 올 수 있다', tag: 'unknown', text: 'instanceof로 확인' }] },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
