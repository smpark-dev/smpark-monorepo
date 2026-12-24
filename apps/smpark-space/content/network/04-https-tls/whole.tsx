import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '지키려는 세 가지',
    next: '그래서 대화 전에 약속한다',
    rows: [
      {
        parts: [
          { title: '엿보기 막기', tag: '기밀성' },
          { title: '바꿔치기 막기', tag: '무결성' },
          { title: '가짜 막기', tag: '인증' },
        ],
      },
    ],
  },
  {
    title: '비밀 약속: TLS 핸드셰이크',
    rows: [
      {
        chain: true,
        parts: [
          { title: '인사와 열쇠 재료', tag: '키 교환', text: '왕복 한 번' },
          { title: '신분증 확인', tag: '인증서' },
          { title: '둘만의 열쇠', tag: '세션 키', text: '이제 이걸로 대화', tone: 'accent' },
        ],
      },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '자물쇠 두 종류',
    from: [2],
    rows: [
      {
        parts: [
          {
            title: '열쇠 한 쌍',
            tag: '공개키와 개인키',
            text: '느리다. 열쇠를 정할 때와 전자 서명에',
          },
          { title: '같은 열쇠', tag: '대칭키', text: '빠르다. 실제 대화에', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '신분증을 믿는 까닭',
    from: [2],
    rows: [
      {
        chain: true,
        parts: [
          { title: '원래 믿는 곳', tag: '루트 인증서', text: '기기에 들어 있다' },
          { title: '이어서 보증', tag: 'CA의 서명' },
          { title: '이 사이트', tag: '서버 인증서', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '알아 둘 것',
    from: [2],
    rows: [
      {
        parts: [
          {
            title: '나중에 열쇠를 잃어도 옛 대화는 안전',
            tag: '전방 비밀성',
            text: '연결마다 새 열쇠',
          },
          { title: '자물쇠 표시', tag: 'HTTPS', text: '길은 안전. 착한 사이트라는 뜻은 아니다' },
        ],
      },
    ],
  },
  {
    title: '신분증을 다루는 법',
    rows: [
      {
        parts: [
          {
            title: '가운데 고리가 빠졌다',
            tag: '중간 인증서',
            text: '브라우저에서만 된다',
            tone: 'accent',
          },
          { title: '서로 신분증을 본다', tag: '상호 TLS(mTLS)', text: '서버끼리' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
