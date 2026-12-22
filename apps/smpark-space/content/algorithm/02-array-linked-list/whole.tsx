import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '무엇을 자주 하나',
      rows: [[{ id: 'q1', title: '자리를 알고 자주 끼우나?', text: '대개는 아니다', ask: true }]],
    },
    {
      title: '자료구조를 고른다',
      rows: [
        [
          {
            id: 'arr',
            title: '나란히 붙은 방',
            tag: '배열',
            text: 'n번째를 계산으로, O(1)',
            tone: 'link',
          },
          {
            id: 'll',
            title: '흩어진 방과 쪽지',
            tag: '연결 리스트',
            text: '값마다 포인터',
            tone: 'accent',
          },
        ],
      ],
    },
    {
      title: '넣을 때 벌어지는 일',
      rows: [
        [
          { id: 'full', title: '자리가 남았나?', tag: '동적 배열', ask: true },
          { id: 'link', title: '쪽지 두 장만 고친다', tag: '포인터', text: '자리를 알면 O(1)' },
        ],
        [
          {
            id: 'move',
            title: '더 넓은 곳으로 이사',
            tag: 'O(n)',
            text: '드물어서 분할 상환 O(1)',
            tone: 'accent',
          },
          {
            id: 'find',
            title: '자리를 모르면 따라간다',
            tag: 'O(n)',
            text: '첫 방부터 하나씩',
            tone: 'accent',
          },
        ],
        [{ id: 'put', title: '끝에 넣는다', tag: 'O(1)', text: '중간이면 뒤를 모두 민다' }],
      ],
    },
    {
      title: 'LRU 캐시: 둘을 합친다',
      apart: true,
      rows: [
        [
          { id: 'l1', title: '이름으로 바로 찾기', tag: '해시 테이블' },
          { id: 'l2', title: '맨 앞으로 옮기기', tag: '이중 연결 리스트' },
          { id: 'l3', title: '맨 뒤를 버리기', tag: 'LRU', tone: 'accent' },
        ],
      ],
    },
  ],
  edges: [
    { from: 'q1', to: 'arr', label: '아니다' },
    { from: 'q1', to: 'll', label: '그렇다' },
    { from: 'arr', to: 'full' },
    { from: 'll', to: 'link' },
    { from: 'full', to: 'move', label: '없다' },
    { from: 'full', to: 'put', label: '있다', side: 'left' },
    { from: 'move', to: 'put' },
    { from: 'l1', to: 'l2' },
    { from: 'l2', to: 'l3' },
  ],
};

const APART: IStage[] = [
  {
    title: '그래도 배열을 먼저 쓰는 까닭',
    rows: [
      {
        parts: [
          { title: '옆 칸까지 함께 온다', tag: '캐시 라인, 지역성' },
          { title: '한꺼번에 옮긴다', tag: '빠른 메모리 복사' },
        ],
      },
    ],
  },
  {
    title: '배열에서 조심할 것',
    rows: [
      {
        parts: [
          { title: '앞에서 빼면', tag: 'shift', text: '모두 당긴다', tone: 'accent' },
          { title: '매번 펼치면', tag: '[...result, x]', text: 'O(n²)', tone: 'accent' },
          { title: '지우며 돌면', tag: 'filter', text: '하나씩 건너뛴다' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
