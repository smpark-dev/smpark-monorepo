import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '사고 통계로 만든 목록',
    rows: [
      {
        parts: [
          {
            title: '가장 흔하고 위험한 열 가지',
            tag: 'OWASP Top 10',
            text: '2025년판 1위는 접근 제어 실패',
            tone: 'link',
          },
        ],
      },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '옆방이 열렸다',
    rows: [
      {
        chain: true,
        parts: [
          { title: '번호만 바꿨다', tag: 'IDOR', text: '/orders/1002' },
          {
            title: '주인인지 묻는다',
            tag: '접근 제어',
            text: '조건에 사용자 id. 기본은 거부',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '신청서 글을 지시로 읽었다',
    rows: [
      {
        chain: true,
        parts: [
          { title: '글이 명령에 섞였다', tag: 'SQL 인젝션', text: "' OR '1'='1" },
          {
            title: '명령과 값을 따로',
            tag: '파라미터 바인딩',
            text: '준비된 문. ORM이 보통 해 준다',
            tone: 'accent',
          },
        ],
      },
      {
        parts: [
          { title: '화면의 코드로 실행되면', tag: 'XSS', text: '같은 원인, 다른 자리' },
          { title: '컬럼 이름처럼 값이 아니면', tag: '허용 목록' },
        ],
      },
    ],
  },
  {
    title: '금고실 심부름을 갔다',
    rows: [
      {
        chain: true,
        parts: [
          { title: '서버에게 주소를 준다', tag: 'SSRF', text: '내부 주소 169.254…' },
          {
            title: '갈 곳을 정해 둔다',
            tag: '허용 목록',
            text: '내부 IP 차단, 네트워크 분리',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '열린 뒷문과 납품받은 부품',
    rows: [
      {
        parts: [
          { title: '기본 비밀번호, 열린 화면', tag: '보안 설정 오류' },
          { title: '가져다 쓴 라이브러리', tag: '공급망', text: '버전 고정, 취약점 검사' },
        ],
      },
      {
        parts: [
          {
            title: '뚫려도 갈 곳이 적게',
            tag: '최소 권한',
            text: '확인에 실패하면 막히게',
            tone: 'link',
          },
        ],
      },
    ],
  },
  {
    title: '신청서의 칸',
    rows: [
      {
        parts: [
          {
            title: '없는 칸을 몰래 적었다',
            tag: '대량 할당',
            text: '받을 칸만 고른다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
