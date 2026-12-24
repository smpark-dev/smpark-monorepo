import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '전화를 걸어도 되나',
      rows: [
        [{ id: 'ask', title: '차단기가 어떤 상태인가?', tag: '서킷 브레이커', ask: true }],
        [
          { id: 'closed', title: '평소처럼 건다', tag: '닫힘', text: '실패율을 센다' },
          { id: 'half', title: '한 통만 걸어 본다', tag: '반열림' },
          { id: 'open', title: '걸지 않는다', tag: '열림', text: '한동안', tone: 'accent' },
        ],
      ],
    },
    {
      title: '거는 전화',
      rows: [
        [
          {
            id: 'call',
            title: '정한 시간까지만 기다린다',
            tag: '타임아웃',
            text: '연결과 응답을 따로 정한다',
            tone: 'link',
          },
        ],
        [
          { id: 'ok', title: '답이 왔다', tag: '성공' },
          { id: 'fail', title: '답이 없거나 오류다', tag: '실패', tone: 'accent' },
        ],
        [
          {
            id: 'again',
            title: '다시 해도 되는 일인가?',
            tag: '멱등성 키',
            text: '잠깐의 오류이고 횟수가 남았나',
            ask: true,
          },
        ],
        [
          { id: 'wait', title: '간격을 늘리고 흩는다', tag: '지수 백오프 + 지터' },
          {
            id: 'fb',
            title: '있는 것으로 답한다',
            tag: '대체 응답',
            text: '핵심 기능은 살린다',
            tone: 'link',
          },
        ],
      ],
    },
    {
      title: '차단기의 상태가 바뀌는 때',
      apart: true,
      rows: [
        [
          { id: 'c', title: '닫힘', tag: 'Closed' },
          { id: 'o', title: '열림', tag: 'Open', tone: 'accent' },
        ],
        [{ id: 'hh', title: '반열림', tag: 'Half-Open', text: '한 통만 시험해 본다' }],
      ],
    },
  ],
  edges: [
    { from: 'ask', to: 'closed', label: '정상' },
    { from: 'ask', to: 'half', label: '시간이 지났으면' },
    { from: 'ask', to: 'open', label: '막 끊었으면' },
    { from: 'closed', to: 'call' },
    { from: 'half', to: 'call' },
    { from: 'call', to: 'ok' },
    { from: 'call', to: 'fail' },
    { from: 'fail', to: 'again' },
    { from: 'again', to: 'wait', label: '예' },
    { from: 'again', to: 'fb', label: '아니요' },
    { from: 'wait', to: 'call', label: '다시 건다', back: true, side: 'left' },
    { from: 'open', to: 'fb', label: '바로 실패' },
    { from: 'c', to: 'o', label: '실패율이 기준을 넘으면' },
    { from: 'o', to: 'hh', label: '시간이 지나면' },
    { from: 'hh', to: 'c', label: '받으면', back: true, side: 'left' },
    { from: 'hh', to: 'o', label: '또 실패하면', back: true },
  ],
};

const APART: IStage[] = [
  {
    title: '막지 않으면',
    rows: [
      {
        chain: true,
        parts: [
          { title: '느린 거래처 하나', text: '죽은 것보다 위험하다' },
          { title: '기다리다 묶인다', tag: '스레드, 연결' },
          { title: '모두 멈춘다', tag: '연쇄 장애', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '우리가 받는 전화',
    rows: [
      {
        parts: [
          { title: '한 사람당 몇 번까지', tag: '처리율 제한', text: '토큰 버킷' },
          { title: '너무 많아요', tag: '429', text: 'Retry-After', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '나누고 버려서 살리기',
    rows: [
      {
        parts: [
          { title: '거래처마다 전화기 따로', tag: '벌크헤드', text: '하나가 막혀도 남는다' },
          { title: '덜 중요한 것부터 거절', tag: '부하 차단', text: '503' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
