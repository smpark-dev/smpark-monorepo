import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '주문서 쓰기',
    next: '서버에 보낸다',
    rows: [
      {
        parts: [
          { title: '무엇을 할지', tag: '메서드' },
          { title: '어디에', tag: '경로', text: '쿼리 스트링도 여기' },
          { title: '부가 정보', tag: '헤더' },
          { title: '내용', tag: '본문', text: 'JSON 등' },
        ],
      },
      { parts: [{ title: '이 한 장이', tag: 'HTTP 요청', tone: 'link' }] },
    ],
  },
  {
    title: '주방에서 처리',
    next: '결과를 돌려준다',
    rows: [
      {
        parts: [
          {
            title: '앞의 주문을 기억하지 않는다',
            tag: '무상태',
            text: '필요한 정보를 매번 들고 온다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '결과 받기',
    rows: [
      {
        parts: [
          { title: '됐어요', tag: '2xx' },
          { title: '저쪽으로', tag: '3xx' },
          { title: '손님 쪽 문제', tag: '4xx' },
          { title: '가게 쪽 문제', tag: '5xx' },
        ],
      },
      { parts: [{ title: '이 세 자리 숫자가', tag: '상태 코드', tone: 'link' }] },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '메서드의 성질',
    from: [1],
    rows: [
      {
        parts: [
          { title: '가져와', tag: 'GET', text: '안전하고 멱등' },
          { title: '만들어', tag: 'POST', text: '멱등 아님', tone: 'accent' },
          { title: '통째로 바꿔', tag: 'PUT', text: '멱등' },
          { title: '지워', tag: 'DELETE', text: '멱등' },
        ],
      },
      {
        parts: [
          {
            title: '여러 번 보내도 결과가 같다',
            tag: '멱등성',
            text: '다시 보내도 되는지의 기준',
            tone: 'link',
          },
        ],
      },
    ],
  },
  {
    title: '버전마다 빨라진 점',
    from: [1, 3],
    rows: [
      {
        parts: [
          { title: '한 연결로 여러 주문', tag: 'HTTP/2', text: '멀티플렉싱' },
          {
            title: '하나가 막혀도 나머지는 간다',
            tag: 'HTTP/3',
            text: 'QUIC. TCP의 HOL 블로킹을 푼다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '헷갈리는 두 숫자',
    from: [3],
    rows: [
      {
        parts: [
          { title: '누군지 모르겠어요', tag: '401', text: '인증 실패' },
          { title: '누군지는 아는데 안 돼요', tag: '403', text: '인가 실패' },
        ],
      },
    ],
  },
  {
    title: '주소를 옮길 때',
    from: [3],
    rows: [
      {
        parts: [
          { title: '빈손으로 간다', tag: '301 · 302', text: 'POST가 GET으로' },
          {
            title: '주문서를 들고 간다',
            tag: '308 · 307',
            text: '본문까지 그대로',
            tone: 'accent',
          },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
