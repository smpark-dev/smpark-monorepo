import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '기다림에 한계 두기',
    next: '잠깐의 문제일 수 있으니',
    rows: [
      {
        parts: [
          {
            title: '정한 시간이 지나면 끊는다',
            tag: '타임아웃',
            text: '연결과 응답을 따로 정한다',
            tone: 'link',
          },
        ],
      },
    ],
  },
  {
    title: '조금 있다 다시 걸기',
    next: '그래도 계속 실패하면',
    rows: [
      {
        parts: [
          { title: '간격을 늘린다', tag: '지수 백오프' },
          { title: '시각을 흩는다', tag: '지터' },
          { title: '두 번 해도 괜찮게', tag: '멱등성 키', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '한동안 걸지 않기',
    next: '그동안 손님에게는',
    rows: [
      {
        chain: true,
        parts: [
          { title: '평소처럼', tag: '닫힘', text: '실패율을 센다' },
          { title: '바로 실패', tag: '열림', text: '기다리지 않는다', tone: 'accent' },
          { title: '한 통만', tag: '반열림', text: '받으면 닫힘' },
        ],
      },
      { parts: [{ title: '이 차단기의 이름', tag: '서킷 브레이커' }] },
    ],
  },
  {
    title: '있는 것으로 답하기',
    rows: [
      {
        parts: [
          {
            title: '인기 상품이라도 보여 준다',
            tag: '대체 응답',
            text: '핵심 기능은 살린다',
            tone: 'link',
          },
        ],
      },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '막지 않으면',
    from: [1],
    rows: [
      {
        chain: true,
        parts: [
          { title: '느린 거래처 하나', text: '죽은 것보다 위험하다' },
          { title: '기다리다 묶인다', tag: '스레드, 연결' },
          { title: '모두 멈춘다', tag: '연쇄 장애', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '우리가 받는 전화',
    rows: [
      {
        parts: [
          { title: '한 사람당 몇 번까지', tag: '처리율 제한', text: '토큰 버킷' },
          { title: '너무 많아요', tag: '429', text: 'Retry-After', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '나누고 버려서 살리기',
    rows: [
      {
        parts: [
          { title: '거래처마다 전화기 따로', tag: '벌크헤드', text: '하나가 막혀도 남는다' },
          { title: '덜 중요한 것부터 거절', tag: '부하 차단', text: '503' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
