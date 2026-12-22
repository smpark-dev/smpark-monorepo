import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '재기',
    next: '느린 것부터 고친다',
    rows: [
      {
        parts: [
          { title: '원인 찾기', tag: 'Lighthouse', text: '실험실' },
          {
            title: '진짜 손님의 값',
            tag: '실제 사용자 데이터',
            text: '75번째 기준',
            tone: 'accent',
          },
        ],
      },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '음식이 언제 나오나: LCP 2.5초',
    rows: [
      {
        chain: true,
        parts: [
          { title: '첫 응답', tag: 'CDN, SSG' },
          { title: '먼저 부른다', tag: 'fetchpriority' },
          { title: '작게 받는다', tag: 'WebP, srcset', tone: 'accent' },
        ],
      },
      {
        parts: [
          { title: '그리기를 막지 않는다', tag: 'defer' },
          { title: '아래쪽 이미지만 나중에', tag: '지연 로딩' },
        ],
      },
    ],
  },
  {
    title: '부르면 바로 오나: INP 200ms',
    rows: [
      {
        chain: true,
        parts: [
          { title: '기다린 시간', tag: '긴 작업', text: '쪼갠다' },
          { title: '처리한 시간', tag: '핸들러', text: '급한 것부터' },
          { title: '그린 시간', tag: '렌더링', text: '바뀌는 수를 줄인다' },
        ],
      },
    ],
  },
  {
    title: '상이 흔들리지 않나: CLS 0.1',
    rows: [
      {
        parts: [
          { title: '자리를 미리', tag: 'width, height' },
          { title: '늦게 오는 광고', tag: '최소 높이' },
          { title: '움직임은', tag: 'transform' },
        ],
      },
    ],
  },
  {
    title: '세 가지를 합쳐',
    rows: [
      {
        parts: [
          {
            title: '손님이 느끼는 속도',
            tag: 'Core Web Vitals',
            text: 'LCP, INP, CLS',
            tone: 'link',
          },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
