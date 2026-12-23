import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '맡기기',
      rows: [
        [{ id: 'q', ask: true, title: '틀리면 내가 알아볼까?' }],
        [
          {
            id: 'no',
            title: '내가 정하고 도움만 받는다',
            tag: '권한 · 결제 · 데이터',
            tone: 'accent',
          },
          { id: 'yes', title: '맡긴다', tag: '뼈대 · 설명 · 초안' },
        ],
        [{ id: 'ask', title: '목표와 끝난 기준을 적는다', tag: '맥락', text: '건드리지 말 것도' }],
      ],
    },
    {
      title: '확인하기',
      rows: [
        [{ id: 'small', title: '작게 받는다', tag: '작은 변경' }],
        [
          { id: 'read', title: '읽는다', tag: '왜 있는 줄인가' },
          { id: 'run', title: '돌려 본다', tag: '테스트가 실패도 하나' },
        ],
        [{ id: 'ex', ask: true, title: '설명할 수 있나?' }],
        [{ id: 'up', title: '내 이름으로 올린다', tag: '책임', tone: 'link' }],
      ],
    },
  ],
  edges: [
    { from: 'q', to: 'no', label: '아니다' },
    { from: 'q', to: 'yes', label: '그렇다' },
    { from: 'no', to: 'ask' },
    { from: 'yes', to: 'ask' },
    { from: 'ask', to: 'small' },
    { from: 'small', to: 'read' },
    { from: 'small', to: 'run' },
    { from: 'read', to: 'ex' },
    { from: 'run', to: 'ex' },
    { from: 'ex', to: 'up', label: '그렇다' },
    { from: 'ex', to: 'ask', label: '아니다', back: true, side: 'left' },
  ],
};

const APART: IStage[] = [
  {
    title: '조심할 것',
    rows: [
      {
        parts: [
          { title: '없는 이름을 지어낸다', tag: '환각' },
          { title: '그 이름을 노린다', tag: '슬롭스쿼팅', tone: 'accent' },
          { title: '숨은 지시를 따른다', tag: '프롬프트 인젝션', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '넣지 않는다',
    rows: [{ parts: [{ title: '비밀값과 고객 정보' }, { title: '운영 열쇠', tag: '최소 권한' }] }],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
