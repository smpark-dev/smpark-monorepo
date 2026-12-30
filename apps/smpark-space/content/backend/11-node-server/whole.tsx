import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '차 한 대가 지나는 길',
      rows: [
        [
          {
            id: 'common',
            title: '모든 차가 거치는 자리',
            tag: '미들웨어',
            text: '기록, 본문 읽기',
          },
        ],
        [{ id: 'q1', title: '들여보내도 되나?', ask: true }],
        [
          { id: 'deny', title: '돌려보낸다', tag: '401, 403', text: '답하고 거기서 끝낸다' },
          {
            id: 'handler',
            title: '맡긴 일을 한다',
            tag: '핸들러',
            text: 'DB에 묻고 답한다',
            tone: 'link',
          },
        ],
        [{ id: 'q2', title: '무거운 계산인가?', ask: true }],
        [
          {
            id: 'worker',
            title: '뒤편 작업실에 맡긴다',
            tag: 'worker_threads',
            text: '라인은 계속 돈다',
          },
          { id: 'answer', title: '차를 내보낸다', tag: '응답', tone: 'link' },
        ],
      ],
    },
    {
      title: '고장이 났을 때',
      rows: [
        [
          {
            id: 'error',
            title: '옆길로 뺀다',
            tag: '오류 처리 미들웨어',
            text: '인자 네 개, 맨 뒤에 둔다',
            tone: 'accent',
          },
        ],
      ],
    },
  ],
  edges: [
    { from: 'common', to: 'q1', label: 'next()' },
    { from: 'q1', to: 'deny', label: '아니요' },
    { from: 'q1', to: 'handler', label: '예' },
    { from: 'handler', to: 'q2' },
    { from: 'q2', to: 'worker', label: '예' },
    { from: 'q2', to: 'answer', label: '아니요' },
    { from: 'worker', to: 'answer' },
    { from: 'handler', to: 'error', label: '오류' },
  ],
};

const APART: IStage[] = [
  {
    title: '세차장을 키우는 법',
    rows: [
      {
        parts: [
          { title: '같은 라인을 여러 개', tag: 'cluster', text: '공책은 라인마다 따로' },
          { title: '멈춘 라인을 다시 켠다', tag: 'PM2' },
        ],
      },
      { parts: [{ title: '라인이 함께 보는 공책', tag: 'Redis, DB' }] },
    ],
  },
  {
    title: '체인점의 표준 자리 (NestJS)',
    rows: [
      {
        parts: [
          { title: '입구에서 막는다', tag: '가드' },
          { title: '규격을 맞춘다', tag: '파이프' },
        ],
      },
      {
        parts: [
          { title: '앞뒤를 감싼다', tag: '인터셉터' },
          { title: '고장을 받는다', tag: '예외 필터' },
        ],
      },
      { parts: [{ title: '필요한 부품을 넣어 준다', tag: '의존성 주입' }] },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
