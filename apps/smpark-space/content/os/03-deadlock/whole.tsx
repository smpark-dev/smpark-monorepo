import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '둘이 서로 기다린다',
      rows: [
        [
          { id: 'a', title: '철수가 쥔다', tag: '포크(A 잠금)' },
          { id: 'b', title: '영희가 쥔다', tag: '나이프(B 잠금)' },
        ],
        [
          { id: 'w1', title: '철수는 나이프를 기다린다', tag: '대기' },
          { id: 'w2', title: '영희는 포크를 기다린다', tag: '대기' },
        ],
        [
          {
            id: 'd',
            title: '아무도 놓지 않는다',
            tag: '교착 상태',
            text: '영원히 멈춘다',
            tone: 'accent',
          },
        ],
      ],
    },
    {
      title: '이미 멈췄다면',
      apart: true,
      rows: [
        [
          { id: 'f', title: '꼬리를 문 것을 찾는다', tag: '교착 상태 감지', text: 'DB가 한다' },
          { id: 'rb', title: '한쪽을 되돌린다', tag: '롤백', text: '나머지는 간다' },
        ],
        [
          {
            id: 'rt',
            title: '처음부터 다시 한다',
            tag: '재시도',
            text: '애플리케이션이 한다',
            tone: 'accent',
          },
        ],
      ],
    },
  ],
  edges: [
    { from: 'a', to: 'w1', label: '쥔 채로' },
    { from: 'b', to: 'w2', label: '쥔 채로' },
    { from: 'w1', to: 'b', label: '놓아야 풀린다', back: true },
    { from: 'w2', to: 'a', label: '놓아야 풀린다', back: true },
    { from: 'w1', to: 'd' },
    { from: 'w2', to: 'd' },
    { from: 'f', to: 'rb' },
    { from: 'rb', to: 'rt' },
  ],
};

const APART: IStage[] = [
  {
    title: '네 가지가 모두 맞아야 생긴다',
    rows: [
      {
        parts: [
          { title: '하나를 한 명만', tag: '상호 배제' },
          { title: '쥔 채로 기다린다', tag: '점유 대기' },
        ],
      },
      {
        parts: [
          { title: '빼앗을 수 없다', tag: '비선점' },
          { title: '서로 꼬리를 문다', tag: '순환 대기', text: '가장 깨기 쉽다', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '막기: 하나만 깨면 된다',
    rows: [
      {
        parts: [
          {
            title: '모두 포크부터 집는다',
            tag: '같은 순서로 잠그기',
            text: '순환 대기를 깬다',
            tone: 'accent',
          },
          { title: '오래 못 잡으면 놓는다', tag: '시간 제한' },
        ],
      },
    ],
  },
  {
    title: '비슷하지만 다른 것',
    rows: [
      {
        parts: [
          { title: '한 명만 계속 밀린다', tag: '기아 상태' },
          { title: '움직이는데 나아가지 못한다', tag: '라이브락' },
        ],
      },
    ],
  },
  {
    title: '자물쇠가 없어도',
    rows: [
      {
        parts: [
          {
            title: '접시가 모자라 모두 멈춘다',
            tag: '커넥션 풀 고갈',
            text: '쥔 채로 또 빌리지 않는다',
            tone: 'accent',
          },
          { title: '누가 무엇을 기다리나', tag: '스레드 덤프', text: '다시 켜기 전에' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
