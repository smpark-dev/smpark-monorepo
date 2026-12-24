import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '요리책으로 식당 열기',
    next: '식당에는 요리사가 필요하다',
    rows: [
      {
        chain: true,
        parts: [
          { title: '요리책', tag: '프로그램', text: '저장된 파일' },
          {
            title: '문을 연 식당',
            tag: '프로세스',
            text: '실행 중. 메모리를 따로 받는다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '식당 안에서',
    next: '화구는 몇 개뿐이라 번갈아 쓴다',
    rows: [
      { parts: [{ title: '요리사', tag: '스레드', text: '코드를 실행하는 흐름', tone: 'accent' }] },
      {
        parts: [
          {
            title: '함께 쓰는 냉장고',
            tag: '힙',
            text: '코드, 전역 데이터, 열어 둔 파일도',
            tone: 'link',
          },
          { title: '각자 쓰는 도마', tag: '스택', text: '하던 일의 기록. 레지스터도 각자' },
        ],
      },
    ],
  },
  {
    title: '화구 돌려 쓰기',
    rows: [
      {
        parts: [
          { title: '관리인', tag: '운영체제', text: '순서를 정한다' },
          { title: '화구', tag: 'CPU 코어', text: '한순간에 하나만' },
        ],
      },
      {
        parts: [
          {
            title: '치우고 다시 펼치기',
            tag: '컨텍스트 스위칭',
            text: '그동안 요리는 멈춘다. 요리사가 많다고 늘 빠르지 않다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '식당을 늘릴까, 요리사를 늘릴까',
    from: [2],
    rows: [
      {
        parts: [
          { title: '식당 하나 더', tag: '프로세스 분리', text: '사고가 번지지 않는다. 무겁다' },
          {
            title: '요리사 한 명 더',
            tag: '멀티스레드',
            text: '가볍고 나누기 쉽다. 사고가 번진다',
          },
        ],
      },
      {
        parts: [
          { title: '식당끼리 주고받기', tag: 'IPC', text: '정해진 통로가 필요하다' },
          { title: '같은 재료를 동시에', tag: '동기화', text: '2장에서 막는 법을 배운다' },
        ],
      },
    ],
  },
  {
    title: '요리사를 미리 뽑아 두기',
    rows: [{ parts: [{ title: '몇 명을 둘까', tag: '스레드 풀', text: '기다림이 길면 많이' }] }],
  },
  {
    title: '함께 한다는 두 가지 뜻',
    rows: [
      {
        parts: [
          { title: '화구 하나를 번갈아', tag: '동시성', text: '기다림이 많은 일에' },
          {
            title: '화구 여러 개를 한순간에',
            tag: '병렬성',
            text: '계산이 많은 일에',
            tone: 'accent',
          },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
