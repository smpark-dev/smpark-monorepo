import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '조리대: 한 번에 하나',
      rows: [
        [
          {
            id: 'st',
            title: '시작한 일은 끝까지',
            tag: '콜 스택',
            text: '한 명뿐인 조리대',
            tone: 'accent',
          },
        ],
      ],
    },
    {
      title: '오븐에 맡긴다',
      rows: [
        [
          {
            id: 'web',
            title: '대신 기다려 준다',
            tag: '브라우저 · Node.js',
            text: '타이머, 네트워크. 다 되면 할 일이 콜백',
            tone: 'link',
          },
        ],
      ],
    },
    {
      title: '다 된 일이 서는 두 줄',
      rows: [
        [
          {
            id: 'mi',
            title: '급한 쪽지',
            tag: '마이크로태스크',
            text: 'Promise then, await 다음 코드',
            tone: 'accent',
          },
          { id: 'ta', title: '일반 주문서', tag: '태스크', text: 'setTimeout, 클릭' },
        ],
      ],
    },
    {
      title: '되풀이: 이벤트 루프',
      rows: [
        [{ id: 'l1', title: '급한 쪽지를 전부', text: '조리대가 비면' }],
        [{ id: 'l2', title: '화면 그리기', tag: '렌더링', text: '필요할 때만' }],
        [{ id: 'l3', title: '주문서 한 장만' }],
      ],
    },
  ],
  edges: [
    { from: 'st', to: 'web', label: '오래 걸리는 일' },
    { from: 'web', to: 'mi', label: '약속한 결과' },
    { from: 'web', to: 'ta', label: '타이머, 클릭' },
    { from: 'mi', to: 'l1' },
    { from: 'l1', to: 'l2' },
    { from: 'l2', to: 'l3' },
    { from: 'ta', to: 'l3' },
    { from: 'l1', to: 'st', label: '조리대에서', back: true, side: 'left' },
    { from: 'l3', to: 'st', label: '조리대에서 한 뒤 되풀이', back: true, side: 'left' },
  ],
};

const APART: IStage[] = [
  {
    title: '나중에 줄 결과를 다루는 법',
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
  {
    title: 'Node.js의 안쪽',
    rows: [
      {
        parts: [
          { title: '코드를 실행한다', tag: 'V8', text: '자주 쓰면 기계어로' },
          { title: '기다리는 일을 맡는다', tag: 'libuv', text: '숨은 스레드 네 개' },
        ],
      },
      {
        parts: [
          {
            title: '쪽지보다도 먼저',
            tag: 'nextTick',
            text: '지금 코드 바로 다음',
            tone: 'accent',
          },
          { title: '파일 읽은 뒤 바로', tag: 'setImmediate', text: '타이머보다 먼저' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
