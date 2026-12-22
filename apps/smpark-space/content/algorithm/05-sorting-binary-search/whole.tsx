import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '책이 섞여 쌓였다',
      rows: [
        [{ id: 'q0', title: '여러 번 찾을까?', text: '한 번이면 그냥 훑는다', ask: true }],
        [
          { id: 'scan', title: '처음부터 훑는다', tag: 'O(n)' },
          { id: 'q1', title: '책상이 넉넉한가?', tag: '추가 메모리', ask: true },
        ],
      ],
    },
    {
      title: '정렬한다',
      rows: [
        [
          {
            id: 'mg',
            title: '반으로 나눠 합친다',
            tag: '병합 정렬',
            text: '분할 정복, 늘 O(n log n)',
            tone: 'link',
          },
          {
            id: 'qk',
            title: '기준으로 가른다',
            tag: '퀵 정렬',
            text: '평균 O(n log n), 최악 O(n²)',
            tone: 'accent',
          },
        ],
        [{ id: 'done', title: '번호순 책장', tag: '정렬된 배열', tone: 'link' }],
      ],
    },
    {
      title: '반씩 줄여 찾는다: 이진 탐색',
      rows: [
        [
          {
            id: 'mid',
            title: '가운데와 견준다',
            tag: 'O(log n)',
            text: '100만 권도 20번',
            ask: true,
          },
        ],
        [
          { id: 'left', title: '뒤쪽 절반을 버린다', tag: 'right = mid - 1' },
          { id: 'right', title: '앞쪽 절반을 버린다', tag: 'left = mid + 1' },
        ],
        [{ id: 'hit', title: '찾았다', text: '남은 책이 없으면 없는 것', tone: 'link' }],
      ],
    },
  ],
  edges: [
    { from: 'q0', to: 'scan', label: '한 번뿐' },
    { from: 'q0', to: 'q1', label: '여러 번' },
    { from: 'q1', to: 'mg', label: '넉넉하다' },
    { from: 'q1', to: 'qk', label: '좁다' },
    { from: 'mg', to: 'done' },
    { from: 'qk', to: 'done' },
    { from: 'done', to: 'mid' },
    { from: 'mid', to: 'left', label: '앞쪽' },
    { from: 'mid', to: 'right', label: '뒤쪽' },
    { from: 'mid', to: 'hit', label: '같다' },
    { from: 'left', to: 'mid', label: '다시 가운데', back: true, side: 'left' },
  ],
};

const APART: IStage[] = [
  {
    title: '쉽지만 느린 정렬',
    rows: [
      {
        parts: [
          { title: '가장 작은 것 고르기', tag: '선택 정렬', text: 'O(n²)' },
          { title: '옆과 바꾸기', tag: '버블 정렬', text: 'O(n²)' },
          { title: '알맞은 자리에 끼우기', tag: '삽입 정렬', text: '거의 정렬되면 O(n)' },
        ],
      },
    ],
  },
  {
    title: '같은 값의 순서',
    rows: [
      {
        parts: [
          { title: '원래 순서를 지킨다', tag: '안정 정렬', text: '병합, 삽입, 팀소트' },
          { title: '섞일 수 있다', tag: '퀵 정렬, 힙 정렬', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '언어에 든 정렬',
    rows: [
      {
        parts: [
          { title: '정렬된 구간을 살린다', tag: '팀소트' },
          { title: '숫자는 비교 함수를', tag: 'sort', text: '글자로 견준다', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '견주지 않는 정렬',
    rows: [{ parts: [{ title: '값마다 센다', tag: '계수 정렬', text: '값의 종류가 적을 때' }] }],
  },
  {
    title: '책장이 없어도 반씩 줄이기',
    rows: [
      { parts: [{ title: '되는지가 한 번만 바뀐다', tag: '매개변수 탐색', text: 'git bisect' }] },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
