import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '낱장을 고른다',
      rows: [
        [{ id: 'fr', title: '영수증을 가져온다', tag: 'FROM, JOIN' }],
        [{ id: 'wh', title: '낱장을 거른다', tag: 'WHERE', text: '참인 것만 남는다' }],
      ],
    },
    {
      title: '묶을까, 낱장으로 둘까',
      rows: [
        [{ id: 'q', title: '낱장도 봐야 하나?', ask: true }],
        [
          { id: 'gb', title: '봉투에 담는다', tag: 'GROUP BY', text: '묶음마다 한 줄' },
          {
            id: 'ov',
            title: '낱장에 적는다',
            tag: '윈도 함수',
            text: 'PARTITION BY로 나눈다',
            tone: 'link',
          },
        ],
        [
          { id: 'ag', title: '봉투 겉에 적는다', tag: '집계 함수', text: 'COUNT, SUM, AVG' },
          {
            id: 'rk',
            title: '순위를 매긴다',
            tag: 'ROW_NUMBER',
            text: '1번만 고르면 묶음마다 하나',
          },
        ],
        [
          { id: 'hv', title: '봉투를 거른다', tag: 'HAVING', text: '합계가 큰 것만' },
          {
            id: 'su',
            title: '감싸서 거른다',
            tag: '서브쿼리, CTE',
            text: '아직 매기기 전이라 바로는 못 거른다',
          },
        ],
      ],
    },
    {
      title: '답을 낸다',
      rows: [[{ id: 'ob', title: '줄 세우고 자른다', tag: 'ORDER BY, LIMIT' }]],
    },
  ],
  edges: [
    { from: 'fr', to: 'wh' },
    { from: 'wh', to: 'q' },
    { from: 'q', to: 'gb', label: '아니다' },
    { from: 'q', to: 'ov', label: '그렇다' },
    { from: 'gb', to: 'ag' },
    { from: 'ag', to: 'hv' },
    { from: 'ov', to: 'rk' },
    { from: 'rk', to: 'su' },
    { from: 'hv', to: 'ob' },
    { from: 'su', to: 'ob' },
  ],
};

const APART: IStage[] = [
  {
    title: '같은 값이 있을 때: 50, 30, 30, 20',
    rows: [
      {
        parts: [
          { title: '1, 2, 3, 4', tag: 'ROW_NUMBER' },
          { title: '1, 2, 2, 4', tag: 'RANK' },
          { title: '1, 2, 2, 3', tag: 'DENSE_RANK' },
        ],
      },
    ],
  },
  {
    title: '모르는 값',
    rows: [
      {
        parts: [
          { title: '찾을 때', tag: 'IS NULL', text: 'NULL은 등호로 못 찾는다' },
          {
            title: '목록에 섞이면 텅 빈다',
            tag: 'NOT IN',
            text: '대신 NOT EXISTS',
            tone: 'accent',
          },
        ],
      },
      {
        parts: [
          { title: '건너뛰고 센다', tag: 'COUNT(컬럼)', text: '줄 수는 COUNT(*)' },
          { title: '짝 없는 줄이 사라진다', tag: 'LEFT JOIN', text: '조건은 ON에', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '자주 묻는 합계',
    rows: [
      {
        parts: [
          {
            title: '저녁마다 마감 전표',
            tag: '요약 표',
            text: '하루 치를 미리 센다',
            tone: 'link',
          },
          { title: '더하지 않고 덮어쓴다', tag: 'UPSERT', text: '두 번 돌아도 같다' },
        ],
      },
      {
        parts: [{ title: '답을 저장해 둔다', tag: '머티리얼라이즈드 뷰', text: '전부 다시 센다' }],
      },
    ],
  },
  {
    title: '앞뒤를 볼 때',
    rows: [
      {
        parts: [
          { title: '앞 줄의 값', tag: 'LAG' },
          { title: '한 줄씩 쌓기', tag: 'ROWS', text: '없으면 같은 값까지 더한다' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
