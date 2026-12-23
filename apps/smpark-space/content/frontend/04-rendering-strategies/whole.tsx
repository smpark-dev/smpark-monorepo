import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: 'HTML을 언제, 어디서 만드나',
      rows: [
        [{ id: 'q1', title: '모두에게 같은 화면인가?', ask: true }],
        [
          { id: 'q2', title: '얼마나 새것이어야 하나?', ask: true },
          { id: 'q3', title: '검색에 나오나?', tag: 'SEO', text: '첫 화면 속도도', ask: true },
        ],
        [
          { id: 'ssg', title: '도시락', tag: 'SSG', text: '빌드할 때 만들어 CDN에', tone: 'link' },
          { id: 'isr', title: '때마다 새 도시락', tag: 'ISR', text: '정한 시간이 지나면' },
        ],
        [
          {
            id: 'ssr',
            title: '주문 즉시 조리',
            tag: 'SSR',
            text: '요청마다 서버에서',
            tone: 'accent',
          },
          { id: 'csr', title: '밀키트', tag: 'CSR', text: '브라우저에서. 처음은 빈 화면' },
        ],
      ],
    },
    {
      title: '가게에서 만든 화면이 도착하면',
      apart: true,
      rows: [
        [
          { id: 'h1', title: '볶음밥이 보인다', tag: 'HTML', text: '아직 못 누른다' },
          {
            id: 'h2',
            title: '수저가 온다',
            tag: '하이드레이션',
            text: '클릭을 연결한다',
            tone: 'accent',
          },
        ],
        [
          {
            id: 'hq',
            title: '가게와 집의 결과가 같나?',
            text: '시각, 무작위 값, window',
            ask: true,
          },
        ],
        [
          { id: 'hy', title: '버튼이 움직인다', tag: '완성', tone: 'link' },
          { id: 'hn', title: '다시 그린다', tag: '하이드레이션 오류' },
        ],
      ],
    },
  ],
  edges: [
    { from: 'q1', to: 'q2', label: '같다' },
    { from: 'q1', to: 'q3', label: '다르다' },
    { from: 'q2', to: 'ssg', label: '거의 안 바뀜' },
    { from: 'q2', to: 'isr', label: '가끔 바뀜' },
    { from: 'q2', to: 'ssr', label: '늘 새것', side: 'left' },
    { from: 'q3', to: 'ssr', label: '그렇다' },
    { from: 'q3', to: 'csr', label: '아니다' },
    { from: 'h1', to: 'h2' },
    { from: 'h2', to: 'hq' },
    { from: 'hq', to: 'hy', label: '같다' },
    { from: 'hq', to: 'hn', label: '다르다' },
  ],
};

const APART: IStage[] = [
  {
    title: '도시락을 새로 만들기: ISR',
    rows: [
      {
        chain: true,
        parts: [
          { title: '60초가 지났다' },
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
    title: '집에서 주소 바꾸기',
    rows: [
      {
        parts: [
          { title: '주소창의 글자만 바꾼다', tag: 'History API', text: '가게에 묻지 않는다' },
          {
            title: '모르는 주소가 오면',
            tag: 'index.html',
            text: '안 그러면 새로 고칠 때 404',
            tone: 'accent',
          },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
