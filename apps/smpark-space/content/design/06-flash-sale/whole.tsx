import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '문밖',
      rows: [
        [{ id: 'cd', title: '보기만 하는 손님', tag: 'CDN', text: '설명과 이미지' }],
        [{ id: 'rl', title: '너무 자주 두드린다', tag: '요청 수 제한' }],
        [
          {
            id: 'wr',
            title: '줄을 세워 조금씩 들인다',
            tag: '대기열',
            text: 'Sorted Set으로 순번',
            tone: 'link',
          },
        ],
      ],
    },
    {
      title: '번호표',
      rows: [
        [
          {
            id: 'q1',
            title: '받을 수 있나?',
            tag: 'Lua 스크립트',
            text: '확인과 빼기를 한 번에',
            ask: true,
          },
        ],
        [
          { id: 'no', title: '바로 돌려보낸다', tag: '품절, 중복', text: '가장 많은 답' },
          {
            id: 'yes',
            title: '번호표를 준다',
            tag: 'Redis 차감',
            text: '받은 시각도 적는다',
            tone: 'link',
          },
        ],
      ],
    },
    {
      title: '계산대',
      rows: [
        [
          {
            id: 'db',
            title: '장부에 적는다',
            tag: 'DB 조건부 UPDATE',
            text: '유일 제약까지, 마지막 결정',
            tone: 'link',
          },
        ],
        [{ id: 'hd', title: '자리를 맡아 둔다', tag: '예약', text: '10분까지' }],
        [{ id: 'q2', title: '제때 냈나?', ask: true }],
        [
          {
            id: 'ex',
            title: '자리를 되돌린다',
            tag: '만료',
            text: '늦게 낸 돈은 환불',
            tone: 'accent',
          },
          { id: 'pd', title: '빵을 준다', tag: '결제 완료' },
        ],
      ],
    },
  ],
  edges: [
    { from: 'cd', to: 'rl' },
    { from: 'rl', to: 'wr' },
    { from: 'wr', to: 'q1' },
    { from: 'q1', to: 'no', label: '없다' },
    { from: 'q1', to: 'yes', label: '있다' },
    { from: 'yes', to: 'db' },
    { from: 'db', to: 'hd' },
    { from: 'hd', to: 'q2' },
    { from: 'q2', to: 'ex', label: '아니다' },
    { from: 'q2', to: 'pd', label: '그렇다' },
    { from: 'ex', to: 'q1', label: '다음 사람', back: true, side: 'left' },
  ],
};

const APART: IStage[] = [
  {
    title: '도중에 꺼지면',
    rows: [
      {
        parts: [
          { title: '덜 팔린다', tag: '차감 뒤 장애', text: '더 팔리지는 않는다', tone: 'accent' },
          { title: '목록과 장부를 견준다', tag: '맞춰 보기' },
          { title: '다른 서버가 잇는다', tag: '메시지 큐' },
        ],
      },
    ],
  },
  {
    title: '더 몰리면',
    rows: [
      {
        parts: [
          { title: '한 값에 몰린다', tag: '핫 키', text: '재고를 나눈다' },
          { title: '다른 손님을 지킨다', tag: '벌크헤드', text: '서버와 연결을 따로' },
        ],
      },
    ],
  },
  {
    title: '바꿔 생각하기',
    rows: [
      {
        parts: [
          { title: '몰림이 사라진다', tag: '추첨' },
          { title: '초당 수십 번이면', tag: 'DB 한 문장' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
