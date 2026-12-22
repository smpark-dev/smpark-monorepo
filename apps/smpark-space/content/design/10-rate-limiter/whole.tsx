import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '요청이 온다',
      rows: [
        [{ id: 'k', title: '누구의 통인가', tag: '제한 기준', text: 'IP, 사용자, API 키' }],
        [
          {
            id: 'q1',
            title: '통을 볼 수 있나?',
            tag: 'Redis',
            text: '여러 서버가 함께 본다',
            ask: true,
          },
        ],
        [
          {
            id: 'fo',
            title: '지키던 것에 따라 고른다',
            tag: '통과 또는 차단',
            text: '보통은 통과, 로그인은 차단',
            tone: 'accent',
          },
        ],
      ],
    },
    {
      title: '센다',
      rows: [
        [
          {
            id: 'at',
            title: '끼어들 틈 없이 한 번에',
            tag: 'Lua 스크립트',
            text: '읽고 쓰기를 나누면 샌다',
            tone: 'link',
          },
        ],
        [
          {
            id: 'fl',
            title: '지난 만큼 채운다',
            tag: '토큰 버킷',
            text: '통 크기까지만',
            tone: 'link',
          },
        ],
        [{ id: 'q2', title: '하나라도 있나?', ask: true }],
      ],
    },
    {
      title: '답한다',
      rows: [
        [
          { id: 'ok', title: '하나 꺼내고 들여보낸다', tag: '통과' },
          {
            id: 'no',
            title: '돌려보낸다',
            tag: '429',
            text: 'Retry-After: 3초 뒤에',
            tone: 'accent',
          },
        ],
      ],
    },
  ],
  edges: [
    { from: 'k', to: 'q1' },
    { from: 'q1', to: 'fo', label: '고장' },
    { from: 'q1', to: 'at', label: '보인다' },
    { from: 'at', to: 'fl' },
    { from: 'fl', to: 'q2' },
    { from: 'q2', to: 'ok', label: '있다' },
    { from: 'q2', to: 'no', label: '없다' },
  ],
};

const APART: IStage[] = [
  {
    title: '세는 다른 방법',
    from: [2],
    rows: [
      {
        parts: [
          { title: '1분마다 새로 센다', tag: '고정 창', text: '경계에서 두 배', tone: 'accent' },
          { title: '시각을 모두 적는다', tag: '슬라이딩 로그', text: '정확하고 무겁다' },
        ],
      },
      {
        parts: [
          { title: '앞 창의 비율로 어림', tag: '슬라이딩 카운터', text: '숫자 둘이면 된다' },
          { title: '몰림을 봐줄까', tag: '버스트', text: '통의 크기' },
        ],
      },
    ],
  },
  {
    title: '어디에서 막나',
    rows: [
      {
        parts: [
          { title: '큰 양을 먼저', tag: 'CDN, 방화벽' },
          { title: '사용자마다', tag: 'API 게이트웨이' },
        ],
      },
    ],
  },
  {
    title: '부르는 횟수를 줄이려면',
    from: [1],
    rows: [
      {
        parts: [
          { title: '열 개씩 가져온다', tag: '미리 받아 두기', text: '남으면 못 쓴다' },
          { title: '1초마다 더한다', tag: '나중에 합치기', text: '조금 넘을 수 있다' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
