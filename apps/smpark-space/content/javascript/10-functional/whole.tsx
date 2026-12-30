import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '상자 하나로 무엇을 만들까',
      rows: [
        [{ id: 'q1', title: '새 결과가 필요한가?', ask: true }],
        [
          {
            id: 'each',
            title: '하나씩 보며 일만 한다',
            tag: 'forEach, for...of',
            text: '돌려받는 것이 없다',
          },
        ],
        [{ id: 'q2', title: '결과도 상자인가?', ask: true }],
        [{ id: 'q3', title: '개수가 줄어드나?', ask: true }],
        [
          { id: 'filter', title: '골라 담는다', tag: 'filter', tone: 'link' },
          { id: 'map', title: '하나씩 바꿔 담는다', tag: 'map', tone: 'link' },
        ],
        [
          {
            id: 'reduce',
            title: '모두 묶어 하나로 만든다',
            tag: 'reduce',
            text: '시작할 값을 꼭 적는다',
            tone: 'accent',
          },
        ],
      ],
    },
  ],
  edges: [
    { from: 'q1', to: 'each', label: '아니요' },
    { from: 'q1', to: 'q2', label: '예' },
    { from: 'q2', to: 'q3', label: '예' },
    { from: 'q2', to: 'reduce', label: '아니요' },
    { from: 'q3', to: 'filter', label: '예' },
    { from: 'q3', to: 'map', label: '아니요' },
  ],
};

const APART: IStage[] = [
  {
    title: '할 일을 카드로 건넨다',
    rows: [
      {
        parts: [
          { title: '값처럼 건넬 수 있다', tag: '일급 함수' },
          { title: '카드를 받아 일한다', tag: '고차 함수' },
        ],
      },
      { parts: [{ title: '건네는 카드', tag: '콜백' }] },
    ],
  },
  {
    title: '믿고 맡길 수 있는 카드',
    rows: [
      {
        parts: [
          { title: '늘 같은 결과, 바깥은 그대로', tag: '순수 함수' },
          { title: '바깥을 바꾼다', tag: '부수 효과', text: '가장자리로 모은다' },
        ],
      },
    ],
  },
  {
    title: '카드를 이어 새 카드로',
    rows: [
      {
        parts: [
          { title: '먼저 정한 것을 기억한다', tag: '커링' },
          { title: '앞의 결과를 다음에 넣는다', tag: '함수 합성' },
        ],
      },
    ],
  },
  {
    title: '짧게 쓰는 문법',
    rows: [
      {
        parts: [
          { title: '필요한 것만 꺼낸다', tag: '구조 분해' },
          { title: '없으면 거기서 멈춘다', tag: '옵셔널 체이닝' },
        ],
      },
      { parts: [{ title: '번호는 있지만 진짜가 아니다', tag: '유사 배열' }] },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
