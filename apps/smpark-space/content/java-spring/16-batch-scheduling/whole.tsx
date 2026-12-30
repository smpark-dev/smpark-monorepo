import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '들어가기',
      rows: [
        [{ id: 't', title: '정한 때가 됐다', tag: '크론', text: '서버마다 울린다' }],
        [{ id: 'lk', ask: true, title: '열쇠를 잡았나?', tag: 'ShedLock' }],
        [
          { id: 'no', title: '돌아간다', tag: '건너뛰기', text: '누가 하고 있다' },
          { id: 'from', title: '적힌 곳부터', tag: 'last_id', text: '처음이면 0' },
        ],
      ],
    },
    {
      title: '수레 하나',
      rows: [
        [{ id: 'rd', title: '천 건을 읽는다', tag: '청크 처리', text: '마지막 id보다 큰 것' }],
        [
          {
            id: 'do',
            title: '바꾸고 쓴다',
            tag: '같은 트랜잭션',
            text: '일지도 함께',
            tone: 'link',
          },
        ],
        [{ id: 'more', ask: true, title: '남은 것이 있나?' }],
      ],
    },
    {
      title: '끝',
      rows: [
        [
          {
            id: 'done',
            title: '퇴근 도장을 찍는다',
            tag: '완료 신호 감시',
            text: '건수와 걸린 시간',
            tone: 'accent',
          },
        ],
      ],
    },
  ],
  edges: [
    { from: 't', to: 'lk' },
    { from: 'lk', to: 'no', label: '아니다' },
    { from: 'lk', to: 'from', label: '그렇다' },
    { from: 'from', to: 'rd' },
    { from: 'rd', to: 'do' },
    { from: 'do', to: 'more' },
    { from: 'more', to: 'done', label: '없다' },
    { from: 'more', to: 'rd', label: '있다', back: true, side: 'left' },
  ],
};

const APART: IStage[] = [
  {
    title: '두 번 해도 괜찮게',
    rows: [
      {
        parts: [
          { title: '넣거나 덮어쓴다', tag: '멱등', text: '더하지 않는다', tone: 'link' },
          { title: '한 번만 들어간다', tag: '유일 제약' },
          { title: '상대에게 함께 보낸다', tag: '멱등 키' },
        ],
      },
    ],
  },
  {
    title: '어디에서 돌릴까',
    rows: [
      {
        parts: [
          { title: '서버 안의 시계', tag: '@Scheduled', text: '잠금이 필요하다' },
          { title: '그때만 띄운다', tag: 'CronJob' },
        ],
      },
      { parts: [{ title: '기록과 재시작까지', tag: '스프링 배치' }] },
    ],
  },
  {
    title: '도장을 믿으려면',
    rows: [
      {
        parts: [
          {
            title: '적고 나서 부른 쪽에 알린다',
            tag: '다시 던지기',
            text: '안에서 삼키지 않는다',
            tone: 'accent',
          },
          { title: '지우지 않고 표시만', tag: '소프트 삭제', text: '끝까지 받았을 때만' },
        ],
      },
    ],
  },
  {
    title: '나쁜 상자',
    rows: [
      { parts: [{ title: '적어 두고 넘어간다', tag: '건너뛰기 한도', text: '넘으면 멈춘다' }] },
    ],
  },
  {
    title: '몰아서 하지 않으려면',
    rows: [
      { parts: [{ title: '생길 때마다', tag: '메시지 큐', text: '바로 반영', tone: 'link' }] },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
