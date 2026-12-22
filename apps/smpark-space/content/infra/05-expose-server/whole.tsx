import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '손님이 정문에서 막힌다',
    rows: [
      {
        parts: [
          { title: '단지 안 주소', tag: '사설 IP' },
          {
            title: '정문의 경비실',
            tag: 'NAT',
            text: '먼저 들어오는 요청은 막는다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '경비실에 부탁',
    rows: [
      {
        chain: true,
        parts: [
          { title: '443번 손님은 여기로', tag: '포트 포워딩', text: '공유기에 적는다' },
          { title: '안쪽 컴퓨터', text: '집이 드러난다' },
        ],
      },
      {
        parts: [
          {
            title: '밖에 경비실이 또 있으면',
            tag: 'CGNAT',
            text: '이 방법은 안 된다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '길가에 가게 얻기',
    rows: [
      {
        chain: true,
        parts: [
          { title: '문이 난 자리', tag: '공인 IP', text: '클라우드 서버' },
          { title: '내가 잠근다', tag: '방화벽', text: '80·443만', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '안내 데스크 두기',
    rows: [
      {
        chain: true,
        parts: [
          { title: '문은 하나만', tag: '443' },
          { title: '이름을 보고 나눈다', tag: '리버스 프록시', text: 'TLS 종료' },
          { title: '안쪽 프로그램들', text: '3000, 4000', tone: 'accent' },
        ],
      },
      {
        parts: [
          { title: '진짜 손님 주소', tag: 'X-Forwarded-For', text: '믿는 프록시가 붙인 값만' },
        ],
      },
    ],
  },
  {
    title: '바깥에 창구 열어 두기',
    rows: [
      {
        chain: true,
        parts: [
          { title: '가게가 먼저 연결', tag: '터널', text: '나가는 연결이라 막히지 않는다' },
          { title: '바깥 창구', tag: '중계 서비스', text: '손님은 여기로' },
          { title: '연결로 전달', text: '포트를 안 연다', tone: 'accent' },
        ],
      },
      { parts: [{ title: '창구를 여는 열쇠', tag: '터널 토큰', text: '비밀번호처럼 지킨다' }] },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
