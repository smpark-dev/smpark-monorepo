import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '조리대에서 한 번에 하나',
    next: '오래 걸리는 일은 맡긴다',
    rows: [
      {
        parts: [
          {
            title: '한 명뿐인 조리대',
            tag: '콜 스택',
            text: '시작한 일은 끝까지 마친다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '오븐에 맡기기',
    next: '다 되면 줄에 선다',
    rows: [
      {
        parts: [
          { title: '대신 기다려 준다', tag: '브라우저 · Node.js', text: '타이머, 네트워크' },
          { title: '다 되면 할 일', tag: '콜백', tone: 'link' },
        ],
      },
    ],
  },
  {
    title: '두 줄',
    next: '조리대가 비면',
    rows: [
      {
        parts: [
          {
            title: '급한 쪽지',
            tag: '마이크로태스크',
            text: 'Promise then, await 다음 코드',
            tone: 'accent',
          },
          { title: '일반 주문서', tag: '태스크', text: 'setTimeout, 클릭' },
        ],
      },
    ],
  },
  {
    title: '되풀이: 이벤트 루프',
    rows: [
      {
        chain: true,
        parts: [
          { title: '급한 쪽지', text: '전부', tone: 'accent' },
          { title: '화면 그리기', tag: '렌더링', text: '필요할 때만' },
          { title: '주문서', text: '한 장만' },
        ],
      },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '나중에 줄 결과를 다루는 법',
    from: [3],
    rows: [
      {
        chain: true,
        parts: [
          { title: '부탁만 남김', tag: '콜백', text: '겹치면 읽기 어렵다' },
          { title: '교환권', tag: 'Promise', text: '성공 또는 실패로 바뀐다' },
          { title: '위에서 아래로', tag: 'async/await', text: '그 함수만 쉰다', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '여러 개를 함께',
    from: [2],
    rows: [
      {
        parts: [
          { title: '모두 성공해야', tag: 'Promise.all', tone: 'accent' },
          { title: '끝까지 다 보기', tag: 'allSettled' },
        ],
      },
      {
        parts: [
          { title: '가장 먼저 끝난 것', tag: 'race' },
          { title: '가장 먼저 성공한 것', tag: 'any' },
        ],
      },
    ],
  },
  {
    title: '막지 않으려면',
    from: [1],
    rows: [
      {
        parts: [
          {
            title: '무거운 계산은 다른 요리사에게',
            tag: 'Worker',
            text: '조리대를 오래 쓰면 화면이 멈춘다',
          },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
