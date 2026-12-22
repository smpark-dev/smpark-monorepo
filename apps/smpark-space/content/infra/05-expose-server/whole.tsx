import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '손님이 정문에서 막힌다',
      rows: [
        [
          {
            id: 'nat',
            title: '단지 안 가게',
            tag: '사설 IP + NAT',
            text: '먼저 들어오는 요청은 막는다',
            tone: 'accent',
          },
        ],
        [{ id: 'q1', title: '서버를 어디에 두나?', ask: true }],
        [
          {
            id: 'out',
            title: '길가에 가게를 얻는다',
            tag: '공인 IP',
            text: '클라우드. 80·443만 연다',
          },
          {
            id: 'q2',
            title: '포트를 열 수 있나?',
            tag: '집, 사내',
            text: 'CGNAT이면 못 연다',
            ask: true,
          },
        ],
        [
          { id: 'pf', title: '경비실에 부탁', tag: '포트 포워딩', text: '집이 드러난다' },
          {
            id: 'tun',
            title: '가게가 먼저 연결',
            tag: '터널',
            text: '포트를 안 연다',
            tone: 'link',
          },
        ],
      ],
    },
    {
      title: '입구에서 나눈다',
      rows: [
        [
          {
            id: 'rp',
            title: '안내 데스크 하나만 연다',
            tag: '리버스 프록시',
            text: '443, TLS 종료',
            tone: 'accent',
          },
        ],
        [
          { id: 'a1', title: 'api.', tag: '3000번' },
          { id: 'a2', title: 'admin.', tag: '4000번' },
        ],
      ],
    },
    {
      title: '터널로 온 손님의 길',
      apart: true,
      rows: [
        [
          { id: 't1', title: '가게가 먼저 연결해 둔다', tag: '나가는 연결' },
          { id: 't2', title: '손님은 바깥 창구로', tag: '중계 서비스' },
          { id: 't3', title: '연결로 전달', text: '답도 이 길로', tone: 'accent' },
        ],
      ],
    },
  ],
  edges: [
    { from: 'nat', to: 'q1' },
    { from: 'q1', to: 'out', label: '밖에' },
    { from: 'q1', to: 'q2', label: '안에' },
    { from: 'q2', to: 'pf', label: '있다' },
    { from: 'q2', to: 'tun', label: '없거나 싫다' },
    { from: 'out', to: 'rp', side: 'left' },
    { from: 'pf', to: 'rp' },
    { from: 'tun', to: 'rp' },
    { from: 'rp', to: 'a1' },
    { from: 'rp', to: 'a2' },
    { from: 't1', to: 't2' },
    { from: 't2', to: 't3' },
  ],
};

const APART: IStage[] = [
  {
    title: '지킬 것',
    rows: [
      {
        parts: [
          { title: '진짜 손님 주소', tag: 'X-Forwarded-For', text: '믿는 프록시가 붙인 값만' },
        ],
      },
      {
        parts: [
          { title: '창구를 여는 열쇠', tag: '터널 토큰', text: '비밀번호처럼' },
          { title: '남은 옆문 닫기', tag: '방화벽' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
