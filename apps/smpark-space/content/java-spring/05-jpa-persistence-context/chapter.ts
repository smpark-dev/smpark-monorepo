import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const HIBERNATE = {
  title: 'Hibernate 6.6 User Guide',
  url: 'https://docs.jboss.org/hibernate/orm/6.6/userguide/html_single/Hibernate_User_Guide.html',
};
const HIBERNATE_INTRO = {
  title: 'An Introduction to Hibernate 6',
  url: 'https://docs.jboss.org/hibernate/orm/6.6/introduction/html_single/Hibernate_Introduction.html',
};
const JPA_SPEC = {
  title: 'Jakarta Persistence 3.1 명세',
  url: 'https://jakarta.ee/specifications/persistence/3.1/jakarta-persistence-spec-3.1.html',
};
const DATA_QUERY = {
  title: 'Spring Data JPA — Query Methods',
  url: 'https://docs.spring.io/spring-data/jpa/reference/jpa/query-methods.html',
};
const DATA_SAVE = {
  title: 'Spring Data JPA — Persisting Entities',
  url: 'https://docs.spring.io/spring-data/jpa/reference/jpa/entity-persistence.html',
};

export const jpaPersistenceContext: Chapter = {
  slug: 'jpa-persistence-context',
  order: 5,
  title: 'JPA와 영속성 컨텍스트 — 편집자의 책상',
  summary:
    '영속성 컨텍스트와 변경 감지, 플러시, 지연 로딩, N+1과 페치 조인, 연관관계의 주인, 벌크 쿼리와 OSIV',
  importance: 'core',
  goals: [
    '영속성 컨텍스트가 하는 일을 세 가지 이상 말할 수 있습니다.',
    'N+1이 생기는 까닭과 해결 방법을 상황에 맞게 고를 수 있습니다.',
    '저장이 안 되거나 뜻밖에 저장되는 까닭을 찾을 수 있습니다.',
  ],
  minutes: 19,
  prerequisites: '4장(프록시와 @Transactional), 데이터베이스의 "쿼리 최적화" 장',
  Note,
  deep: {
    summary: 'JPA가 감춘 SQL을 모두 찍어, 언제 몇 번 나가는지 하나씩 봅니다.',
    minutes: 14,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'persistence-context-role',
      level: 'basic',
      frequent: true,
      must: true,
      question: '영속성 컨텍스트는 무엇이고, 어떤 이점이 있나요?',
      answer: `엔티티를 관리하는 공간으로, 스프링에서는 보통 트랜잭션과 함께 열리고 닫힙니다. 한 번 가져온 엔티티는 여기 담겨 있어 같은 id로 다시 찾으면 DB에 가지 않고 같은 객체를 줍니다.

가져올 때의 상태를 기억해 두었다가 바뀐 것을 찾아 UPDATE를 보내는 변경 감지, SQL을 모았다가 플러시할 때 보내는 쓰기 지연, 연관된 엔티티를 쓸 때 가져오는 지연 로딩도 여기에 기댑니다. 닫힌 뒤의 엔티티는 준영속이라 바꿔도 저장되지 않습니다.`,
      keywords: ['같은 id는 같은 객체', '변경 감지', '쓰기 지연', '지연 로딩', '준영속'],
      followUps: ['dirty-checking-flush', 'n-plus-one-fix'],
      sources: [HIBERNATE, JPA_SPEC],
    },
    {
      id: 'jpa-vs-hibernate',
      level: 'basic',
      question: 'JPA, 하이버네이트, 스프링 데이터 JPA는 어떻게 다른가요?',
      answer: `JPA는 자바 객체와 관계형 DB를 잇는 방법을 정한 표준 명세로, 인터페이스와 규칙만 있습니다. 하이버네이트는 그 명세를 구현한 라이브러리이고 고유 기능도 있습니다. 스프링 데이터 JPA는 그 위에서 저장소 인터페이스만 선언하면 구현을 만들어 주는 편의 계층입니다.

그래서 스프링 데이터의 save를 부르면 안에서는 JPA의 EntityManager가 불리고, 실제 SQL은 하이버네이트가 만듭니다.`,
      keywords: ['표준 명세', '구현체', '저장소 추상화', 'EntityManager'],
      sources: [JPA_SPEC, HIBERNATE_INTRO, DATA_SAVE],
    },
    {
      id: 'n-plus-one-fix',
      level: 'practical',
      frequent: true,
      must: true,
      question: 'JPA의 N+1 문제는 왜 생기고, 어떻게 해결하나요?',
      answer: `목록을 쿼리 한 번으로 가져온 뒤, 항목마다 연관된 엔티티를 가져오느라 N번 더 나가는 문제입니다. 지연 로딩이면 연관 객체를 쓰는 순간, 즉시 로딩이면 JPQL이 끝나자마자 나가므로 즉시 로딩은 해결책이 아닙니다.

연관을 모두 지연으로 두고, 필요한 조회에서만 페치 조인이나 @EntityGraph로 한 번에 가져옵니다. 컬렉션이면서 페이지를 나눠야 하면 배치 크기를 정해 IN 쿼리로 묶습니다. 읽기 전용 화면이면 필요한 열만 DTO로 조회합니다. 재발을 막으려면 테스트에서 쿼리 수를 확인합니다.`,
      keywords: ['1번 + N번', '즉시 로딩은 해결책 아님', '페치 조인', '배치 크기 IN', 'DTO 조회'],
      followUps: ['fetch-join-paging'],
      sources: [HIBERNATE],
    },
    {
      id: 'dirty-checking-flush',
      level: 'practical',
      frequent: true,
      question: 'save를 부르지 않았는데 UPDATE가 나가는 까닭은 무엇인가요?',
      answer: `영속 상태의 엔티티이기 때문입니다. 가져올 때의 값을 스냅샷으로 가지고 있다가, 플러시할 때 지금 값과 견줘 달라졌으면 UPDATE를 만듭니다. 플러시는 커밋 직전과 JPQL 실행 직전에 일어나고, 커밋과 달리 되돌릴 수 있습니다.

뜻밖에 저장되는 일을 막으려면 보여 주려고 값을 바꿀 때 엔티티를 고치지 말고 DTO로 옮깁니다. 거꾸로 저장이 안 된다면 트랜잭션이 없거나, 준영속 엔티티를 고쳤거나, readOnly 트랜잭션인지 봅니다.`,
      keywords: ['영속 상태', '스냅샷 비교', '플러시 시점', '커밋과 다름', 'DTO로 옮기기'],
      sources: [HIBERNATE, DATA_SAVE],
    },
    {
      id: 'fetch-join-paging',
      level: 'advanced',
      question: '컬렉션을 페치 조인하면서 페이징하면 어떤 문제가 생기나요?',
      answer: `일대다를 조인하면 부모 한 건이 자식 수만큼 여러 줄이 됩니다. DB에서 줄 수로 자르면 부모의 자식이 일부만 나오므로, 하이버네이트는 LIMIT을 붙이지 않고 전부 읽은 뒤 메모리에서 자릅니다. 결과는 맞고 경고만 남아 놓치기 쉬우며, 데이터가 많으면 메모리가 부족해집니다.

부모만 페이징으로 가져오고 자식은 배치 크기로 IN 쿼리를 보내게 합니다. 또는 부모 id만 먼저 페이징한 뒤 그 id로 페치 조인합니다. 다대일이나 일대일은 줄이 늘지 않으므로 페치 조인과 페이징을 함께 써도 됩니다.`,
      keywords: [
        '줄이 늘어남',
        '메모리에서 자름',
        '배치 크기',
        'id 먼저 페이징',
        '다대일은 괜찮음',
      ],
      sources: [HIBERNATE],
    },
    {
      id: 'bulk-and-osiv',
      level: 'advanced',
      question: '벌크 연산을 쓸 때 조심할 점과, OSIV를 끄는 까닭을 설명해 주세요.',
      answer: `벌크 UPDATE와 DELETE는 영속성 컨텍스트를 거치지 않고 DB를 바로 고칩니다. 이미 가져온 엔티티는 옛 값을 그대로 들고 있어, 이어서 조회해도 옛 값이 보입니다. 실행한 뒤 컨텍스트를 비우고, 먼저 바꾼 것이 있으면 플러시합니다. @Version이나 엔티티 콜백도 저절로 동작하지 않습니다.

OSIV는 응답을 만들 때까지 영속성 컨텍스트를 열어 두어 컨트롤러에서도 지연 로딩이 되게 합니다. 대신 커넥션을 오래 쥘 수 있어, 트래픽이 많거나 바깥 API를 부르는 서버에서는 풀이 마릅니다. 끄면 서비스 안에서 필요한 데이터를 모두 가져와 DTO로 내보내야 합니다.`,
      keywords: ['컨텍스트를 건너뜀', '실행 뒤 비우기', '커넥션을 오래 쥠', '서비스에서 DTO 완성'],
      sources: [HIBERNATE, DATA_QUERY],
    },
    {
      id: 'id-generation',
      level: 'practical',
      frequent: true,
      question: 'JPA의 기본 키 생성 전략을 설명해 주세요. IDENTITY는 왜 배치 INSERT가 안 되나요?',
      answer: `IDENTITY는 DB의 자동 증가 컬럼에 맡기고, SEQUENCE는 DB의 시퀀스에서 번호를 먼저 받아 옵니다. UUID처럼 애플리케이션이 직접 정할 수도 있습니다. AUTO는 DB에 맞춰 고르게 하는 것입니다.

영속성 컨텍스트는 식별자로 엔티티를 관리하므로 persist할 때 번호가 필요합니다. IDENTITY는 INSERT를 해야 번호를 알 수 있어 그 자리에서 바로 실행되고, 그래서 여러 건을 모아 보내지 못합니다.

SEQUENCE는 번호만 먼저 받으므로 INSERT를 플러시 때까지 모을 수 있습니다. allocationSize만큼 한 번에 받아 두어 왕복도 줄입니다. 대량으로 넣을 때는 JdbcTemplate의 batchUpdate를 쓰기도 합니다.`,
      keywords: [
        'IDENTITY: 넣어야 번호를 안다',
        'SEQUENCE: 번호 먼저',
        '쓰기 지연의 예외',
        'allocationSize',
        'batchUpdate',
      ],
      followUps: ['dirty-checking-flush'],
      sources: [
        {
          title: 'Hibernate — 식별자',
          url: 'https://docs.jboss.org/hibernate/orm/current/userguide/html_single/Hibernate_User_Guide.html#identifiers',
        },
      ],
    },
  ],
};
