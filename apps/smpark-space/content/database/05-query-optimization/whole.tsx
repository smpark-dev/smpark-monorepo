import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '재고 나서 고친다',
      rows: [
        [
          {
            id: 'find',
            title: '느린 쿼리 찾기',
            tag: '슬로 쿼리 로그',
            text: '요청마다 쿼리 수도',
          },
        ],
        [
          {
            id: 'ex',
            title: '무엇 때문에 느린가?',
            tag: 'EXPLAIN ANALYZE',
            text: '예상과 실제 행 수를 견준다',
            ask: true,
          },
        ],
        [
          { id: 'n1', title: '왕복이 많다', tag: 'N+1 문제', tone: 'accent' },
          { id: 'big', title: '많이 읽고 버린다', tag: 'OFFSET', tone: 'accent' },
          { id: 'scan', title: '처음부터 다 훑는다', tag: '풀 스캔', tone: 'accent' },
        ],
        [
          { id: 'f1', title: '모아서 가져온다', tag: 'fetch join, IN' },
          { id: 'f2', title: '본 곳 다음부터', tag: '커서 방식', text: '필요한 칸만' },
          { id: 'f3', title: '안내판을 만든다', tag: '인덱스', text: '조건, 정렬' },
        ],
        [
          {
            id: 're',
            title: '같은 조건으로 다시 잰다',
            tag: '측정',
            text: '나아졌는지 숫자로',
            tone: 'link',
          },
        ],
      ],
    },
  ],
  edges: [
    { from: 'find', to: 'ex' },
    { from: 'ex', to: 'n1' },
    { from: 'ex', to: 'big' },
    { from: 'ex', to: 'scan' },
    { from: 'n1', to: 'f1' },
    { from: 'big', to: 'f2' },
    { from: 'scan', to: 'f3' },
    { from: 'f1', to: 're' },
    { from: 'f2', to: 're' },
    { from: 'f3', to: 're' },
    { from: 're', to: 'ex', label: '아직 느리면', back: true },
  ],
};

const APART: IStage[] = [
  {
    title: '표 이어 붙이기',
    rows: [
      {
        parts: [
          { title: '짝이 있는 줄만', tag: 'INNER JOIN' },
          { title: '왼쪽은 모두', tag: 'LEFT JOIN', text: '짝이 없으면 NULL' },
        ],
      },
    ],
  },
  {
    title: '일의 크기 맞추기',
    rows: [
      {
        parts: [
          { title: '작은 쓰기는 모은다', tag: '배치 INSERT' },
          { title: '큰 삭제는 나눈다', tag: '만 줄씩', text: '오래 잠그지 않게' },
        ],
      },
    ],
  },
  {
    title: '표를 안 봐도 되게',
    rows: [
      { parts: [{ title: '필요한 값이 안내판에 다 있다', tag: '커버링 인덱스', text: '1장' }] },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
