import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '갈래가 나뉘었나?',
    next: '양쪽이 모두 앞서 있으면 골라서 합친다',
    rows: [
      {
        parts: [
          { title: '한쪽만 앞섬', tag: 'fast-forward', text: '빨리 감기. 이름표만 옮긴다' },
          {
            title: '양쪽 다 앞섬',
            tag: '공통 조상',
            text: '갈라지기 직전과 비교한다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '세 가지 방법',
    next: '같은 곳을 서로 다르게 고쳤다면',
    rows: [
      {
        parts: [
          {
            title: '만난 자리를 남긴다',
            tag: '머지 커밋',
            text: '부모가 둘. 흐름이 그대로',
            tone: 'accent',
          },
          { title: '한 장으로 줄인다', tag: '스쿼시', text: 'PR 하나가 커밋 하나' },
          { title: '뒤에 다시 찍는다', tag: '리베이스', text: '한 줄. 번호가 바뀐다' },
        ],
      },
    ],
  },
  {
    title: '사람이 고르기',
    next: '충돌이 있었든 없었든',
    rows: [
      {
        chain: true,
        parts: [
          { title: '표시된 곳', tag: '충돌', text: 'Git의 질문이다' },
          { title: '맞게 고친다', text: '모르면 물어본다' },
          { title: '마친다', tag: 'add → commit', text: '리베이스는 --continue', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '합친 결과로 테스트',
    rows: [
      {
        parts: [
          {
            title: '글자는 안 부딪혀도 뜻이 어긋날 수 있다',
            tag: 'CI',
            text: '합친 코드로 다시 확인한다',
            tone: 'link',
          },
        ],
      },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '꼭 지킬 것',
    from: [2],
    rows: [
      {
        parts: [
          { title: '남이 받아 간 커밋은', tag: '리베이스 금지', text: '기록이 어긋난다' },
          {
            title: '내 브랜치를 덮어쓸 때',
            tag: '강제 푸시',
            text: '--force-with-lease로. 모르는 커밋이 있으면 멈춘다',
          },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
