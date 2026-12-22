import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '누가 주문하는지에 따라 고른다',
    rows: [
      {
        parts: [
          {
            title: '메뉴판에서 고르기',
            tag: 'REST',
            text: '누구나. 공개 API와 일반 웹',
            tone: 'link',
          },
        ],
      },
      {
        parts: [
          { title: '주문서에 적기', tag: 'GraphQL', text: '화면마다 필요한 것이 다를 때' },
          { title: '내선 전화', tag: 'gRPC', text: '서버와 서버 사이', tone: 'accent' },
        ],
      },
    ],
  },
];

const APART: IStage[] = [
  {
    title: 'REST의 약속',
    rows: [
      {
        chain: true,
        parts: [
          { title: '무엇을', tag: '자원(URL)', text: '/orders/7' },
          { title: '어떻게', tag: 'HTTP 메서드', text: 'GET, POST, DELETE' },
          { title: '결과', tag: '상태 코드', text: '200, 201, 404', tone: 'accent' },
        ],
      },
      {
        parts: [
          { title: '손님을 기억하지 않는다', tag: '무상태' },
          { title: '다음에 할 일의 링크까지', tag: 'HATEOAS', text: '대부분 여기까지는 안 한다' },
        ],
      },
    ],
  },
  {
    title: 'GraphQL이 푸는 것과 어려운 것',
    rows: [
      {
        parts: [
          { title: '필요 없는 것까지 받음', tag: '오버페칭', text: '적은 것만 받는다' },
          { title: 'DB를 수십 번 부름', tag: 'N+1 문제', text: '모아서 묻는다', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: 'gRPC가 빠른 까닭',
    rows: [
      {
        parts: [
          { title: '약속 파일에서 코드를 만든다', tag: 'Protocol Buffers', text: '작은 이진 형식' },
          { title: '한 연결로 여러 요청', tag: 'HTTP/2', text: '브라우저는 gRPC-Web 필요' },
        ],
      },
    ],
  },
  {
    title: '긴 목록 나눠 주기',
    rows: [
      {
        parts: [
          { title: '몇 개 건너뛰고', tag: 'offset', text: '쪽 이동이 쉽다. 뒤로 갈수록 느리다' },
          {
            title: '이것 다음부터',
            tag: 'cursor(커서 페이지네이션)',
            text: '인덱스로 바로 찾아 빠르다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
