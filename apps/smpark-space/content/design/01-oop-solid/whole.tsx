import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '콘센트처럼 만들기',
    rows: [
      {
        parts: [
          { title: '전선은 벽 속에', tag: '캡슐화', text: '정해진 방법으로만 바꾼다' },
          { title: '이 모양이면 꽂힌다', tag: '추상화', text: '할 수 있는 일만 약속' },
        ],
      },
      {
        parts: [
          {
            title: '무엇이든 갈아 끼운다',
            tag: '다형성',
            text: '같은 약속, 다른 구현',
            tone: 'accent',
          },
        ],
      },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '다시 쓰는 두 방법',
    rows: [
      {
        parts: [
          { title: '물려받는다', tag: '상속', text: '단단히 묶인다' },
          { title: '부품으로 갖는다', tag: '조합', text: '먼저 생각할 방법', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '바뀌어도 덜 흔들리게: SOLID',
    rows: [
      {
        parts: [
          { title: '바뀌는 이유는 하나', tag: 'S 단일 책임' },
          { title: '고치지 않고 더한다', tag: 'O 개방-폐쇄' },
        ],
      },
      {
        parts: [
          { title: '자식도 약속을 지킨다', tag: 'L 리스코프 치환' },
          { title: '필요한 약속만', tag: 'I 인터페이스 분리' },
        ],
      },
      { parts: [{ title: '구현이 아니라 약속에 기댄다', tag: 'D 의존성 역전', tone: 'accent' }] },
    ],
  },
  {
    title: '그래서 목표는',
    rows: [
      {
        parts: [
          { title: '서로 느슨하게', tag: '결합도 낮게' },
          { title: '관련된 것끼리', tag: '응집도 높게', tone: 'accent' },
          { title: '바뀔 곳에만', text: '지나친 추상화는 피한다' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
