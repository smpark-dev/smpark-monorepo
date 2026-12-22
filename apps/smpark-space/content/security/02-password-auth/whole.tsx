import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '가입할 때',
    next: '장부에 적어 둔다',
    rows: [
      {
        parts: [
          { title: '과일', tag: '비밀번호' },
          {
            title: '사람마다 다른 소금',
            tag: '솔트',
            text: '미리 만든 표를 못 쓰게 한다',
            tone: 'accent',
          },
          {
            title: '느린 믹서',
            tag: 'Argon2id · bcrypt',
            text: 'SHA-256은 너무 빠르다',
            tone: 'link',
          },
        ],
      },
    ],
  },
  {
    title: '장부',
    next: '다음에 로그인하면',
    rows: [
      {
        parts: [
          {
            title: '주스와 소금만 있다',
            tag: '비밀번호 해시',
            text: '암호화와 달리 되돌릴 수 없다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '로그인할 때',
    rows: [
      {
        chain: true,
        parts: [
          { title: '넣은 과일 + 장부의 소금' },
          { title: '같은 믹서로 간다', tag: '느린 해시' },
          { title: '주스끼리 비교', text: '같으면 통과', tone: 'accent' },
        ],
      },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '문 앞에서 지키기',
    from: [3],
    rows: [
      {
        parts: [
          { title: '한 문에 열쇠 천 개', tag: '무차별 대입', text: '요청 제한으로 늦춘다' },
          {
            title: '문마다 한 번씩',
            tag: '크리덴셜 스터핑',
            text: '유출된 비밀번호 거절, 이상한 시도 찾기',
            tone: 'accent',
          },
        ],
      },
      {
        parts: [
          {
            title: '아는 것 + 가진 것',
            tag: '다중 인증(MFA)',
            text: '가짜 사이트에는 패스키가 가장 강하다',
            tone: 'link',
          },
        ],
      },
    ],
  },
  {
    title: '요즘 비밀번호 규칙',
    from: [1],
    rows: [
      {
        parts: [
          { title: '길게, 흔한 것은 거절', tag: 'NIST 지침' },
          { title: '특수 문자 강제, 석 달마다 변경', text: '권하지 않는다' },
        ],
      },
    ],
  },
  {
    title: '또 하나의 문',
    rows: [
      {
        parts: [
          {
            title: '잊었을 때 받는 열쇠',
            tag: '재설정 링크',
            text: '한 번만, 잠깐만. 갈아서 저장',
            tone: 'accent',
          },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
