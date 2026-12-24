import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '무엇을 가장 자주 하나',
      rows: [
        [
          {
            id: 'q1',
            title: '얽혀 있고 함께 정확히 고쳐야 하나?',
            text: '주문, 결제, 회원',
            ask: true,
          },
        ],
        [
          {
            id: 'rdb',
            title: '양식을 정한 서류철',
            tag: '관계형 DB',
            text: '조인, ACID 트랜잭션',
            tone: 'accent',
          },
          {
            id: 'q2',
            title: '어떻게 꺼내 쓰나?',
            tag: 'NoSQL',
            text: '읽는 방법이 정해져 있다',
            ask: true,
          },
        ],
        [
          { id: 'doc', title: '한 상자에 통째로', tag: '문서형', text: 'MongoDB' },
          { id: 'kv', title: '이름표로 바로', tag: '키-값', text: 'Redis' },
        ],
        [
          { id: 'wide', title: '쏟아지는 기록', tag: '넓은 컬럼', text: 'Cassandra' },
          { id: 'gr', title: '친구의 친구', tag: '그래프', text: 'Neo4j' },
        ],
      ],
    },
    {
      title: '여러 곳에 두었는데 연락이 끊기면: CAP 정리',
      apart: true,
      rows: [
        [{ id: 'cap', title: '무엇을 지킬까?', tag: '네트워크 분할', ask: true }],
        [
          { id: 'cc', title: '틀린 답은 안 준다', tag: 'C 일관성', text: '일부는 거절한다' },
          { id: 'aa', title: '언제나 답한다', tag: 'A 가용성', text: '옛 값일 수 있다' },
        ],
        [{ id: 'ev', title: '연락이 되면 결국 같아진다', tag: '최종 일관성' }],
      ],
    },
  ],
  edges: [
    { from: 'q1', to: 'rdb', label: '그렇다' },
    { from: 'q1', to: 'q2', label: '아니다' },
    { from: 'q2', to: 'doc', label: '통째로' },
    { from: 'q2', to: 'kv', label: '키로' },
    { from: 'q2', to: 'wide', label: '대량 쓰기', side: 'left' },
    { from: 'q2', to: 'gr', label: '관계로' },
    { from: 'cap', to: 'cc', label: '잔액' },
    { from: 'cap', to: 'aa', label: '좋아요 수' },
    { from: 'aa', to: 'ev' },
  ],
};

const APART: IStage[] = [
  {
    title: '무엇부터 생각하나',
    rows: [
      {
        parts: [
          { title: '이 데이터는 무엇인가', tag: '정규화', text: '관계형의 질문. 스키마가 먼저' },
          { title: '어떻게 읽을 것인가', tag: '접근 방식', text: 'NoSQL의 질문', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '섞어 쓰기',
    rows: [
      {
        parts: [
          {
            title: '맞는 것을 함께',
            tag: '폴리글랏 퍼시스턴스',
            text: '주문은 관계형, 세션은 Redis',
          },
          { title: '일부만 유연하게', tag: 'JSON 컬럼', text: 'NoSQL 전에 검토' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
