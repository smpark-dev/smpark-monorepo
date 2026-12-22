import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '찾아보기 만들기',
    next: '“수아”를 찾는다',
    rows: [
      {
        parts: [
          {
            title: '가나다순 + 쪽 번호',
            tag: '인덱스',
            text: '값을 정렬하고 행의 위치를 적는다',
            tone: 'link',
          },
        ],
      },
    ],
  },
  {
    title: '층층이 내려가기',
    next: '정말 이렇게 찾는지 확인한다',
    rows: [
      {
        chain: true,
        parts: [
          { title: '맨 위', tag: 'B-트리', text: '수백 갈래 중 하나' },
          { title: '맨 아래', text: '값과 위치' },
          { title: '본문', tag: '테이블', text: '그 쪽만 편다', tone: 'accent' },
        ],
      },
      {
        parts: [
          { title: '찾아보기가 없으면', tag: '풀 테이블 스캔', text: '처음부터 끝까지 다 읽는다' },
        ],
      },
    ],
  },
  {
    title: '물어보기',
    rows: [
      {
        parts: [
          {
            title: '어떻게 찾을 생각이야?',
            tag: 'EXPLAIN',
            text: '실행 계획을 보여 준다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '어디에 만들까',
    from: [1],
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
    from: [1],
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
    from: [3],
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
    from: [1],
    rows: [
      {
        parts: [
          {
            title: '본문이 그 순서로 놓임',
            tag: '클러스터드 인덱스',
            text: 'MySQL은 기본 키 순서',
          },
          { title: '본문을 안 펴도 됨', tag: '커버링 인덱스', text: '필요한 값이 다 있다' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
