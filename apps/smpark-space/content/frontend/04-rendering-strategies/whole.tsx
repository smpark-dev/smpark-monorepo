import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: 'HTML을 언제, 어디서 만드나',
    rows: [
      {
        parts: [
          { title: '밀키트', tag: 'CSR', text: '브라우저에서. 처음은 빈 화면' },
          {
            title: '주문 즉시 조리',
            tag: 'SSR',
            text: '요청마다 서버에서. 늘 새것',
            tone: 'accent',
          },
          { title: '도시락', tag: 'SSG', text: '빌드할 때 만들어 CDN에 둔다', tone: 'link' },
        ],
      },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '가게에서 만든 화면은 (SSR · SSG)',
    rows: [
      {
        chain: true,
        parts: [
          { title: '볶음밥이 보인다', tag: 'HTML', text: '아직 못 누른다' },
          { title: '수저가 온다', tag: '하이드레이션', text: '클릭을 연결한다', tone: 'accent' },
          { title: '먹는다', text: '버튼이 움직인다' },
        ],
      },
      {
        parts: [
          {
            title: '가게와 집의 결과가 다르면',
            tag: '하이드레이션 오류',
            text: '시각, 무작위 값, window',
          },
        ],
      },
    ],
  },
  {
    title: '도시락을 새로 만들기',
    rows: [
      {
        chain: true,
        parts: [
          { title: '60초가 지났다', tag: 'ISR' },
          { title: '첫 손님', text: '있던 것을 받는다' },
          { title: '다음 손님', text: '새것을 받는다', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '조리법을 보내지 않기',
    rows: [
      {
        parts: [
          {
            title: '코드가 가게에만 남는다',
            tag: '서버 컴포넌트',
            text: '누르는 동작은 못 한다',
            tone: 'accent',
          },
          { title: '움직이는 부분', tag: '클라이언트 컴포넌트', text: "'use client'" },
        ],
      },
    ],
  },
  {
    title: '고를 때 묻는 것',
    rows: [
      {
        parts: [
          { title: '모두에게 같은가?' },
          { title: '얼마나 새것이어야 하나?' },
          { title: '검색에 나와야 하나?', tag: 'SEO' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
