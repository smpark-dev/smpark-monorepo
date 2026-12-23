import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '읽고 하나씩 이어 쓴다',
      rows: [
        [
          {
            id: 'tk',
            title: '글을 작은 조각으로',
            tag: '토큰',
            text: '비용과 시간도 이 수로',
            tone: 'link',
          },
        ],
        [
          {
            id: 'ctx',
            title: '책상 위에 올린다',
            tag: '컨텍스트 창',
            text: '규칙 + 대화 + 자료 + 답. 크기가 정해져 있다',
            tone: 'accent',
          },
        ],
        [{ id: 'p', title: '다음 조각마다 점수', tag: '확률' }],
        [{ id: 'g', title: '하나를 고른다', tag: '생성', text: '고르게 할지는 temperature' }],
        [{ id: 'q', title: '끝났나?', tag: '반복', ask: true }],
        [{ id: 'a', title: '답이 나온다', tag: 'LLM의 답', tone: 'link' }],
      ],
    },
  ],
  edges: [
    { from: 'tk', to: 'ctx' },
    { from: 'ctx', to: 'p' },
    { from: 'p', to: 'g' },
    { from: 'g', to: 'q' },
    { from: 'q', to: 'ctx', label: '붙이고 다시 읽는다', back: true },
    { from: 'q', to: 'a', label: '끝' },
  ],
};

const APART: IStage[] = [
  { title: '이 이어 쓰기 선수가', rows: [{ parts: [{ title: 'LLM', tag: '대규모 언어 모델' }] }] },
  {
    title: '그럴듯한 거짓말',
    rows: [
      {
        chain: true,
        parts: [
          { title: '맞는 말이 아니라 어울리는 말', tag: '환각' },
          { title: '자료를 주고 검증한다', text: '모르면 모른다고 하게', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '책상이 좁을 때',
    rows: [
      {
        parts: [
          { title: '지난 대화를 기억하지 못한다', text: '프로그램이 매번 다시 보낸다' },
          { title: '줄이거나 골라 넣는다', tag: '요약 · 검색' },
        ],
      },
    ],
  },
  {
    title: '이 선수가 만들어진 과정',
    rows: [
      {
        parts: [
          { title: '책을 많이 읽었다', tag: '학습', text: '트랜스포머 구조' },
          { title: '읽은 날까지만 안다', tag: '지식 기준일' },
          { title: '더 가르칠 수도 있다', tag: '미세 조정' },
        ],
      },
    ],
  },
  {
    title: '누구에게 맡길까',
    rows: [
      {
        parts: [
          { title: '말을 다루는 일', tag: 'LLM', text: '요약, 분류' },
          { title: '늘 정확해야 하는 일', tag: '일반 코드', text: '계산, 조회', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '어려운 문제를 만나면',
    rows: [
      { parts: [{ title: '연습장에 먼저 풀어 본다', tag: '추론 모델', text: '느리고 비싸다' }] },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
