import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const MONGO_NOSQL = {
  title: 'MongoDB — NoSQL Databases Explained',
  url: 'https://www.mongodb.com/resources/basics/databases/nosql-explained',
};
const MONGO_MODEL = {
  title: 'MongoDB 문서 — Data Modeling',
  url: 'https://www.mongodb.com/docs/manual/data-modeling/',
};
const DYNAMO = {
  title: 'AWS — What is Amazon DynamoDB?',
  url: 'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html',
};
const CASSANDRA = {
  title: 'Apache Cassandra — Architecture Overview',
  url: 'https://cassandra.apache.org/doc/latest/cassandra/architecture/overview.html',
};
const CAP = { title: 'Wikipedia — CAP theorem', url: 'https://en.wikipedia.org/wiki/CAP_theorem' };
const PG_JSON = {
  title: 'PostgreSQL 문서 — JSON Types',
  url: 'https://www.postgresql.org/docs/current/datatype-json.html',
};

export const sqlNosql: Chapter = {
  slug: 'sql-nosql',
  order: 4,
  title: 'SQL과 NoSQL — 서류철과 상자',
  summary:
    '관계형 DB와 NoSQL의 차이, NoSQL의 네 가지 종류, 얻는 것과 포기하는 것, CAP 정리와 최종 일관성, 함께 쓰기',
  importance: 'frequent',
  goals: [
    '관계형 DB와 NoSQL의 차이를 표로 말할 수 있습니다.',
    'NoSQL의 종류와 각각 어울리는 곳을 설명할 수 있습니다.',
    'CAP 정리와 최종 일관성을 예로 설명할 수 있습니다.',
  ],
  minutes: 15,
  prerequisites: '2장(트랜잭션), 3장(정규화)',
  Note,
  deep: {
    summary:
      '같은 데이터를 PostgreSQL과 MongoDB에 넣어 견주고, 서버 두 대를 끊어 CAP을 눈으로 봤습니다.',
    minutes: 10,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'sql-vs-nosql',
      level: 'basic',
      frequent: true,
      must: true,
      question: 'SQL(관계형) DB와 NoSQL의 차이는?',
      answer: `관계형 데이터베이스는 미리 정의한 스키마의 테이블에 데이터를 정규화해 저장하고, SQL로 조인과 집계 같은 다양한 질의를 할 수 있으며, 여러 테이블에 걸친 ACID 트랜잭션으로 정확성을 보장합니다. 주로 서버 성능을 높이는 스케일 업과 읽기 복제로 확장하며, 쓰기를 여러 서버로 나누는 샤딩은 직접 설계해야 해 어렵습니다.

NoSQL은 문서, 키-값, 넓은 컬럼, 그래프 등 테이블이 아닌 모델을 쓰는 데이터베이스를 통틀어 부르는 말입니다. 대체로 스키마가 유연하고, 키를 기준으로 여러 서버에 데이터를 나눠 수평 확장하기 쉽게 설계되었습니다. 그 대신 조인이나 여러 데이터에 걸친 트랜잭션이 제한되거나 비싸고, 데이터를 어떻게 읽을지를 먼저 정해 그에 맞게 저장해야 하므로 처음 설계하지 않은 방식의 질의에는 약합니다.`,
      keywords: [
        '관계형 = 스키마·정규화·SQL·조인',
        'ACID 트랜잭션',
        '스케일 업·복제',
        'NoSQL = 다양한 모델',
        '유연한 스키마·수평 확장',
        '조인·트랜잭션 제한·접근 패턴 중심 설계',
      ],
      followUps: ['nosql-types', 'when-nosql'],
      sources: [MONGO_NOSQL],
    },
    {
      id: 'nosql-types',
      level: 'basic',
      question: 'NoSQL의 종류와 각각 어떤 곳에 쓰이나요?',
      answer: `문서형은 JSON과 비슷한 문서 단위로 저장해 관련 데이터를 한 문서에 담을 수 있고, 모양이 자주 바뀌거나 통째로 읽고 쓰는 데이터에 맞으며 MongoDB가 대표적입니다. 키-값형은 키로 값을 아주 빠르게 읽고 쓰는 단순한 구조로 세션, 캐시, 카운터에 쓰이며 Redis, DynamoDB가 있습니다.

넓은 컬럼형은 행 키와 많은 컬럼을 여러 서버에 분산 저장해 대량 쓰기와 시계열, 로그 데이터에 강하며 Cassandra, HBase가 있습니다. 그래프형은 노드와 관계를 저장해 친구 추천이나 경로 탐색처럼 관계를 여러 단계 따라가는 질의에 적합하며 Neo4j가 대표적입니다.`,
      keywords: [
        '문서형 = MongoDB, 통째로·유연한 모양',
        '키-값 = Redis·DynamoDB, 세션·캐시',
        '넓은 컬럼 = Cassandra, 대량 쓰기·시계열',
        '그래프 = Neo4j, 관계 탐색',
      ],
      sources: [MONGO_NOSQL, DYNAMO, CASSANDRA],
    },
    {
      id: 'when-nosql',
      level: 'practical',
      frequent: true,
      question: '언제 NoSQL을 선택하고, 언제 관계형을 선택하나요?',
      answer: `데이터 사이의 관계가 많고, 주문과 결제처럼 여러 데이터를 함께 정확하게 바꿔야 하며, 앞으로 어떤 질의가 필요할지 다 알 수 없다면 관계형이 적합합니다. 대부분의 일반 웹 서비스는 관계형으로 시작하는 것이 안전합니다.

NoSQL은 접근 방식이 키 조회처럼 명확하고 단순한데 데이터나 쓰기량이 한 서버로 감당하기 어려울 만큼 크거나, 문서를 통째로 읽고 쓰며 구조가 자주 바뀌거나, 세션과 캐시처럼 아주 빠른 응답이 필요하거나, 관계 탐색이 핵심인 경우에 고려합니다. 유연한 일부 속성만 필요하다면 관계형의 JSON 컬럼으로도 해결할 수 있으므로, 선택할 때는 얻는 확장성이나 유연성과 포기하는 트랜잭션, 조인, 질의 유연성을 함께 설명해야 합니다.`,
      keywords: [
        '관계 많음·정확성·예측 못 할 질의 → 관계형',
        '일반 서비스는 관계형으로 시작',
        '명확한 접근 + 큰 규모 → NoSQL',
        '통째로·잦은 구조 변경',
        '세션·캐시·관계 탐색',
        'JSON 컬럼 대안·트레이드오프 설명',
      ],
      sources: [MONGO_MODEL, PG_JSON],
    },
    {
      id: 'cap',
      level: 'practical',
      frequent: true,
      question: 'CAP 정리를 설명해 주세요.',
      answer: `CAP 정리는 분산 데이터 시스템이 일관성, 가용성, 분할 내성 세 가지를 동시에 모두 보장할 수 없다는 원리입니다. 일관성은 모든 노드가 같은 시점에 같은 최신 데이터를 보여 주는 것, 가용성은 장애가 없는 노드가 모든 요청에 응답하는 것, 분할 내성은 노드 간 네트워크가 끊겨도 시스템이 계속 동작하는 것입니다.

분산 환경에서 네트워크 분할은 피할 수 없으므로, 실제로는 분할이 일어났을 때 일관성과 가용성 중 무엇을 우선할지 선택하는 문제입니다. 일관성을 택하면 최신 값을 보장할 수 없는 노드는 요청을 거절하고, 가용성을 택하면 응답은 하지만 오래된 값을 줄 수 있으며 분할이 복구된 뒤 값을 맞추는 최종 일관성을 제공합니다. 잔액처럼 정확해야 하면 일관성, 좋아요 수처럼 잠깐 달라도 되면 가용성을 택합니다.`,
      keywords: [
        '일관성·가용성·분할 내성',
        '셋을 동시에 보장 불가',
        '분할은 피할 수 없음 → C vs A',
        'C = 요청 거절',
        'A = 오래된 값 가능·최종 일관성',
        '잔액 vs 좋아요 수',
      ],
      sources: [CAP],
    },
    {
      id: 'document-modeling',
      level: 'advanced',
      question: 'MongoDB 같은 문서형 DB에서 데이터를 모델링할 때 관계형과 무엇이 다른가요?',
      answer: `관계형은 데이터 자체의 구조를 기준으로 정규화해 나누고 필요할 때 조인합니다. 문서형은 애플리케이션이 데이터를 어떻게 읽고 쓰는지를 기준으로 설계합니다. 함께 읽고 함께 바뀌는 데이터는 한 문서 안에 내장해 한 번의 조회로 가져오고, 한 문서의 쓰기는 원자적이라는 점을 활용합니다.

반대로 내장할 데이터가 끝없이 늘어나거나(문서 크기 제한), 여러 곳에서 공유되며 독립적으로 자주 바뀌거나, 따로 조회해야 하면 다른 컬렉션에 두고 id로 참조합니다. 조인이 약하므로 읽기 성능을 위해 일부 값을 의도적으로 중복 저장하기도 하는데, 이때 원본이 바뀌면 중복된 곳을 어떻게 갱신할지 함께 정해야 합니다. 또 스키마가 유연해도 애플리케이션은 문서 모양을 가정하므로, 스키마 검증 규칙이나 버전 필드로 모양을 관리합니다.`,
      keywords: [
        '관계형 = 데이터 구조 기준',
        '문서형 = 접근 패턴 기준',
        '함께 읽는 것은 내장·단일 문서 원자성',
        '무한 증가·공유·독립 변경은 참조',
        '의도적 중복과 갱신 전략',
        '스키마 검증·버전 필드',
      ],
      sources: [MONGO_MODEL],
    },
  ],
};
