import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '통로에 들어선다: 필터 체인',
      rows: [
        [
          {
            id: 'in',
            title: '요청이 온다',
            tag: 'FilterChainProxy',
            text: 'SecurityFilterChain을 고른다',
          },
        ],
        [
          {
            id: 'ctx',
            title: '맡겨 둔 탑승권을 찾는다',
            tag: 'SecurityContextHolder',
            text: 'ThreadLocal이라 스레드마다',
          },
        ],
        [
          {
            id: 'csrf',
            title: '바꾸는 요청에 토큰이 있나?',
            tag: 'CsrfFilter',
            text: 'CSRF 토큰',
            ask: true,
          },
        ],
        [
          {
            id: 'c403',
            title: '여기서 끝난다',
            tag: '403',
            text: '로그인을 안 했어도',
            tone: 'accent',
          },
          { id: 'cr', title: '신분증을 냈나?', tag: '로그인 필터', ask: true },
        ],
      ],
    },
    {
      title: '누구인가: 인증',
      rows: [
        [{ id: 'an', title: '익명 탑승권을 준다', tag: '익명 인증' }, null],
        [
          {
            id: 'am',
            title: '확인을 맡긴다',
            tag: 'AuthenticationManager',
            text: 'UserDetailsService, PasswordEncoder',
          },
        ],
        [{ id: 'ok', title: '맞는가?', ask: true }],
        [
          { id: 'no', title: '거절한다', tag: '401' },
          {
            id: 'tk',
            title: '탑승권을 지닌다',
            tag: 'Authentication',
            text: '권한이 적혀 있다',
            tone: 'link',
          },
        ],
      ],
    },
    {
      title: '들어가도 되나: 인가',
      rows: [
        [
          {
            id: 'az',
            title: '규칙에 맞나?',
            tag: 'AuthorizationFilter',
            text: '위에서부터 처음 맞는 하나',
            ask: true,
          },
        ],
        [
          { id: 'go', title: '컨트롤러로', tag: 'DispatcherServlet', tone: 'link' },
          { id: 'ex', title: '거절을 바꾼다', tag: '401 또는 403' },
        ],
        [{ id: 'dn', title: '누구인지 아나?', tag: 'ExceptionTranslationFilter', ask: true }],
        [
          { id: 'd1', title: '로그인부터', tag: '401' },
          { id: 'd2', title: '권한이 없다', tag: '403', tone: 'accent' },
        ],
      ],
    },
  ],
  edges: [
    { from: 'in', to: 'ctx' },
    { from: 'ctx', to: 'csrf' },
    { from: 'csrf', to: 'c403', label: '없다' },
    { from: 'csrf', to: 'cr', label: '있다, GET' },
    { from: 'cr', to: 'an', label: '아니다' },
    { from: 'cr', to: 'am', label: '냈다' },
    { from: 'am', to: 'ok' },
    { from: 'ok', to: 'no', label: '아니다' },
    { from: 'ok', to: 'tk', label: '그렇다' },
    { from: 'an', to: 'az', side: 'left' },
    { from: 'tk', to: 'az' },
    { from: 'az', to: 'go', label: '그렇다' },
    { from: 'az', to: 'ex', label: '아니다' },
    { from: 'ex', to: 'dn' },
    { from: 'dn', to: 'd1', label: '모른다' },
    { from: 'dn', to: 'd2', label: '안다' },
  ],
};

const APART: IStage[] = [
  {
    title: '메서드에서 막기',
    rows: [
      {
        parts: [
          {
            title: '프록시로 확인한다',
            tag: '@PreAuthorize',
            text: '내부 호출은 안 걸린다',
            tone: 'accent',
          },
          { title: '남의 데이터인지', tag: '주인 확인', text: '서비스에서 직접' },
        ],
      },
    ],
  },
  {
    title: '탑승권을 누가 맡나',
    rows: [
      {
        parts: [
          { title: '서버가 맡는다', tag: '세션', text: 'CSRF를 켠다' },
          { title: '승객이 들고 온다', tag: '토큰(JWT)', text: '헤더면 CSRF를 꺼도 된다' },
        ],
      },
    ],
  },
  {
    title: '자주 막히는 곳',
    rows: [
      {
        parts: [
          { title: 'OPTIONS에는 토큰이 없다', tag: 'CorsFilter', text: 'http.cors' },
          {
            title: '두 번 도는 필터',
            tag: '@Component',
            text: '톰캣에도 등록된다',
            tone: 'accent',
          },
        ],
      },
      {
        parts: [
          { title: '역할 이름', tag: 'ROLE_ADMIN', text: 'hasRole은 ROLE_을 붙인다' },
          { title: '저장 방식 표시', tag: '{bcrypt}', text: '나중에 바꾸기 쉽다' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
