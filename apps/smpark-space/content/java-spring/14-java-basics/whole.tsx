import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '물건이 들어온다',
      rows: [
        [{ id: 'q1', title: '선반에 올리거나, 없음이 필요한가?', ask: true }],
        [
          { id: 'prim', title: '알맹이 그대로', tag: 'int', text: '빠르고 작다' },
          {
            id: 'box',
            title: '상자에 담는다',
            tag: '래퍼 클래스',
            text: '값이 바뀌면 새 상자',
            tone: 'link',
          },
        ],
      ],
    },
    {
      title: '줄을 세운다',
      rows: [
        [{ id: 'q2', title: '늘 같은 순서인가?', ask: true }],
        [
          {
            id: 'self',
            title: '물건이 스스로 안다',
            tag: 'Comparable',
            text: '정가처럼 찍혀 있다',
          },
          {
            id: 'given',
            title: '기준표를 건넨다',
            tag: 'Comparator',
            text: '가격순, 이름순',
            tone: 'link',
          },
        ],
      ],
    },
    {
      title: '할 일을 부탁한다',
      rows: [
        [
          {
            id: 'lambda',
            title: '일하는 법을 한 줄로 적는다',
            tag: '람다',
            text: '바뀌지 않는 값만 베껴 적는다',
          },
        ],
        [
          {
            id: 'slot',
            title: '쪽지를 받는 칸',
            tag: '함수형 인터페이스',
            text: '추상 메서드가 하나뿐',
            tone: 'link',
          },
        ],
      ],
    },
  ],
  edges: [
    { from: 'q1', to: 'prim', label: '아니요' },
    { from: 'q1', to: 'box', label: '예' },
    { from: 'box', to: 'q2', label: '선반에서' },
    { from: 'q2', to: 'self', label: '예' },
    { from: 'q2', to: 'given', label: '아니요' },
    { from: 'given', to: 'lambda' },
    { from: 'lambda', to: 'slot' },
  ],
};

const APART: IStage[] = [
  {
    title: '컴파일러가 대신 하는 일',
    from: [1],
    rows: [
      {
        parts: [
          { title: '저절로 담고 꺼낸다', tag: '오토박싱', text: '눈에 보이지 않는다' },
          {
            title: '없는 상자를 열었다',
            tag: 'NullPointerException',
            text: '점이 없어도 난다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '꺼내 줄 때',
    from: [1],
    rows: [
      {
        parts: [
          {
            title: '"없을 수 있음"이라 적는다',
            tag: 'Optional',
            text: '돌려주는 값에만',
            tone: 'link',
          },
        ],
      },
      {
        parts: [
          { title: '늘 미리 만든다', tag: 'orElse', text: '이미 있는 값만' },
          { title: '없을 때만 만든다', tag: 'orElseGet', text: '비싼 일은 이쪽' },
        ],
      },
    ],
  },
  {
    title: '줄 세울 때 조심할 것',
    from: [2],
    rows: [
      {
        parts: [
          {
            title: '빼기로 견주면 넘친다',
            text: '조용히 틀린다. Integer.compare로',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '쪽지 칸의 모양',
    from: [3],
    rows: [
      {
        parts: [
          { title: '예, 아니요', tag: 'Predicate', text: '이 물건은 비싼가' },
          { title: '하나를 다른 하나로', tag: 'Function', text: '이름표를 쓴다' },
        ],
      },
      {
        parts: [
          { title: '새로 꺼내 온다', tag: 'Supplier', text: '받는 것이 없다' },
          { title: '받아서 쓴다', tag: 'Consumer', text: '주는 것이 없다' },
        ],
      },
      {
        parts: [{ title: '있는 것을 가리키기만', tag: '메서드 참조', text: 'Gift::price' }],
      },
    ],
  },
  {
    title: '견본첩',
    rows: [
      {
        parts: [
          { title: '있는 것만 고른다', tag: 'enum', text: '규칙도 함께 담는다', tone: 'link' },
          {
            title: '번호로 저장하면 밀린다',
            tag: 'ordinal',
            text: '이름으로 저장한다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
