import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '이름 빌리기',
    next: '누가 장부를 맡을지 정한다',
    rows: [
      {
        parts: [
          { title: '이름을 등록한다', tag: '도메인', text: '해마다 연장' },
          { title: '대신 올려 주는 곳', tag: '등록 대행사' },
        ],
      },
    ],
  },
  {
    title: '안내소 정하기',
    next: '장부에 줄을 적는다',
    rows: [
      {
        parts: [
          {
            title: '여기에 물어보세요',
            tag: '네임서버',
            text: '지금 어느 장부를 보는지 확인',
            tone: 'link',
          },
        ],
      },
    ],
  },
  {
    title: '장부에 적기: DNS 레코드',
    next: '손님이 이름을 말하면',
    rows: [
      {
        parts: [
          { title: '이름 옆에 주소', tag: 'A 레코드', text: 'IPv6는 AAAA', tone: 'accent' },
          { title: '이름 옆에 다른 이름', tag: 'CNAME', text: '주소가 바뀌어도 따라간다' },
        ],
      },
      {
        parts: [
          { title: '편지 받을 곳', tag: 'MX' },
          { title: '자유로운 글', tag: 'TXT' },
          { title: '발급해도 되는 곳', tag: 'CAA' },
        ],
      },
    ],
  },
  {
    title: '손님이 찾아온다',
    rows: [
      {
        chain: true,
        parts: [
          { title: '어디예요?', tag: 'DNS 조회' },
          { title: '한동안 기억', tag: 'TTL', text: '바꿔도 이 시간은 옛 주소' },
          { title: '가게로', tag: '서버', tone: 'accent' },
        ],
      },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '맨 앞 이름의 규칙',
    from: [3],
    rows: [
      {
        parts: [
          {
            title: 'example.com에는 CNAME을 못 쓴다',
            tag: '루트 도메인',
            text: 'NS와 SOA가 있어야 한다',
          },
          { title: '안내소가 대신 찾아 숫자로 답한다', tag: 'ALIAS · CNAME 평탄화' },
        ],
      },
    ],
  },
  {
    title: '내 이름임을 증명하기',
    from: [3],
    rows: [
      {
        chain: true,
        parts: [
          { title: '이 글자를 적어 보세요', tag: 'ACME DNS-01' },
          { title: '장부에 적는다', tag: 'TXT' },
          { title: '확인되면', tag: '인증서', text: 'HTTPS를 쓴다', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '새 이름 덧붙이기',
    from: [3],
    rows: [
      {
        parts: [
          { title: 'staging.example.com', tag: '서브도메인', text: '줄 하나만 더 적으면 된다' },
        ],
      },
    ],
  },
  {
    title: '우리 이름으로 보낸 편지임을 알리기',
    from: [3],
    rows: [
      {
        parts: [
          { title: '부치는 우체국 목록', tag: 'SPF' },
          { title: '진짜 도장인지', tag: 'DKIM' },
          { title: '안 맞으면 어떻게 할지', tag: 'DMARC', text: '보고만 받기부터', tone: 'accent' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
