import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '값을 찾아 내려간다',
      rows: [
        [{ id: 'l0', title: '손에 든 메모', tag: '레지스터', text: 'CPU 안' }],
        [
          {
            id: 'l1',
            title: '책상 위에 있나?',
            tag: 'CPU 캐시',
            text: 'L1, L2, L3. 몇 ns',
            ask: true,
          },
        ],
        [
          {
            id: 'l2',
            title: '책장에 있나?',
            tag: 'RAM',
            text: '약 100ns. 옆 64바이트째 올린다',
            ask: true,
          },
        ],
        [
          {
            id: 'l3',
            title: '도서관에 다녀온다',
            tag: 'SSD, 디스크',
            text: '수십 μs에서 수 ms',
            tone: 'accent',
          },
        ],
      ],
    },
    {
      title: '책상이 가득 차면',
      apart: true,
      rows: [
        [{ id: 'full', title: '무엇을 치울까?', tag: '교체 정책', ask: true }],
        [
          { id: 'lru', title: '가장 오래 안 본 것', tag: 'LRU', tone: 'link' },
          { id: 'lfu', title: '가장 적게 본 것', tag: 'LFU' },
        ],
        [{ id: 'dirty', title: '밑줄을 그었나?', tag: '쓰기 정책', ask: true }],
        [
          { id: 'wb', title: '원본에 옮기고 치운다', tag: 'write-back' },
          { id: 'dr', title: '그냥 치운다', tag: '원본과 같다' },
        ],
      ],
    },
  ],
  edges: [
    { from: 'l1', to: 'l0', label: '있다(적중)', back: true, side: 'left' },
    { from: 'l1', to: 'l2', label: '없다(미스)' },
    { from: 'l2', to: 'l1', label: '있다', back: true, side: 'left' },
    { from: 'l2', to: 'l3', label: '없다' },
    { from: 'l3', to: 'l2', label: '가져와 둔다', back: true },
    { from: 'full', to: 'lru' },
    { from: 'full', to: 'lfu' },
    { from: 'lru', to: 'dirty' },
    { from: 'lfu', to: 'dirty' },
    { from: 'dirty', to: 'wb', label: '고쳤다' },
    { from: 'dirty', to: 'dr', label: '그대로다' },
  ],
};

const APART: IStage[] = [
  {
    title: '작은 책상으로도 되는 까닭: 지역성',
    rows: [
      {
        parts: [
          { title: '방금 본 것을 또 본다', tag: '시간 지역성' },
          { title: '옆의 것도 곧 본다', tag: '공간 지역성', text: '캐시 라인', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '코드에서 달라지는 것',
    rows: [
      {
        parts: [
          { title: '놓인 순서대로 읽는다', tag: '행 우선', text: '빠르다' },
          { title: '건너뛰며 읽는다', tag: '열 우선', text: '느리다' },
          { title: '남의 메모와 한 줄', tag: '거짓 공유', text: '서로 지운다' },
        ],
      },
    ],
  },
  {
    title: '쓰기를 언제 내려보낼까',
    rows: [
      {
        parts: [
          { title: '쓸 때마다', tag: 'write-through', text: '느리고 같다' },
          { title: '지금 꼭 내려보내라', tag: 'fsync', text: '전원이 꺼져도 남게', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '다음 책을 미리 꺼내 두기',
    rows: [
      {
        parts: [
          {
            title: '차례로 읽으면 앞서간다',
            tag: '프리페치',
            text: '뒤죽박죽이면 짐작할 수 없다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
