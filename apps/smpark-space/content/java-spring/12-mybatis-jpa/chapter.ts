import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const MYBATIS_XML = {
  title: 'MyBatis 문서 — 매퍼 XML',
  url: 'https://mybatis.org/mybatis-3/sqlmap-xml.html',
};
const MYBATIS_DYNAMIC = {
  title: 'MyBatis 문서 — 동적 SQL',
  url: 'https://mybatis.org/mybatis-3/dynamic-sql.html',
};
const MYBATIS_API = {
  title: 'MyBatis 문서 — 자바 API(세션과 캐시)',
  url: 'https://mybatis.org/mybatis-3/java-api.html',
};
const JDBC_TUTORIAL = {
  title: 'Oracle 튜토리얼 — JDBC로 SQL 처리하기',
  url: 'https://docs.oracle.com/javase/tutorial/jdbc/basics/processingsqlstatements.html',
};
const HIBERNATE_INTRO = {
  title: 'An Introduction to Hibernate 6',
  url: 'https://docs.hibernate.org/orm/6.6/introduction/html_single/',
};
const JPA_TX = {
  title: 'Spring — JpaTransactionManager',
  url: 'https://docs.spring.io/spring-framework/docs/current/javadoc-api/org/springframework/orm/jpa/JpaTransactionManager.html',
};
const OWASP_SQLI = {
  title: 'OWASP — SQL 인젝션 막기',
  url: 'https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html',
};
const FOWLER_DTO = {
  title: 'Martin Fowler — Data Transfer Object',
  url: 'https://martinfowler.com/eaaCatalog/dataTransferObject.html',
};
const FOWLER_VO = {
  title: 'Martin Fowler — Value Object',
  url: 'https://martinfowler.com/bliki/ValueObject.html',
};

export const mybatisJpa: Chapter = {
  slug: 'mybatis-jpa',
  order: 12,
  title: 'MyBatis와 JPA — 택시에서 하는 말',
  summary: 'JDBC, MyBatis의 #{}와 ${}, 동적 SQL, JPA와 고르는 기준, 함께 쓸 때의 함정, DAO·DTO·VO',
  importance: 'frequent',
  goals: [
    'MyBatis와 JPA의 차이를 설명하고, 어떤 서비스에 무엇이 어울리는지 고를 수 있습니다.',
    '#{}와 ${}의 차이를 보안과 함께 말할 수 있습니다.',
    '두 도구를 함께 쓸 때 데이터가 어긋나는 까닭과 막는 법을 압니다.',
  ],
  minutes: 15,
  prerequisites: '5장(JPA), SQL 기초',
  Note,
  deep: {
    summary:
      '두 도구를 한 프로젝트에 넣고 나간 SQL을 봤습니다. WHERE가 사라진 DELETE, MyBatis의 N+1, 조용히 옛 값으로 돌아간 이름까지.',
    minutes: 15,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'mybatis-vs-jpa',
      level: 'practical',
      frequent: true,
      must: true,
      question: 'MyBatis와 JPA의 차이는 무엇이고, 언제 무엇을 쓰시겠어요?',
      answer: `MyBatis는 SQL을 직접 쓰고 결과를 객체에 담아 주는 도구이고, JPA는 객체를 다루면 SQL을 만들어 주는 표준입니다.

회원이나 주문처럼 저장하고 고치는 일이 많고 규칙이 객체에 모이는 서비스는 JPA를 고릅니다. 되풀이되는 SQL이 줄고, 칸이 늘어도 고칠 곳이 적습니다. 정산이나 통계처럼 여러 표를 복잡하게 묶는 조회가 많거나, 이미 있는 표의 모양이 객체와 맞지 않으면 MyBatis가 편합니다.

둘 중 하나만 고를 필요는 없습니다. 저장은 JPA로, 복잡한 조회는 MyBatis로 나눠 쓰기도 합니다. 이때 같은 표를 양쪽에서 고치지 않게 경계를 정합니다.`,
      keywords: [
        'SQL을 직접 / SQL을 만들어 줌',
        '저장과 규칙이 많으면 JPA',
        '복잡한 조회가 많으면 MyBatis',
        '함께 쓰기와 경계',
      ],
      followUps: ['orm-tradeoff', 'use-both', 'mybatis-n-plus-one'],
      sources: [MYBATIS_XML, HIBERNATE_INTRO],
    },
    {
      id: 'hash-vs-dollar',
      level: 'basic',
      frequent: true,
      must: true,
      question: 'MyBatis에서 #{}와 ${}의 차이는 무엇인가요?',
      answer: `#{}는 물음표로 바뀌어 값을 문장과 따로 보냅니다(바인딩). 값에 무엇이 들어 있어도 명령으로 읽히지 않습니다. \${}는 받은 글자를 문장에 그대로 이어 붙입니다. 사용자가 적은 따옴표나 or가 문장의 일부가 되어 SQL 인젝션이 생깁니다.

그래서 값에는 늘 #{}를 씁니다. 정렬할 칸 이름이나 표 이름처럼 물음표로 넣을 수 없는 자리에만 \${}를 쓰고, 사용자가 보낸 글자를 그대로 넣지 않고 코드에 적어 둔 목록에서 고른 이름만 넣습니다.`,
      keywords: ['바인딩(물음표)', '글자를 이어 붙임', 'SQL 인젝션', '칸 이름은 허용 목록에서'],
      followUps: ['dynamic-sql'],
      sources: [MYBATIS_XML, OWASP_SQLI],
    },
    {
      id: 'why-not-jdbc',
      level: 'basic',
      question: 'JDBC를 직접 쓰면 되는데 왜 MyBatis나 JPA를 쓰나요?',
      answer: `JDBC로는 연결을 빌리고, 물음표에 값을 넣고, 결과를 한 칸씩 객체로 옮기고, 닫는 일을 조회마다 되풀이해야 합니다. 정작 하고 싶은 SQL은 한 줄인데 코드가 열 줄이 넘고, 닫기를 빠뜨리면 연결이 새어 서비스가 멈춥니다.

MyBatis와 JPA는 이 되풀이를 맡아 줍니다. 둘 다 안에서는 JDBC로 DB와 이야기하므로, 커넥션 풀과 바인딩, 트랜잭션이 어떻게 도는지는 그대로 알아야 합니다. 스프링의 JdbcTemplate이나 JdbcClient처럼 JDBC를 얇게 감싼 도구도 있어서, 조회가 몇 개뿐이면 그것으로 충분합니다.`,
      keywords: [
        '되풀이되는 코드',
        '자원 닫기',
        '결과 옮기기',
        '안에서는 모두 JDBC',
        'JdbcTemplate',
      ],
      followUps: ['mybatis-vs-jpa'],
      sources: [JDBC_TUTORIAL],
    },
    {
      id: 'orm-tradeoff',
      level: 'practical',
      frequent: true,
      question: 'ORM의 장점과 단점은 무엇인가요?',
      answer: `장점은 되풀이되는 저장·조회 SQL이 사라지고, 객체 안에 규칙을 모을 수 있다는 것입니다. 칸이 늘면 필드 하나만 더하면 되고, 같은 트랜잭션에서 같은 줄은 같은 객체라 다루기 쉽습니다.

단점은 나가는 SQL이 눈에 보이지 않는다는 것입니다. 이어진 객체를 무심코 꺼내다 N+1이 생기고, 언제 저장되는지(변경 감지, 플러시)를 모르면 뜻밖의 UPDATE를 만납니다. 여러 표를 묶는 통계는 오히려 표현하기 어렵습니다.

그래서 개발할 때 SQL 로그를 켜 두고, 복잡한 조회는 SQL이나 QueryDSL로 따로 씁니다. ORM을 쓴다고 SQL을 몰라도 되는 것은 아닙니다.`,
      keywords: [
        '되풀이되는 SQL 줄이기',
        '규칙을 객체에',
        'N+1',
        '보이지 않는 SQL',
        '통계는 SQL로',
        '로그 켜기',
      ],
      followUps: ['mybatis-vs-jpa', 'mybatis-n-plus-one'],
      sources: [HIBERNATE_INTRO],
    },
    {
      id: 'dynamic-sql',
      level: 'practical',
      question: '동적 SQL은 무엇이고, 무엇을 조심해야 하나요?',
      answer: `검색 조건처럼 있을 때만 붙여야 하는 문장을 다루는 기능입니다. MyBatis에서는 if, where, foreach 같은 태그로 적습니다. where 태그는 붙은 조건이 있을 때만 WHERE를 쓰고 맨 앞의 and를 떼어 줍니다.

가장 위험한 것은 조건이 하나도 안 붙을 때입니다. 조회는 전체를 읽어 느려지는 데서 끝나지만, update나 delete는 모든 줄을 바꿉니다. 문법이 맞아서 오류도 나지 않습니다. 그래서 수정과 삭제에는 꼭 있어야 하는 조건을 if 밖에 두고, 값이 비면 자바 코드에서 먼저 막습니다.

foreach에 빈 목록이 들어가면 문장이 깨지므로, 빈 목록은 DB에 묻지 않고 빈 결과를 돌려줍니다.`,
      keywords: ['if, where, foreach', '조건이 모두 비면 전체', '수정·삭제의 필수 조건', '빈 목록'],
      followUps: ['hash-vs-dollar'],
      sources: [MYBATIS_DYNAMIC],
    },
    {
      id: 'dao-dto-vo',
      level: 'basic',
      frequent: true,
      question: 'DAO, DTO, VO, 엔티티의 차이를 설명해 주세요.',
      answer: `DAO는 DB에 다녀오는 일을 맡은 객체입니다. 나머지 셋은 값을 담는 그릇인데 쓰임이 다릅니다.

DTO는 층과 층 사이, 서버와 화면 사이에 자료를 실어 나르는 그릇이라 필요한 칸만 담습니다. VO는 값 자체가 뜻인 그릇입니다. 3,000원처럼 값이 같으면 같은 것으로 보고, 만든 뒤에는 바꾸지 않습니다. 엔티티는 DB의 한 줄과 짝지어진 객체로, 이름이 바뀌어도 번호가 같으면 같은 회원입니다.

엔티티를 그대로 화면에 내보내지 않는 까닭도 여기서 나옵니다. 비밀번호 같은 칸이 새고, 표를 바꾸면 화면과의 약속까지 깨집니다.`,
      keywords: [
        'DAO: DB에 다녀온다',
        'DTO: 실어 나르는 그릇',
        'VO: 값이 같으면 같다, 불변',
        '엔티티: 번호가 같으면 같다',
      ],
      followUps: ['mybatis-vs-jpa'],
      sources: [FOWLER_DTO, FOWLER_VO],
    },
    {
      id: 'mybatis-n-plus-one',
      level: 'practical',
      question: 'MyBatis를 쓰면 N+1 문제는 없나요?',
      answer: `있습니다. N+1은 JPA의 문제가 아니라, 목록을 가져온 뒤 하나마다 또 묻는 모양의 문제입니다.

MyBatis에서도 resultMap의 association에 select를 걸어 두면 주문 20건에 회원 조회가 20번 더 나갑니다. 서비스 코드에서 for문을 돌며 매퍼를 불러도 같습니다.

조인 한 문장으로 가져와 association과 collection에 나눠 담거나, 번호를 모아 IN으로 한 번에 가져옵니다. 다만 목록을 조인으로 묶으면 줄이 불어나므로 페이지를 나눌 때는 IN으로 따로 가져오는 편이 안전합니다.`,
      keywords: [
        '목록마다 또 묻는 모양',
        'association의 select',
        '조인',
        'IN으로 모아서',
        '줄이 불어남',
      ],
      followUps: ['orm-tradeoff'],
      sources: [MYBATIS_XML],
    },
    {
      id: 'use-both',
      level: 'advanced',
      question: '한 트랜잭션에서 JPA와 MyBatis를 함께 쓰면 무엇을 조심해야 하나요?',
      answer: `트랜잭션은 함께 묶입니다. JpaTransactionManager가 같은 DataSource를 쓰는 MyBatis에도 같은 연결을 내주기 때문입니다. 문제는 서로의 상태를 모른다는 것입니다.

첫째, JPA는 저장을 모아 두었다가 나중에 보냅니다. MyBatis로 조회하기 전에 플러시하지 않으면 방금 저장한 것이 보이지 않습니다. 둘째, MyBatis로 고친 것을 JPA의 영속성 컨텍스트는 모릅니다. 옛 객체를 그대로 쓰다가 저장하면, 하이버네이트는 기본으로 모든 칸을 적어 보내므로 MyBatis가 고친 값을 옛 값으로 덮어씁니다.

그래서 쓰기는 한쪽으로 모으고 다른 쪽은 조회에만 씁니다. 꼭 섞어야 하면 플러시하고, 고친 뒤에는 영속성 컨텍스트를 비웁니다.`,
      keywords: [
        '같은 연결, 같은 트랜잭션',
        'MyBatis 전에 플러시',
        '영속성 컨텍스트는 모른다',
        '옛 값으로 덮어씀',
        '쓰기는 한쪽으로',
      ],
      followUps: ['mybatis-cache', 'mybatis-vs-jpa'],
      sources: [JPA_TX, MYBATIS_API],
    },
    {
      id: 'mybatis-cache',
      level: 'advanced',
      question: '같은 조회를 두 번 불렀는데 SQL은 한 번만 나갔습니다. 왜 그런가요?',
      answer: `MyBatis의 1차 캐시 때문입니다. 한 세션, 스프링에서는 한 트랜잭션 안에서 같은 문장과 같은 값으로 다시 물으면 앞의 답을 그대로 줍니다. 트랜잭션이 없으면 부를 때마다 세션이 새로 열려 두 번 나갑니다.

MyBatis로 고치면 이 기억을 지우지만, JPA나 다른 서버가 고친 것은 모릅니다. 늘 새로 읽어야 하는 조회에는 flushCache를 켜거나, 설정에서 범위를 문장 하나(STATEMENT)로 줄입니다.

여러 요청이 함께 쓰는 2차 캐시는 직접 켜야 동작합니다. 서버가 여러 대면 서로의 변경을 모르므로, 그런 용도에는 레디스 같은 바깥 캐시를 씁니다.`,
      keywords: [
        '1차 캐시는 트랜잭션 안에서',
        'flushCache',
        'localCacheScope',
        '2차 캐시와 여러 서버',
      ],
      followUps: ['use-both'],
      sources: [MYBATIS_API, MYBATIS_XML],
    },
  ],
};
