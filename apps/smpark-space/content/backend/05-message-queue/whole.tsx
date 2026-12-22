import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '주문을 받는 쪽',
      rows: [
        [
          {
            id: 'p',
            title: '주문표를 꽂고 바로 다음 손님',
            tag: '생산자',
            text: '비동기. 빨리 답한다',
            tone: 'link',
          },
        ],
      ],
    },
    {
      title: '꽂이',
      rows: [
        [
          {
            id: 'b',
            title: '주문표를 맡아 둔다',
            tag: '메시지 브로커',
            text: '몰려도 쌓아 두고 버틴다',
            tone: 'accent',
          },
        ],
      ],
    },
    {
      title: '요리하는 쪽',
      rows: [
        [
          {
            id: 'c',
            title: '번호를 보고 처음이면 처리',
            tag: '소비자',
            text: '메시지 id로 멱등하게',
          },
        ],
        [
          { id: 'ok', title: '끝났어요', tag: 'ack', text: '그때 지운다' },
          { id: 'no', title: '못 했다', tag: '실패', tone: 'accent' },
        ],
        [{ id: 'q', title: '다시 하면 될까?', tag: '재시도 횟수', ask: true }],
        [
          {
            id: 'dlq',
            title: '따로 모아 두고 사람이 본다',
            tag: 'DLQ',
            text: '뒤의 주문을 막지 않게',
          },
        ],
      ],
    },
  ],
  edges: [
    { from: 'p', to: 'b' },
    { from: 'b', to: 'c' },
    { from: 'c', to: 'ok', label: '됐다' },
    { from: 'c', to: 'no', label: '안 됐다' },
    { from: 'no', to: 'q' },
    { from: 'q', to: 'dlq', label: '여러 번 실패' },
    { from: 'q', to: 'b', label: '간격 두고', back: true },
    { from: 'c', to: 'b', label: '말없이 쓰러지면 다시', back: true, side: 'left' },
  ],
};

const APART: IStage[] = [
  {
    title: '누가 받나',
    rows: [
      {
        parts: [
          { title: '한 명이 맡는다', tag: '작업 큐', text: 'RabbitMQ' },
          { title: '관심 있는 모두가', tag: '발행·구독', text: 'Kafka는 읽어도 남긴다' },
        ],
      },
    ],
  },
  {
    title: '저장과 알림을 함께',
    rows: [
      {
        chain: true,
        parts: [
          { title: '주문과 보낼 소식을 같이 적는다', tag: '아웃박스 패턴', text: '한 트랜잭션' },
          { title: '나중에 읽어 보낸다', text: '중복은 받는 쪽이 견딘다', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '지켜 주는 것',
    rows: [
      {
        parts: [
          { title: '두 번 올 수 있다', tag: '최소 한 번 전달', text: '그래서 소비자는 멱등하게' },
          { title: '같은 주문끼리만 한 줄로', tag: '파티션 키', text: '순서를 지킨다' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
