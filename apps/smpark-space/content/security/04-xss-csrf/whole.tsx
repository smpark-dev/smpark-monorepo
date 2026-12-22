import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    { title: '어디서 시작됐나', rows: [[{ id: 'q1', title: '우리 화면 안인가?', ask: true }]] },
    {
      title: '게시판에 끼워 넣기: XSS',
      rows: [
        [
          {
            id: 'q2',
            title: '어느 길로 끼어들었나',
            tag: 'XSS',
            text: '우리 사이트 권한으로 실행',
          },
        ],
        [
          { id: 's', title: '저장됐다가', tag: '저장형', text: '모두가 당한다', tone: 'accent' },
          { id: 'r', title: '되돌아와서', tag: '반사형', text: '링크를 누른 사람' },
          { id: 'd', title: '브라우저 안에서', tag: 'DOM 기반', text: 'innerHTML' },
        ],
        [{ id: 'x1', title: 'HTML을 허용하나?', ask: true }],
        [
          {
            id: 'esc',
            title: '글자로만 그린다',
            tag: '이스케이프',
            text: 'React의 {변수}',
            tone: 'link',
          },
          { id: 'san', title: '허용한 것만 남긴다', tag: '정화', text: 'DOMPurify', tone: 'link' },
        ],
        [
          { id: 'x2', title: '그래도 뚫렸다면', tag: 'CSP', text: '허락한 스크립트만' },
          {
            id: 'x3',
            title: '훔쳐 갈 것을 줄인다',
            tag: 'HttpOnly',
            text: '요청에는 여전히 붙는다',
            tone: 'accent',
          },
        ],
      ],
    },
    {
      title: '밖에서 시킨 요청을 거르기: CSRF',
      apart: true,
      rows: [
        [{ id: 'c0', title: '다른 사이트가 요청을 시킨다', tag: 'CSRF', text: '응답은 못 읽는다' }],
        [{ id: 'c1', title: '인증이 저절로 붙나?', tag: '쿠키', ask: true }],
        [
          {
            id: 'c2',
            title: '걱정 없다',
            tag: 'Authorization 헤더',
            text: '프리플라이트가 막는다. 대신 XSS에 약하다',
          },
          { id: 'c3', title: '같은 사이트인가?', tag: 'SameSite', ask: true },
        ],
        [
          { id: 'c4', title: '쿠키가 안 붙는다', tag: 'Lax, Strict', tone: 'link' },
          {
            id: 'c5',
            title: '모르는 값을 묻는다',
            tag: 'CSRF 토큰',
            text: 'Origin도 견준다',
            tone: 'link',
          },
        ],
      ],
    },
  ],
  edges: [
    { from: 'q1', to: 'q2', label: '그렇다' },
    { from: 'q2', to: 's' },
    { from: 'q2', to: 'r' },
    { from: 'q2', to: 'd' },
    { from: 's', to: 'x1' },
    { from: 'r', to: 'x1' },
    { from: 'd', to: 'x1' },
    { from: 'x1', to: 'esc', label: '아니다' },
    { from: 'x1', to: 'san', label: '그렇다' },
    { from: 'esc', to: 'x2' },
    { from: 'san', to: 'x3' },
    { from: 'x2', to: 'x3' },
    { from: 'c0', to: 'c1' },
    { from: 'c1', to: 'c2', label: '아니다' },
    { from: 'c1', to: 'c3', label: '그렇다' },
    { from: 'c3', to: 'c4', label: '아니다' },
    { from: 'c3', to: 'c5', label: '하위 도메인' },
  ],
};

const APART: IStage[] = [
  {
    title: '어느 쪽을 먼저 막나',
    rows: [
      {
        parts: [
          {
            title: 'XSS가 뚫리면 토큰도 읽힌다',
            tag: 'XSS 먼저',
            text: '비밀번호를 다시 묻는다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '자리마다 막는 법이 다르다',
    rows: [
      {
        parts: [
          { title: '글', tag: '이스케이프' },
          { title: '링크 주소', tag: 'https인지 확인' },
          { title: '스크립트 안', tag: 'JSON으로 바꾸기' },
        ],
      },
    ],
  },
  {
    title: '쿠키에 적을 것',
    rows: [
      {
        parts: [
          { title: '훔치지 못하게', tag: 'HttpOnly' },
          { title: 'HTTPS만', tag: 'Secure' },
          { title: '덮어쓰지 못하게', tag: '__Host-' },
        ],
      },
    ],
  },
  {
    title: '막아 주지 않는 것',
    rows: [
      {
        parts: [
          { title: '같은 출처 안의 코드', tag: '동일 출처 정책', tone: 'accent' },
          { title: 'GET으로 바꾸기', tag: 'Lax도 붙는다', text: '링크로 들어오면', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '토큰을 주고받는 법',
    rows: [
      {
        parts: [
          { title: '서버가 기억한다', tag: '세션의 토큰' },
          { title: '쿠키와 헤더를 견준다', tag: '이중 제출 쿠키', text: '서명해서' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
