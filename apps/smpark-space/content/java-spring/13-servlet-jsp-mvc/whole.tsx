import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '문 앞',
      rows: [
        [
          { id: 'customer', title: '손님이 맡긴다', tag: '요청', text: '주소와 맡길 것' },
          {
            id: 'building',
            title: '빈 직원을 붙여 준다',
            tag: '톰캣',
            text: '손님마다 스레드 하나',
          },
        ],
      ],
    },
    {
      title: '접수대',
      rows: [
        [
          {
            id: 'counter',
            title: '읽고, 맡길 곳을 정한다',
            tag: '서블릿',
            text: 'MVC의 Controller',
            tone: 'link',
          },
        ],
      ],
    },
    {
      title: '세탁실',
      rows: [
        [
          {
            id: 'laundry',
            title: '규칙대로 처리한다',
            tag: '모델',
            text: '화면이 바뀌어도 그대로',
          },
        ],
        [{ id: 'q1', title: '저장했나, 보기만 했나?', ask: true }],
      ],
    },
    {
      title: '돌려보내기',
      rows: [
        [
          {
            id: 'redirect',
            title: '다른 주소로 다시 오세요',
            tag: '리다이렉트',
            text: '302, 전표는 버려진다',
            tone: 'accent',
          },
          { id: 'forward', title: '안쪽으로 넘긴다', tag: '포워드', text: '전표도 함께 간다' },
        ],
        [
          {
            id: 'wrap',
            title: '양식의 빈칸을 채운다',
            tag: 'JSP',
            text: 'MVC의 View',
            tone: 'link',
          },
        ],
      ],
    },
  ],
  edges: [
    { from: 'customer', to: 'building' },
    { from: 'building', to: 'counter' },
    { from: 'counter', to: 'laundry' },
    { from: 'laundry', to: 'q1' },
    { from: 'q1', to: 'redirect', label: '저장' },
    { from: 'q1', to: 'forward', label: '보기' },
    { from: 'forward', to: 'wrap' },
    { from: 'redirect', to: 'customer', label: '새 요청', back: true, side: 'left' },
  ],
};

const APART: IStage[] = [
  {
    title: '접수대의 하루',
    from: [2],
    rows: [
      {
        chain: true,
        parts: [
          { title: '차린다', tag: 'init', text: '한 번' },
          { title: '받는다', tag: 'service', text: '손님마다' },
          { title: '치운다', tag: 'destroy', text: '한 번' },
        ],
      },
      {
        parts: [
          {
            title: '메모지에 적으면 섞인다',
            tag: '필드',
            text: '접수대는 하나, 직원은 여럿',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '맡아 두는 칸(스코프), 좁은 것부터',
    from: [2],
    rows: [
      {
        parts: [
          { title: '포장대 위 메모', tag: 'page', text: 'JSP 한 장' },
          { title: '이번 전표', tag: 'request', text: '답할 때까지' },
        ],
      },
      {
        parts: [
          { title: '이름 붙은 보관 칸', tag: 'session', text: '나갈 때까지' },
          { title: '벽의 안내판', tag: 'application', text: '모두에게, 늘' },
        ],
      },
    ],
  },
  {
    title: '일을 나누는 방법',
    from: [2],
    rows: [
      {
        parts: [
          { title: '사장 혼자 다 한다', tag: '모델 1', text: '계산이 화면마다 복사된다' },
          { title: '셋이 나눠 한다', tag: '모델 2', text: '고칠 까닭끼리 떨어진다' },
        ],
      },
      {
        parts: [
          {
            title: '앞문을 하나로 모은다',
            tag: 'DispatcherServlet',
            text: '스프링 MVC가 더한 것',
            tone: 'link',
          },
        ],
      },
    ],
  },
  {
    title: '돌려보낼 때 조심할 것',
    from: [4],
    rows: [
      {
        parts: [
          {
            title: '글자가 그대로 나간다',
            tag: 'XSS',
            text: 'c:out으로 감싼다',
            tone: 'accent',
          },
          { title: '새로고침해도 한 번만', tag: 'PRG', text: '저장한 뒤 다시 오게 한다' },
        ],
      },
      {
        parts: [
          { title: '양식에 코드를 안 섞는다', tag: 'JSTL', text: '되풀이와 조건은 태그로' },
          { title: '바깥 가게로 보내지 않는다', tag: '오픈 리다이렉트', text: '허락한 주소만' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
