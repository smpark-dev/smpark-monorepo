import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '이 정보는 어디에 둘까',
      rows: [
        [{ id: 'q1', title: '원본이 남의 방송국에 있나?', ask: true }],
        [
          {
            id: 'server',
            title: '녹화본 보관함',
            tag: 'TanStack Query',
            text: '얼마나 믿을지 정한다',
            tone: 'link',
          },
        ],
        [{ id: 'q2', title: '멀리 떨어진 여러 코너가 보나?', ask: true }],
        [
          {
            id: 'local',
            title: '코너가 직접 기억한다',
            tag: 'useState',
            text: '가까운 부모까지만',
          },
        ],
        [{ id: 'q3', title: '자주 바뀌나?', ask: true }],
        [
          { id: 'ctx', title: '게시판에 붙인다', tag: 'Context', text: '언어, 테마' },
          {
            id: 'store',
            title: '편성표에 적는다',
            tag: '스토어',
            text: '바뀐 줄을 보는 곳만',
            tone: 'accent',
          },
        ],
      ],
    },
    {
      title: '편성표를 바꾸는 길 (Flux)',
      rows: [
        [{ id: 'action', title: '신청서를 낸다', tag: '액션', text: '무슨 일이 있었나' }],
        [{ id: 'reducer', title: '새 표를 만든다', tag: '리듀서', text: '순수 함수' }],
        [
          {
            id: 'selector',
            title: '보는 줄만 확인한다',
            tag: '셀렉터',
            text: '같으면 다시 그리지 않는다',
            tone: 'link',
          },
        ],
      ],
    },
  ],
  edges: [
    { from: 'q1', to: 'server', label: '예' },
    { from: 'q1', to: 'q2', label: '아니요' },
    { from: 'q2', to: 'local', label: '아니요' },
    { from: 'q2', to: 'q3', label: '예' },
    { from: 'q3', to: 'ctx', label: '아니요' },
    { from: 'q3', to: 'store', label: '예' },
    { from: 'store', to: 'action' },
    { from: 'action', to: 'reducer' },
    { from: 'reducer', to: 'selector' },
  ],
};

const APART: IStage[] = [
  {
    title: '코너를 만드는 법',
    rows: [
      {
        parts: [
          { title: '빈자리를 두고 끼운다', tag: '합성' },
          { title: '대본만 나눠 쓴다', tag: '커스텀 훅' },
        ],
      },
      {
        parts: [
          { title: '받아서 덧입힌다', tag: 'HOC' },
          { title: '동작만 주고 모양은 맡긴다', tag: '헤드리스' },
        ],
      },
    ],
  },
  {
    title: '방송국을 나누는 법',
    rows: [
      {
        parts: [
          { title: '같은 부품과 규칙을 쓴다', tag: '디자인 시스템' },
          { title: '부품을 하나씩 켜 본다', tag: '스토리북' },
        ],
      },
      {
        parts: [
          { title: '저장소를 함께 쓴다', tag: '모노레포' },
          { title: '팀마다 따로 내보낸다', tag: '마이크로 프론트엔드' },
        ],
      },
      { parts: [{ title: '위에서 아래로만 가져다 쓴다', tag: 'FSD' }] },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
