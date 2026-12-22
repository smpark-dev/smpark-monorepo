import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '넣기',
    next: '꽂이가 맡아 둔다',
    rows: [
      {
        parts: [
          {
            title: '주문표를 꽂고 바로 다음 손님',
            tag: '생산자',
            text: '비동기. 빨리 답한다',
            tone: 'link',
          },
        ],
      },
    ],
  },
  {
    title: '보관',
    next: '요리사가 꺼낸다',
    rows: [
      {
        parts: [
          {
            title: '주문표 꽂이',
            tag: '메시지 브로커',
            text: '몰려도 쌓아 두고 버틴다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '꺼내서 처리',
    next: '음식이 나갔으면',
    rows: [{ parts: [{ title: '자기 속도로 하나씩', tag: '소비자', text: '쌓이면 늘린다' }] }],
  },
  {
    title: '떼어 내기',
    rows: [
      {
        parts: [{ title: '끝났다고 알린다', tag: 'ack', text: '그때 큐에서 지운다', tone: 'link' }],
      },
      {
        chain: true,
        parts: [
          { title: '못 했으면 다시', tag: '재시도', text: '지수 백오프' },
          { title: '계속 실패하면', tag: 'DLQ', text: '뒤를 막지 않게', tone: 'accent' },
        ],
      },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '누가 받나',
    from: [2],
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
    title: '같은 주문표가 두 번',
    from: [4],
    rows: [
      {
        chain: true,
        parts: [
          { title: '떼기 직전에 쓰러지면', tag: '최소 한 번 전달', text: '다시 온다' },
          {
            title: '번호를 보고 건너뛴다',
            tag: '멱등한 소비자',
            text: '메시지 id',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '저장과 알림을 함께',
    from: [1],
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
    title: '순서 지키기',
    from: [3],
    rows: [
      {
        parts: [{ title: '같은 주문끼리만 한 줄로', tag: '파티션 키', text: '다른 주문은 나눠서' }],
      },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
