import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '왜 증표가 필요한가',
    next: '증표를 들고 다닐 그릇',
    rows: [
      {
        parts: [
          {
            title: '서버는 앞의 요청을 기억하지 않는다',
            tag: '무상태',
            text: '"아까 로그인한 사람이에요"',
          },
        ],
      },
    ],
  },
  {
    title: '그릇: 쿠키',
    next: '그릇에 무엇을 담을까',
    rows: [
      {
        chain: true,
        parts: [
          { title: '서버가 준다', tag: 'Set-Cookie' },
          { title: '브라우저가 보관' },
          { title: '저절로 보낸다', tag: 'Cookie 헤더', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '담는 내용 두 가지',
    rows: [
      {
        parts: [
          { title: '번호표만', tag: '세션 ID', text: '정보는 서버 저장소에', tone: 'link' },
          {
            title: '도장 찍힌 이용권',
            tag: '토큰(JWT)',
            text: '정보와 서명을 함께',
            tone: 'accent',
          },
        ],
      },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '서로 다른 장단점',
    from: [3],
    rows: [
      {
        parts: [
          { title: '지우면 바로 로그아웃', tag: '세션', text: '서버를 늘리면 공유 저장소 필요' },
          { title: '저장소를 안 봐도 된다', tag: 'JWT', text: '중간 취소가 어렵다' },
        ],
      },
    ],
  },
  {
    title: '토큰의 약점 채우기',
    from: [3],
    rows: [
      {
        chain: true,
        parts: [
          { title: '짧은 이용권', tag: 'access 토큰' },
          { title: '새로 바꿔 주는 표', tag: 'refresh 토큰', text: '쓸 때마다 회전' },
          { title: '옛 표가 또 오면', tag: '재사용 감지', text: '모두 끊는다', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '토큰을 어디에 둘까',
    from: [3],
    rows: [
      {
        parts: [
          { title: '코드가 읽을 수 있다', tag: 'localStorage', text: 'XSS에 약하다' },
          {
            title: '코드가 못 읽는다',
            tag: 'HttpOnly 쿠키',
            text: 'CSRF를 함께 막는다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '쿠키를 지키는 표시',
    from: [2],
    rows: [
      {
        parts: [
          { title: '코드가 못 읽게', tag: 'HttpOnly', text: 'XSS' },
          { title: '암호 길로만', tag: 'Secure', text: 'HTTPS' },
          { title: '다른 사이트에서는', tag: 'SameSite', text: 'CSRF' },
        ],
      },
    ],
  },
  {
    title: '로그인한 뒤에도',
    rows: [
      {
        parts: [
          {
            title: '미리 심은 번호로 들어온다',
            tag: '세션 고정',
            text: '로그인하면 번호를 새로',
            tone: 'accent',
          },
          { title: '로그아웃해도 통과한다', tag: '토큰 거두기', text: '짧은 수명, 거부 목록' },
        ],
      },
    ],
  },
  {
    title: '브라우저에 적어 두는 곳',
    rows: [
      {
        parts: [
          { title: '다음에 와도 남는다', tag: 'localStorage', text: '화면 설정' },
          { title: '탭을 닫으면 사라진다', tag: 'sessionStorage', text: '탭마다 따로' },
        ],
      },
      {
        parts: [
          { title: '하위 도메인도 한 식구', tag: '사이트', text: 'api.에도 Lax 쿠키가 간다' },
          { title: '셋이 다 같아야 한다', tag: '출처', text: 'CORS의 기준', tone: 'accent' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
