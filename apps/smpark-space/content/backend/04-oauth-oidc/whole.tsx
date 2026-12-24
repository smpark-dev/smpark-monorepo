import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '등장인물',
    next: '앱이 비밀번호를 받지 않고 관리실로 보낸다',
    rows: [
      {
        parts: [
          { title: '집주인', tag: '사용자' },
          { title: '청소 업체', tag: '클라이언트(앱)', tone: 'accent' },
        ],
      },
      {
        parts: [
          { title: '관리실', tag: '인가 서버', text: '확인하고 출입증을 준다', tone: 'link' },
          { title: '우리 집', tag: '리소스 서버(API)', text: '출입증을 보고 연다' },
        ],
      },
    ],
  },
  {
    title: '허락받고 교환권 받기',
    next: '앱의 서버가 교환권을 들고 간다',
    rows: [
      {
        chain: true,
        parts: [
          { title: '앱이 보낸다', tag: 'scope', text: '들어갈 범위를 적는다' },
          { title: '관리실에서', text: '집주인이 로그인하고 허락한다' },
          { title: '앱이 받는다', tag: '인가 코드', text: '한 번만 쓰는 교환권', tone: 'accent' },
        ],
      },
      {
        parts: [
          { title: '내가 시작한 요청이 맞나', tag: 'state', text: '엉뚱한 요청(CSRF)을 막는다' },
          { title: '가로채도 못 쓰게', tag: 'PKCE', text: '해시를 먼저 보내고 원래 값은 나중에' },
        ],
      },
    ],
  },
  {
    title: '교환권을 출입증으로',
    next: '출입증을 보여 준다',
    rows: [
      {
        parts: [
          { title: '임시 출입증', tag: 'access 토큰', text: '짧게 쓴다', tone: 'accent' },
          { title: '새로 받는 증서', tag: 'refresh 토큰', text: '만료되면 다시 받는다' },
          { title: '신분증', tag: 'ID 토큰', text: '누구인지 적혀 있다', tone: 'link' },
        ],
      },
    ],
  },
  {
    title: '출입증 쓰기',
    rows: [
      { parts: [{ title: 'API를 부른다', tag: 'OAuth 2.0', text: '“들어가도 된다”를 맡긴 것' }] },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '로그인에 쓰려면',
    from: [3],
    rows: [
      {
        parts: [
          {
            title: '“누구다”를 알려 주는 약속',
            tag: 'OIDC',
            text: 'OAuth 위에 ID 토큰을 더했다',
            tone: 'link',
          },
        ],
      },
      {
        parts: [
          {
            title: '도장 확인용 공개 키 목록',
            tag: 'JWKS',
            text: '서명, 발급한 곳, 받는 앱, 만료를 본다',
          },
        ],
      },
    ],
  },
  {
    title: '토큰을 지키는 법',
    from: [4],
    rows: [
      {
        parts: [
          { title: '스크립트가 못 읽게', tag: 'HttpOnly 쿠키', text: 'XSS로 훔치기 어렵다' },
          { title: '오가는 길은', tag: 'HTTPS', text: '엿보지 못한다' },
        ],
      },
    ],
  },
  {
    title: '문 앞에서 확인하기',
    rows: [
      {
        parts: [
          { title: '도장을 스스로 본다', tag: 'JWT', text: '거둔 것인지 모른다' },
          { title: '관리실에 묻는다', tag: '토큰 확인 요청', text: '바로 거둘 수 있다' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
