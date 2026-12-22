import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '멈추기까지',
    rows: [
      {
        parts: [
          { title: '철수는 포크를 쥔다', tag: 'A 잠금', text: '같은 순간에' },
          { title: '영희는 나이프를 쥔다', tag: 'B 잠금', text: '같은 순간에' },
        ],
      },
      {
        chain: true,
        parts: [
          { title: '상대가 놓기를 서로 기다린다', tag: '대기' },
          { title: '영원히 멈춤', tag: '교착 상태', tone: 'accent' },
        ],
      },
    ],
  },
];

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
    title: '이미 멈췄다면',
    rows: [
      {
        chain: true,
        parts: [
          { title: '찾는다', tag: '교착 상태 감지', text: 'DB가 한다' },
          { title: '한쪽을 되돌린다', tag: '롤백' },
          { title: '다시 해 본다', tag: '재시도', text: '애플리케이션이 한다', tone: 'accent' },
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
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
