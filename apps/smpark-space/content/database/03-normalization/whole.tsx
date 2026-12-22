import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '대상 찾기',
    next: '대상마다 테이블을 만든다',
    rows: [{ parts: [{ title: '회원, 상품, 주문', tag: 'ERD', text: '무엇과 무엇이 이어지나' }] }],
  },
  {
    title: '테이블과 키',
    next: '섞여 있는 이야기를 나눈다',
    rows: [
      {
        parts: [
          {
            title: '한 줄을 가리키는 값',
            tag: '기본 키',
            text: '이름이 아니라 번호로',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '같은 사실은 한 곳에: 정규화',
    next: '나눈 것을 다시 잇는다',
    rows: [
      {
        parts: [
          { title: '한 칸에 하나', tag: '1정규형' },
          { title: '키 일부에 기댄 것은 밖으로', tag: '2정규형' },
          { title: '한 다리 건넌 것도 밖으로', tag: '3정규형', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '관계 잇기',
    next: '재어 보니 너무 느리면',
    rows: [
      {
        parts: [
          { title: '다른 표의 번호를 적는다', tag: '외래 키', text: '1:N은 N쪽에' },
          { title: '여럿과 여럿', tag: '연결 테이블', text: 'N:M' },
        ],
      },
    ],
  },
  {
    title: '일부러 합치기',
    rows: [
      {
        parts: [
          {
            title: '측정한 뒤 꼭 필요한 곳만',
            tag: '반정규화',
            text: '집계 컬럼, 요약 테이블, 캐시',
            tone: 'accent',
          },
        ],
      },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '섞어 두면 생기는 사고: 이상 현상',
    from: [3],
    rows: [
      {
        parts: [
          { title: '고치다 엇갈린다', tag: '갱신 이상' },
          { title: '넣을 자리가 없다', tag: '삽입 이상' },
          { title: '함께 사라진다', tag: '삭제 이상' },
        ],
      },
    ],
  },
  {
    title: '마지막 방어선',
    from: [2],
    rows: [
      {
        parts: [
          { title: '비면 안 됨', tag: 'NOT NULL' },
          { title: '겹치면 안 됨', tag: 'UNIQUE' },
          { title: '음수 안 됨', tag: 'CHECK' },
        ],
      },
      {
        parts: [
          {
            title: '이 규칙들이',
            tag: '제약 조건',
            text: '코드에 버그가 있어도 막는다',
            tone: 'link',
          },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
