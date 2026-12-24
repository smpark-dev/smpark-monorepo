import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '원고와 지시서 읽기',
    next: '둘을 합쳐 붙일 것만 고른다',
    rows: [
      {
        parts: [
          { title: '원고', tag: 'HTML → DOM', text: '무엇이 있나' },
          { title: '꾸밈 지시서', tag: 'CSS → CSSOM', text: '어떻게 보이나' },
        ],
      },
    ],
  },
  {
    title: '붙일 것만 고르기',
    next: '크기와 자리를 잰다',
    rows: [
      {
        parts: [
          {
            title: '포스터에 실릴 목록',
            tag: '렌더 트리',
            text: 'display: none은 빠진다',
            tone: 'link',
          },
        ],
      },
    ],
  },
  {
    title: '재고, 칠하고, 겹치기',
    rows: [
      {
        chain: true,
        parts: [
          { title: '자리 재기', tag: '레이아웃', text: '위치와 크기' },
          { title: '칠하기', tag: '페인트', text: '색과 글자' },
          { title: '투명 필름 겹치기', tag: '합성', text: '화면에 나온다', tone: 'accent' },
        ],
      },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '고치면 어디부터 다시 하나',
    from: [3],
    rows: [
      {
        parts: [
          { title: '크기·위치를 바꿈', tag: '리플로우', text: '레이아웃부터 전부' },
          { title: '색만 바꿈', tag: '리페인트', text: '칠하기부터' },
          {
            title: '필름만 움직임',
            tag: 'transform · opacity',
            text: '합성만. 가장 싸다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '스크립트가 끼어들 때',
    from: [1],
    rows: [
      {
        parts: [
          { title: '그냥 둔다', tag: 'script', text: '원고 읽기를 멈춘다' },
          { title: '다 읽은 뒤 차례로', tag: 'defer', text: '대부분 이것', tone: 'accent' },
          { title: '받는 대로 바로', tag: 'async', text: '순서를 모른다' },
        ],
      },
      { parts: [{ title: '지시서가 올 때까지 그리지 않는다', tag: '렌더링 차단 CSS' }] },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
