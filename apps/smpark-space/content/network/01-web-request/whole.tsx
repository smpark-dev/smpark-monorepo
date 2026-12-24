import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '번호 찾기',
    next: '번호(IP 주소)를 알았으니',
    rows: [
      {
        chain: true,
        parts: [
          { title: '가게 이름', tag: '도메인', text: 'smpark.dev' },
          { title: '114에 묻는다', tag: 'DNS', text: '캐시 → 리졸버. 기억하는 시간은 TTL' },
          { title: '전화번호', tag: 'IP 주소', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '전화 연결',
    next: '서로 들리는 것을 확인했으니',
    rows: [
      {
        chain: true,
        parts: [
          { title: '여보세요?', tag: 'SYN' },
          { title: '네, 들려요', tag: 'SYN-ACK' },
          { title: '저도 들려요', tag: 'ACK' },
        ],
      },
      {
        parts: [{ title: '이 확인 전체', tag: 'TCP 연결', text: '3-way 핸드셰이크', tone: 'link' }],
      },
    ],
  },
  {
    title: '비밀 약속',
    next: '둘만 아는 암호가 생겼으니',
    rows: [
      {
        chain: true,
        parts: [
          { title: '신분증을 본다', tag: '인증서', text: 'CA가 서명' },
          { title: '열쇠를 정한다', tag: 'TLS', text: '그래서 https', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '주문',
    next: '재료(HTML, CSS)를 받아서',
    rows: [
      {
        chain: true,
        parts: [
          { title: '로그인 페이지 주세요', tag: 'HTTP 요청', text: 'GET' },
          { title: '여기 있습니다', tag: 'HTTP 응답', text: '상태 코드 200', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '상 차리기',
    rows: [
      {
        chain: true,
        parts: [
          { title: 'HTML을 읽어 나무 모양으로', tag: 'DOM' },
          { title: 'CSS를 입혀 그린다', tag: '렌더링', tone: 'accent' },
        ],
      },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '길 위에서는',
    from: [2, 4],
    rows: [
      {
        parts: [
          { title: '조각으로 나눠서 오간다', tag: '패킷', text: '잃어버리면 TCP가 다시 보낸다' },
        ],
      },
    ],
  },
  {
    title: '전화를 걸기 전에',
    rows: [
      {
        parts: [
          { title: '받아 둔 것이 있나', tag: 'HTTP 캐시', text: '있으면 나가지 않는다' },
          { title: '아직 안 끊은 통화가 있나', tag: '연결 재사용', text: '1~3단계를 건너뛴다' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
