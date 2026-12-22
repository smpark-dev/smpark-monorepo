import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '찾기',
    next: '짐작하지 않고 들여다본다',
    rows: [
      {
        parts: [
          { title: '느린 쿼리 모으기', tag: '슬로 쿼리 로그', text: '요청마다 쿼리 수도 본다' },
        ],
      },
    ],
  },
  {
    title: '원인 보기',
    next: '왕복이 많으면',
    rows: [
      {
        parts: [
          {
            title: '어떻게 읽었나',
            tag: 'EXPLAIN ANALYZE',
            text: '예상과 실제 행 수를 견준다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '횟수 줄이기',
    next: '한 번에 너무 많이 읽으면',
    rows: [
      {
        parts: [
          { title: '목록 1번 + 항목마다 1번', tag: 'N+1 문제', tone: 'accent' },
          { title: '하나 딸린 것은 붙여서', tag: 'fetch join' },
          { title: '여럿 딸린 것은 모아서', tag: 'IN 묶음 조회' },
        ],
      },
    ],
  },
  {
    title: '양 줄이기',
    next: '조건과 정렬에 맞춰',
    rows: [
      {
        parts: [
          { title: '세면서 버린다', tag: 'OFFSET', text: '뒤로 갈수록 느리다' },
          { title: '본 곳 다음부터', tag: '커서 방식', text: '늘 빠르다', tone: 'accent' },
        ],
      },
      { parts: [{ title: '필요한 칸만', tag: '커버링 인덱스' }] },
    ],
  },
  {
    title: '안내판 맞추기',
    next: '고쳤으면 같은 조건으로',
    rows: [{ parts: [{ title: '조건, 정렬, 조인 컬럼에', tag: '인덱스', text: '1장' }] }],
  },
  {
    title: '다시 재기',
    rows: [
      {
        parts: [
          { title: '전과 후를 견준다', tag: '측정', text: '나아졌는지 숫자로', tone: 'link' },
        ],
      },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '표 이어 붙이기',
    from: [3],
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
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
