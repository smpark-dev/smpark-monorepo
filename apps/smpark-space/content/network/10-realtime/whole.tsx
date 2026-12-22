import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '왜 필요한가',
    rows: [
      {
        parts: [
          {
            title: '브라우저가 물어야 답한다',
            tag: 'HTTP',
            text: '그래서 새 소식을 늦게 안다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '계속 물어보기',
    rows: [
      {
        chain: true,
        parts: [
          { title: '왔어요?', tag: '폴링', text: '5초마다' },
          { title: '없어요', text: '낭비와 지연' },
          { title: '왔어요?', text: '또 묻는다' },
        ],
      },
    ],
  },
  {
    title: '올 때까지 대기',
    rows: [
      {
        chain: true,
        parts: [
          { title: '오면 알려 주세요', tag: '롱 폴링', text: '답을 미룬다' },
          { title: '왔어요!', text: '바로 답' },
          { title: '다시 묻는다' },
        ],
      },
    ],
  },
  {
    title: '문자 알림',
    rows: [
      {
        chain: true,
        parts: [
          { title: '연결을 열어 둔다', tag: 'SSE', text: '평범한 HTTP' },
          { title: '소식이 생길 때마다', tag: '서버 → 브라우저', text: '한 방향' },
          { title: '끊기면 저절로', tag: '재연결', text: 'Last-Event-ID', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '전화 연결 유지',
    rows: [
      {
        chain: true,
        parts: [
          { title: '전화로 바꿔요', tag: 'Upgrade' },
          { title: '좋아요', tag: '101' },
          { title: '둘 다 아무 때나', tag: '웹소켓', text: '전이중', tone: 'accent' },
        ],
      },
      {
        parts: [
          { title: '살아 있는지 확인', tag: 'ping/pong', text: '끊기면 지수 백오프로' },
          { title: '다른 서버의 손님에게', tag: 'Redis 중계' },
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
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
