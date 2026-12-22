import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '왜 두 장이 팔리나',
    next: 'DB에서 막는다',
    rows: [
      {
        chain: true,
        parts: [
          { title: '본다', text: '1장 남음' },
          { title: '생각한다', text: '팔아도 되네' },
          { title: '적는다', text: '0장. 둘 다 팔았다', tone: 'accent' },
        ],
      },
      {
        parts: [
          {
            title: '사이에 끼어든다',
            tag: '경쟁 상태',
            text: '서버가 여러 대면 프로그램 안의 잠금으로 못 막는다',
          },
        ],
      },
    ],
  },
  {
    title: '막는 방법 고르기',
    rows: [
      {
        parts: [
          {
            title: '확인하면서 바로 판다',
            tag: '조건부 UPDATE',
            text: '쪼갤 수 없는(원자적) 한 문장. 먼저 생각할 방법',
            tone: 'accent',
          },
        ],
      },
      {
        parts: [
          { title: '볼 때부터 잡고 있다', tag: '비관적 잠금', text: 'FOR UPDATE. 자주 부딪힐 때' },
          {
            title: '적기 전에 바뀌었나 본다',
            tag: '낙관적 잠금',
            text: 'version 비교. 드물게 부딪힐 때',
          },
        ],
      },
      { parts: [{ title: '서로 기다리다 멈춤', tag: '교착 상태', text: '늘 같은 순서로 잡는다' }] },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '한 서버만 해야 하는 일',
    from: [2],
    rows: [
      {
        parts: [
          {
            title: '공용 게시판에 표시',
            tag: '분산 잠금',
            text: 'Redis. 만료 시간과 내 고유값이 필요하다',
            tone: 'link',
          },
        ],
      },
    ],
  },
  {
    title: '같은 손님이 두 번 보냄',
    rows: [
      {
        chain: true,
        parts: [
          { title: '답을 못 받음', tag: '재시도', text: '막을 수 없다' },
          { title: '같은 접수 번호', tag: '멱등성 키', tone: 'accent' },
          { title: '처음 결과를 준다', tag: '멱등성', text: '한 번 한 것과 같다' },
        ],
      },
      {
        parts: [
          { title: '마지막 방어선', tag: '유일 제약(UNIQUE)', text: '결제 전에 번호부터 적는다' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
