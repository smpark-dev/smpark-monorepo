import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '출입 규칙',
    next: '그래도 읽게 해 주고 싶다면',
    rows: [
      {
        parts: [
          {
            title: '남의 집 안은 못 본다',
            tag: '동일 출처 정책',
            text: '브라우저가 지킨다',
            tone: 'accent',
          },
          { title: '같은 동의 기준', tag: '출처', text: '스킴 + 도메인 + 포트' },
        ],
      },
    ],
  },
  {
    title: '출입 허가증: CORS',
    rows: [
      {
        chain: true,
        parts: [
          { title: '먼저 물어본다', tag: '프리플라이트', text: '데이터를 바꿀 수 있는 요청만' },
          { title: '이 동은 괜찮아요', tag: '허락 헤더', text: '서버가 답한다' },
          { title: '읽게 해 준다', tag: 'CORS', text: '아니면 브라우저가 막는다', tone: 'accent' },
        ],
      },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '집 안에 숨어드는 공격',
    from: [1],
    rows: [
      {
        chain: true,
        parts: [
          { title: '남의 스크립트가 실행', tag: 'XSS', text: '우리 사이트인 척' },
          {
            title: '글로만 보이게',
            tag: '이스케이프',
            text: 'CSP, HttpOnly도 함께',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '주인 몰래 심부름',
    from: [1],
    rows: [
      {
        chain: true,
        parts: [
          { title: '쿠키가 저절로 붙는다', tag: 'CSRF', text: '다른 사이트가 요청' },
          {
            title: '다른 데서는 안 붙게',
            tag: 'SameSite',
            text: 'CSRF 토큰도 함께',
            tone: 'accent',
          },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
