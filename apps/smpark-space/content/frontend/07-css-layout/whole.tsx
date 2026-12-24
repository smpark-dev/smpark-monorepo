import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '물건 하나: 박스 모델',
    next: '물건을 늘어놓는다',
    rows: [
      {
        parts: [
          { title: '그림', tag: 'content' },
          { title: '여백 종이', tag: 'padding' },
          { title: '틀', tag: 'border' },
          { title: '옆과의 간격', tag: 'margin' },
        ],
      },
      {
        parts: [
          { title: '적은 폭이 틀까지', tag: 'border-box', text: '300px면 300px', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '늘어놓기',
    next: '손님의 화면이 다르면',
    rows: [
      {
        parts: [
          { title: '한 줄 선반', tag: 'Flexbox', text: '한 방향. 주축과 교차축' },
          { title: '칸 나뉜 수납장', tag: 'Grid', text: '가로와 세로', tone: 'accent' },
        ],
      },
      { parts: [{ title: '물건 사이', tag: 'gap' }] },
    ],
  },
  {
    title: '방 크기에 맞추기: 반응형',
    rows: [
      {
        parts: [
          { title: '작은 방부터', tag: '모바일 우선' },
          { title: '넓어지면 바꾼다', tag: '미디어 쿼리' },
          { title: '놓인 칸을 보고', tag: '컨테이너 쿼리' },
        ],
      },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '줄에서 빼서 붙이기: position',
    from: [2],
    rows: [
      {
        parts: [
          { title: '기준점이 된다', tag: 'relative' },
          { title: '기준 위에 붙는다', tag: 'absolute', text: '자리를 비운다' },
        ],
      },
      {
        parts: [
          { title: '화면에 붙는다', tag: 'fixed', text: '자리를 비운다' },
          { title: '밀려나려 하면 붙는다', tag: 'sticky', text: '자리를 지킨다' },
        ],
      },
      {
        parts: [{ title: '묶음 안에서만 순위', tag: '쌓임 맥락', text: 'z-index', tone: 'accent' }],
      },
    ],
  },
  {
    title: '규칙이 부딪히면',
    rows: [
      {
        chain: true,
        parts: [
          { title: '태그', tag: 'div' },
          { title: '클래스', tag: '.a' },
          { title: 'id', tag: '#a' },
          { title: '요소에 직접', tag: 'style' },
        ],
      },
      {
        parts: [
          {
            title: '뒤로 갈수록 이긴다',
            tag: '명시도',
            text: '같으면 나중에 적은 것',
            tone: 'link',
          },
        ],
      },
    ],
  },
  {
    title: '자리를 차지하는 방식',
    rows: [
      {
        parts: [
          { title: '한 줄을 다 쓴다', tag: 'block', text: '너비를 듣는다' },
          { title: '글자처럼 이어진다', tag: 'inline', text: '너비를 안 듣는다' },
        ],
      },
      {
        parts: [
          { title: '똑같이 나눈다', tag: 'flex: 1', text: '시작을 0으로 본다' },
          { title: '글자가 넘치면', tag: 'min-width: 0', text: '그래야 줄어든다', tone: 'accent' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
