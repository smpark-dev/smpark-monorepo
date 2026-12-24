import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '방마다 정리해 둔다',
      rows: [
        [
          { id: 'm1', title: 'app.js', tag: '모듈' },
          { id: 'm2', title: 'cart.js', tag: '모듈' },
          { id: 'm3', title: 'chart.js', tag: '모듈', text: '무겁고 가끔 쓴다' },
        ],
      ],
    },
    {
      title: '번들러',
      rows: [
        [
          {
            id: 'fol',
            title: 'import를 끝까지 따라간다',
            tag: '의존 관계',
            text: '실행하지 않고 안다(ES 모듈)',
            tone: 'link',
          },
        ],
        [{ id: 'use', title: '쓰는 코드인가?', tag: '트리 셰이킹', ask: true }],
        [
          { id: 'drop', title: '버린다', tag: '안 쓰는 export' },
          { id: 'now', title: '당장 필요한가?', tag: '코드 분할', ask: true },
        ],
        [
          {
            id: 'first',
            title: '첫 상자',
            tag: '첫 화면 번들',
            text: '압축, 이름에 해시',
            tone: 'accent',
          },
          { id: 'later', title: '나중 상자', tag: '조각', text: 'import()로 부른 것' },
        ],
      ],
    },
    {
      title: '손님의 브라우저',
      rows: [
        [
          { id: 'show', title: '첫 화면이 뜬다', tag: '빠른 시작', tone: 'accent' },
          { id: 'click', title: '누를 때 받는다', tag: '동적 import' },
        ],
      ],
    },
  ],
  edges: [
    { from: 'm1', to: 'fol' },
    { from: 'm2', to: 'fol' },
    { from: 'm3', to: 'fol' },
    { from: 'fol', to: 'use' },
    { from: 'use', to: 'drop', label: '아니다' },
    { from: 'use', to: 'now', label: '그렇다' },
    { from: 'now', to: 'first', label: '그렇다' },
    { from: 'now', to: 'later', label: '아니다' },
    { from: 'first', to: 'show' },
    { from: 'later', to: 'click' },
  ],
};

const APART: IStage[] = [
  {
    title: '짐을 적는 두 방법',
    rows: [
      {
        parts: [
          {
            title: '표준',
            tag: 'ES 모듈',
            text: 'import. 실행 전에 안다. 원본과 이어진 값',
            tone: 'accent',
          },
          {
            title: 'Node.js의 옛 방식',
            tag: 'CommonJS',
            text: 'require. 실행 중에 부른다. 그때의 값',
          },
        ],
      },
    ],
  },
  {
    title: '못 버리는 까닭',
    rows: [
      {
        parts: [
          {
            title: '불러오기만 해도 일이 생긴다',
            tag: '부수 효과',
            text: 'sideEffects로 알려 준다',
          },
          { title: '서로를 부른다', tag: '순환 참조', text: '함께 쓰는 것을 셋째 파일로' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
