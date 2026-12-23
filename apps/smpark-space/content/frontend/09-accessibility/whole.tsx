import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '무엇을 만드나',
      rows: [
        [
          {
            id: 'q',
            title: '맞는 태그가 있나?',
            tag: '시맨틱 HTML',
            text: 'button, a, h1, label',
            ask: true,
          },
        ],
        [
          { id: 'tag', title: '그 태그를 쓴다', text: '키보드와 이름이 딸려 온다', tone: 'link' },
          {
            id: 'aria',
            title: '역할과 상태를 적는다',
            tag: 'ARIA',
            text: '키보드 동작은 직접',
            tone: 'accent',
          },
        ],
      ],
    },
    {
      title: '쓸 수 있나 본다',
      rows: [
        [
          {
            id: 'kb',
            title: 'Tab으로 닿고 보이나?',
            tag: '포커스',
            text: ':focus-visible',
            ask: true,
          },
        ],
        [
          {
            id: 'nm',
            title: '이름이 읽히나?',
            tag: 'alt · label · aria-label',
            text: '꾸밈이면 비워 둔다',
            ask: true,
          },
        ],
        [
          {
            id: 'chk',
            title: '직접 써 본다',
            tag: '스크린 리더',
            text: 'Lighthouse, axe도',
            tone: 'accent',
          },
        ],
      ],
    },
    {
      title: '모달을 열면',
      apart: true,
      rows: [
        [
          { id: 'm1', title: '안으로 옮긴다', tag: '포커스 이동' },
          { id: 'm2', title: '밖으로 새지 않는다', tag: '포커스 가두기' },
          { id: 'm3', title: '누른 버튼으로', tag: '포커스 복귀', tone: 'accent' },
        ],
      ],
    },
  ],
  edges: [
    { from: 'q', to: 'tag', label: '있다' },
    { from: 'q', to: 'aria', label: '없다' },
    { from: 'tag', to: 'kb' },
    { from: 'aria', to: 'kb' },
    { from: 'kb', to: 'q', label: '아니다', back: true, side: 'left' },
    { from: 'kb', to: 'nm', label: '그렇다' },
    { from: 'nm', to: 'q', label: '아니다', back: true },
    { from: 'nm', to: 'chk', label: '그렇다' },
    { from: 'm1', to: 'm2' },
    { from: 'm2', to: 'm3' },
  ],
};

const APART: IStage[] = [
  {
    title: '바뀐 것을 귀로 알리기',
    rows: [
      {
        parts: [
          { title: '하던 말을 마친 뒤', tag: 'aria-live' },
          { title: '바로', tag: 'role="alert"' },
        ],
      },
    ],
  },
  {
    title: '눈에만 기대지 않기',
    rows: [
      {
        parts: [
          { title: '색만으로 알리지 않는다', tag: '글자도 함께' },
          { title: '글자와 배경 차이', tag: '명암 대비', text: '4.5:1 이상' },
        ],
      },
    ],
  },
  {
    title: '기준: 웹 접근성',
    rows: [
      {
        parts: [
          { title: '국제 기준', tag: 'WCAG', text: '보통 AA를 목표' },
          { title: '한국 기준', tag: 'KWCAG', text: '공공기관은 의무' },
        ],
      },
      {
        parts: [
          { title: '인식할 수 있게' },
          { title: '조작할 수 있게' },
          { title: '이해할 수 있게' },
          { title: '견고하게' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
