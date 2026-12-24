import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '부탁하고 나서 어떻게 할까',
    rows: [
      {
        parts: [
          { title: '창구 앞에 서 있는다', tag: '블로킹', text: '끝날 때까지 멈춘다' },
          { title: '바로 돌아온다', tag: '논블로킹', text: '다른 일을 할 수 있다', tone: 'accent' },
        ],
      },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '다 됐는지는 누가 챙기나',
    rows: [
      {
        parts: [
          { title: '내가 가서 물어본다', tag: '동기' },
          { title: '벨이 울린다', tag: '비동기', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '방법 1: 사람을 늘린다',
    rows: [
      {
        chain: true,
        parts: [
          { title: '손님마다 한 명씩', tag: '스레드', text: '코드가 쉽다' },
          { title: '손님이 많아지면', tag: '컨텍스트 스위칭', text: '사람과 교대 비용이 는다' },
        ],
      },
      { parts: [{ title: '미리 정한 수만 두고 돌려 쓴다', tag: '스레드 풀' }] },
    ],
  },
  {
    title: '방법 2: 한 명이 여러 벨을 본다',
    rows: [
      {
        chain: true,
        parts: [
          { title: '벨을 맡긴다', tag: '운영체제', text: '연결 수천 개' },
          {
            title: '울린 것만 받는다',
            tag: 'I/O 멀티플렉싱',
            text: 'epoll · kqueue',
            tone: 'accent',
          },
          { title: '나머지를 한다', tag: '이벤트 루프', text: 'Node.js', tone: 'link' },
        ],
      },
      { parts: [{ title: '오래 걸리는 계산', tag: 'Worker', text: '직접 하면 모두가 기다린다' }] },
    ],
  },
  {
    title: '기다림을 줄이는 법',
    rows: [
      {
        parts: [
          { title: '무거운 계산은 맡긴다', tag: 'Worker Threads', text: '다른 벨이 안 늦는다' },
          { title: '주문부터 다 넣는다', tag: 'Promise.all', text: '순서가 필요 없을 때' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
