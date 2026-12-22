import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '상자를 고른다',
      rows: [
        [{ id: 'q1', title: '열쇠로 찾나?', ask: true }],
        [
          { id: 'q2', title: '중복을 막나?', ask: true },
          { id: 'q3', title: '정렬된 순서가 필요한가?', ask: true },
        ],
        [
          { id: 'li', title: '순서대로', tag: 'List', text: 'ArrayList' },
          { id: 'se', title: '겹치지 않게', tag: 'Set', text: 'HashSet' },
        ],
        [
          {
            id: 'hm',
            title: '칸으로 바로 찾는다',
            tag: 'HashMap',
            text: '넣은 순서면 LinkedHashMap',
            tone: 'link',
          },
          { id: 'tm', title: '정렬된 채로', tag: 'TreeMap', text: '범위 검색' },
        ],
      ],
    },
    {
      title: 'HashMap의 속',
      apart: true,
      rows: [
        [{ id: 'h1', title: '칸을 고른다', tag: 'hashCode', text: '처음 16칸' }],
        [{ id: 'h2', title: '칸에 먼저 온 것이 있나?', tag: '해시 충돌', ask: true }],
        [
          { id: 'h3', title: '바로 넣는다' },
          { id: 'h4', title: '같은 열쇠인가?', tag: 'equals', ask: true },
        ],
        [
          { id: 'h5', title: '값을 바꾼다' },
          { id: 'h6', title: '이어 붙인다', tag: '8개를 넘으면 트리', tone: 'accent' },
        ],
      ],
    },
    {
      title: '컨베이어: 스트림',
      apart: true,
      rows: [
        [{ id: 's1', title: '올린다', tag: 'stream()', text: '원본은 그대로' }],
        [{ id: 's2', title: '할 일을 적어 둔다', tag: '중간 연산', text: 'filter, map' }],
        [{ id: 's3', title: '최종 연산이 있나?', ask: true }],
        [
          { id: 's4', title: '아무 일도 없다', tone: 'accent' },
          {
            id: 's5',
            title: '하나씩 당겨 담는다',
            tag: '최종 연산',
            text: 'collect, toList',
            tone: 'link',
          },
        ],
      ],
    },
  ],
  edges: [
    { from: 'q1', to: 'q2', label: '아니다' },
    { from: 'q1', to: 'q3', label: '그렇다' },
    { from: 'q2', to: 'li', label: '아니다' },
    { from: 'q2', to: 'se', label: '그렇다' },
    { from: 'q3', to: 'hm', label: '아니다' },
    { from: 'q3', to: 'tm', label: '그렇다' },
    { from: 'h1', to: 'h2' },
    { from: 'h2', to: 'h3', label: '없다' },
    { from: 'h2', to: 'h4', label: '있다' },
    { from: 'h4', to: 'h5', label: '같다' },
    { from: 'h4', to: 'h6', label: '다르다' },
    { from: 's1', to: 's2' },
    { from: 's2', to: 's3' },
    { from: 's3', to: 's4', label: '없다' },
    { from: 's3', to: 's5', label: '있다' },
  ],
};

const APART: IStage[] = [
  {
    title: '라벨: 제네릭',
    rows: [
      {
        parts: [
          { title: '실행 중에는 지워진다', tag: '타입 소거' },
          { title: '꺼내기만', tag: '? extends', text: 'PECS' },
          { title: '담기만', tag: '? super', text: 'PECS' },
        ],
      },
    ],
  },
  {
    title: '상자의 속 모양',
    rows: [
      {
        parts: [
          { title: 'ArrayList', tag: '동적 배열' },
          { title: 'HashMap', tag: '해시 테이블' },
          { title: 'TreeMap', tag: '균형 트리' },
        ],
      },
    ],
  },
  {
    title: '칸이 차면',
    rows: [
      { parts: [{ title: '75%가 차면 두 배로', tag: '리사이즈', text: '미리 크기를 정한다' }] },
    ],
  },
  {
    title: '양 끝과 여럿이',
    rows: [
      {
        parts: [
          { title: '스택과 큐', tag: 'ArrayDeque' },
          { title: '여러 스레드', tag: 'ConcurrentHashMap' },
        ],
      },
    ],
  },
  {
    title: '자주 틀리는 곳',
    rows: [
      {
        parts: [
          {
            title: '돌면서 지우기',
            tag: 'removeIf로',
            text: 'ConcurrentModificationException',
            tone: 'accent',
          },
        ],
      },
      {
        parts: [
          { title: '겹치는 열쇠', tag: 'toMap', text: '예외가 난다' },
          {
            title: '공용 풀을 쓴다',
            tag: 'parallelStream',
            text: '기다리는 일 금지',
            tone: 'accent',
          },
        ],
      },
      {
        parts: [
          { title: '없을 수 있는 값', tag: 'Optional', text: '돌려줄 때만' },
          { title: '할 일을 넘긴다', tag: '람다', text: '부수 효과는 넣지 않는다' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
