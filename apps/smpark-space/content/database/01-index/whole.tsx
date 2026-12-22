import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '“수아”를 찾아 줘',
      rows: [
        [
          {
            id: 'q',
            title: '어떻게 찾을까?',
            tag: '옵티마이저',
            text: 'EXPLAIN으로 고른 길을 본다',
            ask: true,
          },
        ],
        [
          {
            id: 'i',
            title: '가나다순 찾아보기',
            tag: '인덱스',
            text: '값 + 행의 위치',
            tone: 'link',
          },
          {
            id: 'f',
            title: '처음부터 끝까지',
            tag: '풀 테이블 스캔',
            text: '모두 읽는다',
            tone: 'accent',
          },
        ],
        [{ id: 'b1', title: '맨 위에서 갈래 하나', tag: 'B-트리', text: '수백 갈래' }],
        [{ id: 'b2', title: '맨 아래에서 위치 찾기', tag: '리프' }],
        [{ id: 'cov', title: '필요한 값이 다 있나?', tag: '커버링 인덱스', ask: true }],
        [
          { id: 'row', title: '그 쪽만 편다', tag: '테이블' },
          { id: 'done', title: '답을 준다', tag: '결과', tone: 'link' },
        ],
      ],
    },
  ],
  edges: [
    { from: 'q', to: 'i', label: '쓸 수 있다' },
    { from: 'q', to: 'f', label: '못 쓴다' },
    { from: 'i', to: 'b1' },
    { from: 'b1', to: 'b2' },
    { from: 'b2', to: 'cov' },
    { from: 'cov', to: 'row', label: '아니다' },
    { from: 'cov', to: 'done', label: '그렇다' },
    { from: 'row', to: 'done' },
    { from: 'f', to: 'done' },
  ],
};

const APART: IStage[] = [
  {
    title: '어디에 만들까',
    rows: [
      {
        parts: [
          {
            title: '값이 다양한 칸',
            tag: '카디널리티 높음',
            text: '몇 줄로 좁혀진다',
            tone: 'accent',
          },
          { title: '공짜가 아니다', tag: '쓰기 비용', text: '적을 때마다 찾아보기도 고친다' },
        ],
      },
    ],
  },
  {
    title: '성과 이름처럼 묶기',
    rows: [
      {
        parts: [
          {
            title: '앞 칸부터 정렬된다',
            tag: '복합 인덱스',
            text: '=로 찾는 칸을 앞에, 범위와 정렬은 뒤에',
            tone: 'link',
          },
        ],
      },
    ],
  },
  {
    title: '있어도 못 쓰는 때',
    rows: [
      {
        parts: [
          { title: '끝 글자만 앎', tag: "LIKE '%아'" },
          { title: '바꿔서 비교', tag: 'YEAR(날짜)', text: '범위로 바꿔 묻는다' },
        ],
      },
    ],
  },
  {
    title: '특별한 찾아보기',
    rows: [
      {
        parts: [
          {
            title: '본문이 그 순서로 놓임',
            tag: '클러스터드 인덱스',
            text: 'MySQL은 기본 키 순서',
          },
        ],
      },
    ],
  },
  {
    title: '더 작고 빠르게',
    rows: [
      {
        parts: [
          { title: '필요한 줄만 적는다', tag: '부분 인덱스', text: 'WHERE를 붙여 만든다' },
          { title: '정렬된 순서로 만든다', tag: 'ORDER BY + LIMIT', text: '앞의 20개만 읽는다' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
