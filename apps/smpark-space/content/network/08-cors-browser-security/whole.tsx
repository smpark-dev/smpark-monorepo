import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '다른 동의 물건을 보려 한다',
      rows: [
        [{ id: 'o', title: '같은 동인가?', tag: '출처', text: '스킴 + 도메인 + 포트', ask: true }],
        [
          { id: 'ok0', title: '그냥 본다', tag: '동일 출처' },
          {
            id: 'pf',
            title: '미리 물어볼 요청인가?',
            tag: '동일 출처 정책',
            text: '폼으로 못 만드는 모양인가',
            ask: true,
          },
        ],
        [
          { id: 'ask', title: '먼저 물어본다', tag: '프리플라이트', text: 'OPTIONS' },
          { id: 'req', title: '요청을 보낸다', tag: '실제 요청' },
        ],
        [
          {
            id: 'h',
            title: '이 동은 괜찮다고 했나?',
            tag: '허락 헤더',
            text: 'Access-Control-Allow-Origin',
            ask: true,
          },
        ],
        [
          { id: 'y', title: '읽게 해 준다', tag: 'CORS 허용', tone: 'link' },
          {
            id: 'n',
            title: '브라우저가 막는다',
            tag: 'CORS 오류',
            text: '서버는 이미 답했을 수 있다',
            tone: 'accent',
          },
        ],
      ],
    },
  ],
  edges: [
    { from: 'o', to: 'ok0', label: '같다' },
    { from: 'o', to: 'pf', label: '다르다' },
    { from: 'pf', to: 'ask', label: '그렇다' },
    { from: 'pf', to: 'req', label: '아니다' },
    { from: 'ask', to: 'req', label: '허락하면' },
    { from: 'req', to: 'h' },
    { from: 'h', to: 'y', label: '그렇다' },
    { from: 'h', to: 'n', label: '아니다' },
    { from: 'ask', to: 'n', label: '거절하면', side: 'left' },
  ],
};

const APART: IStage[] = [
  {
    title: '집 안에 숨어드는 공격',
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

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
