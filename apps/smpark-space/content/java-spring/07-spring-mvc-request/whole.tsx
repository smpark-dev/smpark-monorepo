import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '입구에서 거른다',
      rows: [
        [{ id: 'req', title: '요청이 온다', tag: '톰캣', text: '스레드 하나를 맡긴다' }],
        [{ id: 'fil', title: '들여보내도 되나?', tag: '필터', text: '보안, CORS', ask: true }],
        [
          { id: 'deny', title: '여기서 끝난다', tag: '401, 403' },
          { id: 'ds', title: '모두 한 데스크로', tag: 'DispatcherServlet', tone: 'link' },
        ],
      ],
    },
    {
      title: '갈 곳을 찾는다',
      rows: [
        [{ id: 'hm', title: '맡을 곳이 있나?', tag: 'HandlerMapping', ask: true }],
        [
          { id: 'nf', title: '없다고 답한다', tag: '404, 405' },
          { id: 'pre', title: '진료실 앞에서 확인', tag: '인터셉터', text: 'preHandle' },
        ],
      ],
    },
    {
      title: '차트를 채운다',
      rows: [
        [
          {
            id: 'ha',
            title: '값을 바꿀 수 있나?',
            tag: 'HandlerAdapter',
            text: '바인딩, @Valid',
            ask: true,
          },
        ],
        [
          {
            id: 'bad',
            title: '잘못된 요청',
            tag: '400',
            text: '컨트롤러 로그가 없다',
            tone: 'accent',
          },
          { id: 'con', title: '진료한다', tag: '컨트롤러', text: '서비스를 부른다', tone: 'link' },
        ],
      ],
    },
    {
      title: '결과지를 만든다',
      rows: [
        [{ id: 'ex', title: '예외가 났나?', ask: true }],
        [
          {
            id: 'mc',
            title: 'JSON으로 바꾼다',
            tag: '메시지 컨버터',
            text: '화면이면 ViewResolver',
          },
          {
            id: 'ca',
            title: '알맞은 응답으로',
            tag: '@ControllerAdvice',
            text: 'ProblemDetail',
            tone: 'accent',
          },
        ],
        [{ id: 'out', title: '정리하고 나간다', tag: 'afterCompletion', text: '필터를 거꾸로' }],
      ],
    },
  ],
  edges: [
    { from: 'req', to: 'fil' },
    { from: 'fil', to: 'deny', label: '아니다' },
    { from: 'fil', to: 'ds', label: '그렇다' },
    { from: 'ds', to: 'hm' },
    { from: 'hm', to: 'nf', label: '없다' },
    { from: 'hm', to: 'pre', label: '있다' },
    { from: 'pre', to: 'ha' },
    { from: 'ha', to: 'bad', label: '아니다' },
    { from: 'ha', to: 'con', label: '그렇다' },
    { from: 'con', to: 'ex' },
    { from: 'ex', to: 'mc', label: '아니다' },
    { from: 'ex', to: 'ca', label: '났다' },
    { from: 'mc', to: 'out' },
    { from: 'ca', to: 'out' },
  ],
};

const APART: IStage[] = [
  {
    title: '어디에 끼어드나',
    rows: [
      {
        parts: [
          { title: '서블릿 앞', tag: '필터', text: '모든 요청' },
          { title: '컨트롤러 앞뒤', tag: '인터셉터', text: '맡은 메서드를 안다' },
          { title: '빈의 메서드', tag: 'AOP', text: '트랜잭션' },
        ],
      },
    ],
  },
  {
    title: 'ControllerAdvice가 못 보는 것',
    rows: [
      {
        parts: [
          {
            title: '필터에서 난 예외',
            tag: 'AuthenticationEntryPoint',
            text: '시큐리티의 401',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '스레드가 묶인다',
    rows: [
      {
        parts: [
          { title: '응답까지 스레드 하나', tag: '스레드 풀', text: '기본 200개' },
          {
            title: '바깥 API가 느리면',
            tag: '시간 제한',
            text: '다른 요청도 멈춘다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '받을 것만 적는다',
    rows: [{ parts: [{ title: '엔티티로 바로 받지 않는다', tag: 'DTO', text: '@RequestBody' }] }],
  },
  {
    title: '로그를 잇는다',
    rows: [{ parts: [{ title: '요청 번호를 붙인다', tag: 'MDC', text: '끝나면 지운다' }] }],
  },
  {
    title: '병원 건물 앞과 안',
    rows: [
      {
        parts: [
          { title: '만들어 둔 것을 준다', tag: '웹 서버', text: 'Nginx' },
          {
            title: '코드를 돌려 만든다',
            tag: 'WAS',
            text: '톰캣. 서블릿을 돌본다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
