import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const WIKI_NORMAL = {
  title: 'Wikipedia — Database normalization',
  url: 'https://en.wikipedia.org/wiki/Database_normalization',
};
const MS_NORMAL = {
  title: 'Microsoft — 데이터베이스 정규화 기본 설명',
  url: 'https://learn.microsoft.com/en-us/office/troubleshoot/access/database-normalization-description',
};
const PG_CONSTRAINTS = {
  title: 'PostgreSQL 문서 — Constraints',
  url: 'https://www.postgresql.org/docs/current/ddl-constraints.html',
};

export const normalization: Chapter = {
  slug: 'normalization',
  order: 3,
  title: '정규화와 데이터 모델링 — 주소록을 따로 두는 이유',
  summary:
    '중복이 만드는 이상 현상, 1·2·3정규형, 기본 키·외래 키와 관계(1:1, 1:N, N:M), 반정규화, 제약 조건',
  importance: 'frequent',
  goals: [
    '이상 현상 세 가지를 예로 설명할 수 있습니다.',
    '1·2·3정규형을 예와 함께 말할 수 있습니다.',
    '반정규화를 언제, 어떤 대가로 하는지 설명할 수 있습니다.',
  ],
  minutes: 13,
  prerequisites: '1장(인덱스)',
  Note,
  deep: {
    summary:
      '표 하나와 나눈 표를 같은 데이터로 견주고, 외래 키가 막아 주는 순간과 그 값을 직접 쟀습니다.',
    minutes: 9,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'what-normalization',
      level: 'basic',
      frequent: true,
      must: true,
      question: '정규화란 무엇이고, 왜 하나요?',
      answer: `정규화는 데이터의 중복을 줄이고 각 사실이 한 곳에만 저장되도록 테이블을 분리하는 설계 과정입니다.

중복이 있으면 이상 현상이 생깁니다. 같은 회원 전화번호가 여러 주문 행에 있으면 일부만 수정해 값이 엇갈리는 갱신 이상, 주문이 없으면 새 상품 정보를 넣을 수 없는 삽입 이상, 마지막 주문을 지우면 회원 정보까지 사라지는 삭제 이상이 대표적입니다. 정규화로 회원, 상품, 주문을 나누고 키로 연결하면 수정할 곳이 한 곳으로 줄어 데이터 일관성을 지키기 쉬워지고 저장 공간도 절약됩니다.`,
      keywords: [
        '중복 제거·한 사실은 한 곳에',
        '갱신 이상',
        '삽입 이상',
        '삭제 이상',
        '테이블 분리 + 키로 연결',
        '일관성',
      ],
      followUps: ['normal-forms', 'denormalization'],
      sources: [MS_NORMAL, WIKI_NORMAL],
    },
    {
      id: 'normal-forms',
      level: 'basic',
      frequent: true,
      question: '제1, 제2, 제3정규형을 설명해 주세요.',
      answer: `제1정규형은 모든 컬럼이 더 쪼갤 수 없는 하나의 값만 가지고, 같은 성격의 값이 여러 컬럼으로 반복되지 않아야 한다는 규칙입니다. 한 칸에 전화번호 여러 개를 쉼표로 넣으면 어깁니다.

제2정규형은 제1정규형을 만족하면서, 기본 키가 여러 컬럼으로 이루어진 경우 키가 아닌 컬럼이 기본 키 전체에 의존해야 한다는 규칙입니다. (주문번호, 상품id)가 키인데 상품명이 상품id에만 의존하면 상품 테이블로 분리합니다. 제3정규형은 제2정규형을 만족하면서, 키가 아닌 컬럼이 다른 키가 아닌 컬럼에 의존하는 이행적 종속이 없어야 한다는 규칙입니다. 주문 테이블의 회원전화가 회원id에 의존하면 회원 테이블로 분리합니다. 실무에서는 보통 제3정규형까지 적용합니다.`,
      keywords: [
        '1NF = 원자값·반복 없음',
        '2NF = 복합 키 전체에 의존(부분 종속 제거)',
        '3NF = 이행 종속 제거',
        '실무는 보통 3NF까지',
      ],
      sources: [WIKI_NORMAL, MS_NORMAL],
    },
    {
      id: 'denormalization',
      level: 'practical',
      frequent: true,
      question: '반정규화는 언제 하나요? 단점은?',
      answer: `정규화로 테이블을 많이 나누면 조회할 때 조인이 늘고, 목록마다 개수나 합계를 매번 집계하면 데이터가 많을수록 느려집니다. 이런 읽기 병목이 측정으로 확인되면, 일부러 중복을 허용하는 반정규화를 합니다. 게시글에 댓글 수 컬럼을 두거나, 자주 함께 조회하는 값을 복사해 두거나, 통계용 요약 테이블이나 머티리얼라이즈드 뷰를 만드는 방식이 있습니다.

대신 같은 정보가 여러 곳에 있으므로 원본이 바뀔 때 함께 갱신해야 하고, 놓치면 값이 엇갈리는 이상 현상이 다시 생기며, 쓰기 비용과 코드 복잡도가 늘어납니다. 그래서 먼저 정규화하고 인덱스와 쿼리로 해결해 본 뒤, 꼭 필요한 곳에만 적용하고 갱신 방법(트랜잭션, 트리거, 배치)을 함께 정합니다.`,
      keywords: [
        '조인·집계로 읽기 병목',
        '측정 후 적용',
        '집계 컬럼·값 복사·요약 테이블',
        '중복 갱신 부담',
        '불일치 위험',
        '정규화 먼저',
      ],
      sources: [WIKI_NORMAL],
    },
    {
      id: 'n-to-m',
      level: 'practical',
      question: 'N:M(다대다) 관계는 테이블로 어떻게 표현하나요?',
      answer: `관계형 데이터베이스는 한 칸에 값 하나만 넣으므로 다대다 관계를 두 테이블만으로는 표현할 수 없습니다. 그래서 양쪽 테이블의 기본 키를 외래 키로 가지는 연결(중간) 테이블을 만듭니다. 예를 들어 주문과 상품은 order_items(order_id, product_id)로, 게시글과 태그는 post_tags(post_id, tag_id)로 연결합니다.

연결 테이블에는 같은 쌍이 중복되지 않게 두 컬럼에 유일 제약이나 복합 기본 키를 걸고, 양방향 조회를 위해 반대 순서 인덱스도 고려합니다. 또 주문 수량이나 주문 당시 가격처럼 관계 자체에 속하는 정보는 연결 테이블의 컬럼으로 둡니다.`,
      keywords: [
        '두 테이블로는 불가',
        '연결 테이블에 양쪽 FK',
        '복합 키·유일 제약',
        '양방향 인덱스',
        '관계 속성은 연결 테이블에',
      ],
      sources: [PG_CONSTRAINTS],
    },
    {
      id: 'constraints',
      level: 'advanced',
      question: '데이터 무결성을 애플리케이션 코드가 아니라 DB 제약 조건으로도 지켜야 하는 이유는?',
      answer: `애플리케이션 검증은 여러 서버와 배치 작업, 관리 도구, 다른 서비스처럼 데이터베이스에 접근하는 모든 경로에서 똑같이 지켜진다는 보장이 없고, 동시에 들어온 요청 사이의 경쟁 상태나 코드 버그로 쉽게 뚫립니다.

NOT NULL, UNIQUE, CHECK, FOREIGN KEY 같은 제약 조건은 데이터베이스가 저장하는 순간 원자적으로 검사하므로, 어떤 경로로 들어오든 잘못된 데이터를 막는 마지막 방어선이 됩니다. 다만 외래 키는 대량 쓰기나 샤딩 환경에서 성능과 운영 부담이 되어 일부러 쓰지 않기도 하는데, 그 경우에는 애플리케이션 검증과 주기적인 정합성 검사로 대신 지키는 방법을 함께 마련해야 합니다.`,
      keywords: [
        '모든 접근 경로에서 보장 안 됨',
        '경쟁 상태·버그',
        '저장 시점 원자적 검사',
        'NOT NULL·UNIQUE·CHECK·FK',
        '마지막 방어선',
        'FK 생략 시 대안 필요',
      ],
      sources: [PG_CONSTRAINTS],
    },
  ],
};
