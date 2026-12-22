import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '백화점으로 시작',
    next: '경계가 무너지기 전에',
    rows: [
      {
        parts: [
          {
            title: '코드, 배포, DB가 하나',
            tag: '모놀리식',
            text: '단순하다. 트랜잭션 하나로 묶는다',
            tone: 'link',
          },
        ],
      },
    ],
  },
  {
    title: '층마다 구역 나누기',
    next: '그래도 부하나 배포가 막히면',
    rows: [
      {
        parts: [
          {
            title: '배포는 하나, 안쪽은 엄격히',
            tag: '모듈러 모놀리스',
            text: '많은 팀은 여기서 충분하다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '필요한 곳만 별관으로',
    next: '팀이 여럿이고 이유가 분명하면',
    rows: [
      {
        parts: [
          {
            title: '입구를 두고 하나씩 옮긴다',
            tag: '교살자 무화과 패턴',
            text: '한 번에 갈아엎지 않는다',
          },
        ],
      },
    ],
  },
  {
    title: '골목 상권',
    rows: [
      {
        parts: [
          { title: '따로 배포, 따로 확장', tag: 'MSA', text: '서비스마다 DB' },
          {
            title: '길을 건너야 한다',
            tag: '네트워크 호출',
            text: '느리고 실패한다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '골목 상권에 필요한 것',
    from: [4],
    rows: [
      {
        parts: [
          { title: '하나의 입구', tag: 'API 게이트웨이' },
          { title: '소식 전하기', tag: '메시지' },
          { title: '어디서 느린가', tag: '분산 추적' },
        ],
      },
    ],
  },
  {
    title: '여러 가게가 함께 하는 주문',
    from: [4],
    rows: [
      {
        chain: true,
        parts: [
          { title: '주문을 대기로', tag: '사가' },
          { title: '결제가 실패하면', text: '길 건너의 일' },
          { title: '반대로 한 번 더', tag: '보상 작업', text: '주문 취소', tone: 'accent' },
        ],
      },
      { parts: [{ title: '잠깐 안 맞아도 결국 맞는다', tag: '최종 일관성' }] },
    ],
  },
  {
    title: '어디서 자를까',
    from: [3],
    rows: [
      {
        parts: [
          { title: '함께 바뀌는 업무끼리', tag: '바운디드 컨텍스트', text: 'DDD' },
          { title: '한 팀이 맡을 크기', tag: '콘웨이의 법칙' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
