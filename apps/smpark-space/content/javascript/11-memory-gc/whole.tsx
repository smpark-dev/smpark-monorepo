import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '풍선의 일생',
      rows: [
        [
          {
            id: 'a',
            title: '풍선을 받는다',
            tag: '힙에 할당',
            text: '객체, 배열, 함수',
            tone: 'link',
          },
        ],
        [{ id: 'u', title: '끈을 쥐고 쓴다', tag: '참조', text: '변수는 주소만 가진다' }],
      ],
    },
    {
      title: '청소부가 온다: 가비지 컬렉션',
      rows: [
        [
          {
            id: 'q',
            title: '사람에게서 끈이 이어지나?',
            tag: '루트에서 도달',
            text: '표시(mark)',
            ask: true,
          },
        ],
        [
          { id: 'keep', title: '남겨 둔다', tag: '도달 가능' },
          {
            id: 'sw',
            title: '치운다',
            tag: '정리(sweep)',
            text: '서로만 가리켜도 치운다',
            tone: 'accent',
          },
        ],
        [{ id: 'need', title: '정말 아직 쓰나?', ask: true }],
        [
          {
            id: 'leak',
            title: '기둥에 묶인 풍선',
            tag: '메모리 누수',
            text: '계속 쌓인다',
            tone: 'accent',
          },
        ],
      ],
    },
  ],
  edges: [
    { from: 'a', to: 'u' },
    { from: 'u', to: 'q' },
    { from: 'q', to: 'keep', label: '이어진다' },
    { from: 'q', to: 'sw', label: '아니다' },
    { from: 'keep', to: 'need' },
    { from: 'need', to: 'u', label: '쓴다', back: true, side: 'left' },
    { from: 'need', to: 'leak', label: '잊었다' },
  ],
};

const APART: IStage[] = [
  {
    title: '기둥에 묶어 둔 끈',
    rows: [
      {
        parts: [
          { title: '떼지 않은 리스너', tag: 'removeEventListener' },
          { title: '멈추지 않은 타이머', tag: 'clearInterval' },
        ],
      },
      {
        parts: [
          { title: '커지기만 하는 캐시', tag: 'LRU, 만료 시간' },
          { title: '뜻하지 않은 전역 변수', tag: '엄격 모드' },
        ],
      },
    ],
  },
  {
    title: '끈을 쥐지 않는 메모장',
    rows: [
      {
        parts: [
          { title: '키가 사라지면 함께', tag: 'WeakMap', text: '셀 수 없다', tone: 'accent' },
          { title: '계속 쥐고 있다', tag: 'Map' },
        ],
      },
    ],
  },
  {
    title: '누수 찾기',
    rows: [
      {
        chain: true,
        parts: [
          { title: '찍는다', tag: '힙 스냅샷', text: '동작을 되풀이하고 또' },
          { title: '견준다', tag: 'Comparison', text: '늘어난 것' },
          { title: '누가 쥐었나', tag: 'Retainers', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '자리 두 곳',
    rows: [
      {
        parts: [
          { title: '접시 쌓기', tag: '스택', text: '함수가 끝나면 저절로' },
          { title: '넓은 창고', tag: '힙', text: '가비지 컬렉터가' },
        ],
      },
    ],
  },
  {
    title: 'V8의 방법',
    rows: [
      {
        parts: [
          { title: '새것은 자주', tag: '새 세대', text: '대부분 금방 버려진다' },
          { title: '오래된 것은 가끔', tag: '오래된 세대', text: '나눠서, 동시에' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
