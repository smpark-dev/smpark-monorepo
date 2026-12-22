import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '요구사항과 어림 계산',
    next: '만드는 길',
    rows: [
      {
        parts: [
          {
            title: '물어보는 사람이 100배',
            tag: '읽기 위주',
            text: '쓰기 초당 100, 읽기 초당 1만',
          },
        ],
      },
    ],
  },
  {
    title: '만들기',
    next: '여는 길',
    rows: [
      {
        chain: true,
        parts: [
          { title: '긴 주소를 맡긴다', tag: 'POST' },
          { title: '겹치지 않는 번호', tag: '고유 id', text: '서버마다 범위' },
          { title: '짧게 적는다', tag: 'Base62', text: '7글자', tone: 'accent' },
        ],
      },
      { parts: [{ title: '장부에 적는다', tag: 'DB', text: '마지막에 막는 유일 제약' }] },
    ],
  },
  {
    title: '열기',
    rows: [
      {
        chain: true,
        parts: [
          { title: '짧은 번호를 말한다', tag: 'GET' },
          { title: '먼저 본다', tag: '캐시', text: '없으면 DB' },
          { title: '저기로 가세요', tag: '리다이렉트', tone: 'accent' },
        ],
      },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '어떻게 가라고 할까',
    from: [3],
    rows: [
      {
        parts: [
          { title: '브라우저가 기억', tag: '301', text: '부하는 줄고 통계는 놓친다' },
          { title: '매번 묻는다', tag: '302', text: '정확히 센다' },
        ],
      },
    ],
  },
  {
    title: '많이 와도 버티기',
    from: [3],
    rows: [
      {
        parts: [
          { title: '서버 늘리기', tag: '로드밸런서' },
          { title: '장부 나누기', tag: '샤딩' },
          { title: '클릭 세기', tag: '메시지 큐', text: '나중에 따로' },
        ],
      },
    ],
  },
  {
    title: '나쁘게 쓰는 사람 막기',
    from: [2],
    rows: [
      {
        parts: [
          { title: '너무 많이 만들면', tag: '처리율 제한' },
          { title: '다음 번호를 못 맞히게', tag: '섞기', tone: 'accent' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
