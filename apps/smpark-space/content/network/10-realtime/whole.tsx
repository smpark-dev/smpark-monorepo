import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '어떻게 소식을 들을까',
      rows: [
        [
          {
            id: 'q1',
            title: '누가 말해야 하나?',
            text: 'HTTP는 브라우저가 물어야 답한다',
            ask: true,
          },
        ],
        [
          { id: 'q2', title: '얼마나 자주 바뀌나?', ask: true },
          { id: 'ws', title: '전화를 켜 둔다', tag: '웹소켓', text: '전이중', tone: 'accent' },
        ],
        [
          { id: 'poll', title: '계속 물어본다', tag: '폴링', text: '가장 단순' },
          {
            id: 'sse',
            title: '문자로 받는다',
            tag: 'SSE',
            text: '끊기면 저절로 재연결',
            tone: 'link',
          },
        ],
      ],
    },
    {
      title: '폴링: 되풀이해 묻는다',
      apart: true,
      rows: [
        [
          { id: 'p1', title: '왔어요?', tag: '요청' },
          { id: 'p2', title: '없어요', tag: '응답', text: '대부분 헛걸음' },
        ],
      ],
    },
    {
      title: '롱 폴링: 답을 미룬다',
      apart: true,
      rows: [
        [
          { id: 'l1', title: '오면 알려 주세요', tag: '요청' },
          { id: 'l2', title: '기다렸다가 왔어요!', tag: '응답', text: 'SSE를 못 쓸 때의 대안' },
        ],
      ],
    },
    {
      title: 'SSE: 한 번 열고 계속 받는다',
      apart: true,
      rows: [
        [
          { id: 'e1', title: '연결을 열어 둔다', tag: 'text/event-stream' },
          { id: 'e2', title: '소식이 생길 때마다', tag: '서버 → 브라우저', text: '한 방향' },
        ],
      ],
    },
    {
      title: '웹소켓: 전화로 바꾼다',
      apart: true,
      rows: [
        [
          { id: 'w1', title: '전화로 바꿔요', tag: 'Upgrade' },
          { id: 'w2', title: '좋아요', tag: '101' },
          { id: 'w3', title: '아무 때나 말한다', tag: '양방향', tone: 'accent' },
        ],
      ],
    },
  ],
  edges: [
    { from: 'q1', to: 'q2', label: '서버만' },
    { from: 'q1', to: 'ws', label: '양쪽이 자주' },
    { from: 'q2', to: 'poll', label: '가끔' },
    { from: 'q2', to: 'sse', label: '바로 알아야' },
    { from: 'p1', to: 'p2' },
    { from: 'p2', to: 'p1', label: '5초 뒤에 또', back: true },
    { from: 'l1', to: 'l2' },
    { from: 'l2', to: 'l1', label: '받자마자 다시', back: true },
    { from: 'e1', to: 'e2' },
    { from: 'e2', to: 'e1', label: '끊기면 Last-Event-ID로', back: true },
    { from: 'w1', to: 'w2' },
    { from: 'w2', to: 'w3' },
    { from: 'w3', to: 'w1', label: '끊기면 직접 다시(지수 백오프)', back: true },
  ],
};

const APART: IStage[] = [
  {
    title: '웹소켓을 쓸 때 챙길 것',
    rows: [
      {
        parts: [
          { title: '살아 있는지 확인', tag: 'ping/pong' },
          { title: '다른 서버의 손님에게', tag: 'Redis 중계' },
          { title: '문지기', tag: 'Origin 확인', text: 'CORS가 없다' },
        ],
      },
    ],
  },
  {
    title: 'Node 서버에서 전화를 받는 부품',
    rows: [
      {
        parts: [
          { title: '평범한 전화기', tag: 'ws', text: '표준만. 나머지는 직접' },
          { title: '기능이 많은 전화기', tag: 'socket.io', text: '양쪽 모두 같은 것이어야 통한다' },
        ],
      },
    ],
  },
  {
    title: '만들어지는 대로 보내기',
    rows: [
      {
        parts: [
          {
            title: '다 될 때까지 기다리지 않는다',
            tag: '스트리밍',
            text: '영상, AI 답변. SSE도 이 한 형태',
            tone: 'link',
          },
        ],
      },
    ],
  },
  {
    title: '연결을 열 때 누구인지 알리기',
    rows: [
      {
        parts: [
          { title: '헤더 대신 주소에', tag: '일회용 표', text: '몇 초만 살고 한 번 쓴다' },
          {
            title: '다른 사이트가 연 것인가',
            tag: 'Origin 확인',
            text: '쿠키로 할 때 꼭',
            tone: 'accent',
          },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
