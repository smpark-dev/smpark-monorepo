import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '관계가 얽히고 정확해야 하면',
    rows: [
      {
        parts: [
          { title: '양식을 정한 서류철', tag: '관계형 DB', text: '스키마가 먼저' },
          { title: '맞대어 본다', tag: '조인', text: '새 질문에도 답한다' },
          { title: '함께 고친다', tag: 'ACID 트랜잭션', tone: 'accent' },
        ],
      },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '읽는 방법이 정해져 있으면: NoSQL',
    rows: [
      {
        parts: [
          { title: '한 상자에 통째로', tag: '문서형', text: 'MongoDB' },
          { title: '이름표로 바로', tag: '키-값', text: 'Redis, DynamoDB' },
        ],
      },
      {
        parts: [
          { title: '쏟아지는 기록', tag: '넓은 컬럼', text: 'Cassandra' },
          { title: '친구의 친구', tag: '그래프', text: 'Neo4j' },
        ],
      },
    ],
  },
  {
    title: '무엇부터 생각하나',
    rows: [
      {
        parts: [
          { title: '이 데이터는 무엇인가', tag: '정규화', text: '관계형의 질문' },
          { title: '어떻게 읽을 것인가', tag: '접근 방식', text: 'NoSQL의 질문', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '여러 곳에 두었는데 연락이 끊기면: CAP 정리',
    rows: [
      {
        parts: [
          { title: '틀린 답은 안 준다', tag: 'C 일관성', text: '일부는 거절한다' },
          { title: '언제나 답한다', tag: 'A 가용성', text: '옛 값일 수 있다' },
        ],
      },
      {
        parts: [
          {
            title: '연락이 되면 결국 같아진다',
            tag: '최종 일관성',
            text: 'A를 골랐을 때',
            tone: 'link',
          },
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

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
