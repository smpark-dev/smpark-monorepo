import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const PG_CONSTRAINTS = {
  title: 'PostgreSQL 문서 — 제약 조건',
  url: 'https://www.postgresql.org/docs/current/ddl-constraints.html',
};
const PG_TRUNCATE = {
  title: 'PostgreSQL 문서 — TRUNCATE',
  url: 'https://www.postgresql.org/docs/current/sql-truncate.html',
};
const MARIADB_COMMIT = {
  title: 'MariaDB 문서 — 저절로 커밋하는 명령',
  url: 'https://mariadb.com/kb/en/sql-statements-that-cause-an-implicit-commit/',
};
const PG_UNION = {
  title: 'PostgreSQL 문서 — UNION',
  url: 'https://www.postgresql.org/docs/current/queries-union.html',
};
const PG_SUBQUERY = {
  title: 'PostgreSQL 문서 — EXISTS, IN, NOT IN',
  url: 'https://www.postgresql.org/docs/current/functions-subquery.html',
};
const PG_VIEW = {
  title: 'PostgreSQL 문서 — 뷰',
  url: 'https://www.postgresql.org/docs/current/sql-createview.html',
};
const PG_MATVIEW = {
  title: 'PostgreSQL 문서 — 머티리얼라이즈드 뷰',
  url: 'https://www.postgresql.org/docs/current/rules-materializedviews.html',
};
const PG_TRIGGER = {
  title: 'PostgreSQL 문서 — 트리거',
  url: 'https://www.postgresql.org/docs/current/trigger-definition.html',
};
const PG_PROCEDURE = {
  title: 'PostgreSQL 문서 — 프로시저',
  url: 'https://www.postgresql.org/docs/current/xproc.html',
};
const PG_AVOID = {
  title: 'PostgreSQL 위키 — 하지 말아야 할 것들',
  url: 'https://wiki.postgresql.org/wiki/Don%27t_Do_This',
};

export const sqlEssentials: Chapter = {
  slug: 'sql-essentials',
  order: 14,
  title: 'SQL 기본기 — 체육관의 공책 세 권',
  summary:
    '키의 종류, DDL과 DML, DELETE·TRUNCATE·DROP, UNION과 EXISTS, 뷰·프로시저·트리거까지 짧게 묻는 질문 모음',
  importance: 'frequent',
  goals: [
    '기본 키, 후보 키, 대리 키, 외래 키를 예를 들어 구분할 수 있습니다.',
    '지우는 방법 셋이 속도와 되돌리기에서 어떻게 다른지 말할 수 있습니다.',
    '뷰, 프로시저, 트리거를 언제 쓰고 무엇을 잃는지 설명할 수 있습니다.',
  ],
  minutes: 14,
  prerequisites: '3장(정규화), 7장(빈 값)',
  Note,
  deep: {
    summary:
      '51MB짜리 표를 세 가지로 비우고, 없는 것을 세 가지로 묻고, 외래 키·뷰·트리거의 값을 직접 쟀습니다.',
    minutes: 12,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'key-types',
      level: 'basic',
      frequent: true,
      must: true,
      question: '기본 키, 후보 키, 외래 키의 차이를 설명해 주세요.',
      answer: `후보 키는 군더더기 없이 한 줄을 짚을 수 있는 칸입니다. 회원 표라면 회원 번호, 이메일, 휴대폰 번호가 저마다 후보 키입니다.

그 가운데 대표로 고른 하나가 기본 키입니다. 비울 수 없고 겹칠 수 없으며 표에 하나만 있습니다. 뽑히지 못한 후보는 대체 키라고 하고, 보통 UNIQUE를 걸어 둡니다.

외래 키는 다른 표의 키를 적어 둔 칸입니다. 없는 회원을 가리키는 주문이 생기지 않게 DB가 막아 줍니다.`,
      keywords: [
        '후보 키: 한 줄을 짚는 최소한의 칸',
        '기본 키: 대표 하나, NULL 불가',
        '대체 키와 UNIQUE',
        '외래 키: 참조 무결성',
      ],
      followUps: ['natural-or-surrogate', 'primary-vs-unique', 'foreign-key-tradeoff'],
      sources: [PG_CONSTRAINTS],
    },
    {
      id: 'natural-or-surrogate',
      level: 'practical',
      question: '이메일이나 휴대폰 번호를 기본 키로 쓰면 안 되나요?',
      answer: `겹치지 않으니 짚을 수는 있지만, 바뀔 수 있는 값이라 권하지 않습니다. 기본 키는 다른 표가 외래 키로 적어 두기 때문에, 이메일을 바꾸면 주문과 문의에 적힌 값까지 모두 고쳐야 합니다. 개인정보가 여러 표에 퍼지는 문제도 있습니다.

그래서 뜻이 없는 번호를 새로 매긴 대리 키를 기본 키로 쓰고, 이메일에는 UNIQUE를 겁니다.

자연 키가 어울리는 곳도 있습니다. 나라 코드처럼 바뀌지 않고 짧은 값이나, 두 표를 잇는 표의 (회원, 수업) 묶음이 그렇습니다.`,
      keywords: ['바뀌지 않는 값', '대리 키', '자연 키', '개인정보가 퍼진다', 'UNIQUE는 따로'],
      followUps: ['key-types'],
      sources: [PG_CONSTRAINTS],
    },
    {
      id: 'primary-vs-unique',
      level: 'basic',
      question: '기본 키와 UNIQUE 제약은 무엇이 다른가요?',
      answer: `둘 다 겹치는 값을 막고, 둘 다 인덱스가 함께 만들어집니다. 기본 키는 표에 하나뿐이고 NULL을 받지 않습니다. UNIQUE는 여러 개 걸 수 있고 NULL을 받습니다.

NULL이 여러 줄 있어도 UNIQUE에 걸리지 않는다는 점을 조심합니다. 모름과 모름은 같다고 볼 수 없어서입니다. 빈 값도 하나만 받고 싶으면 NOT NULL을 함께 걸거나, PostgreSQL 15부터는 NULLS NOT DISTINCT를 씁니다. SQL Server는 NULL을 한 줄만 받는 등 제품마다 다릅니다.`,
      keywords: [
        '표에 하나 / 여러 개',
        'NULL 불가 / 허용',
        'NULL은 서로 겹치지 않는다',
        '제품마다 다름',
      ],
      followUps: ['key-types'],
      sources: [PG_CONSTRAINTS],
    },
    {
      id: 'ddl-dml',
      level: 'basic',
      question: 'DDL과 DML은 어떻게 다르고, 구분하면 무엇이 좋은가요?',
      answer: `DDL은 표의 모양을 만들고 바꾸는 명령입니다. CREATE, ALTER, DROP, TRUNCATE가 여기에 듭니다. DML은 표 안의 내용을 다루는 명령으로 INSERT, UPDATE, DELETE, SELECT입니다. 권한을 주고 빼는 GRANT와 REVOKE는 DCL, 확정하고 되돌리는 COMMIT과 ROLLBACK은 TCL이라고 합니다.

구분이 쓸모 있는 곳은 둘입니다. 첫째, MySQL과 Oracle은 DDL을 실행하면 앞의 일까지 저절로 커밋하므로 트랜잭션 중간에 섞으면 안 됩니다. 둘째, 권한을 나누기 좋습니다. 앱 계정에는 DML만 주고 DDL은 배포용 계정에만 주면 사고가 작아집니다.`,
      keywords: ['모양 / 내용', 'DCL, TCL', '저절로 커밋', '앱 계정 권한 나누기'],
      followUps: ['delete-truncate-drop'],
      sources: [MARIADB_COMMIT],
    },
    {
      id: 'delete-truncate-drop',
      level: 'basic',
      frequent: true,
      must: true,
      question: 'DELETE, TRUNCATE, DROP의 차이는 무엇인가요?',
      answer: `DELETE는 조건에 맞는 줄을 하나씩 지웁니다. WHERE를 쓸 수 있고 줄마다 트리거가 돌며, 지운 기록이 일지에 남아 느립니다. TRUNCATE는 모든 줄을 한꺼번에 비웁니다. 조건을 쓸 수 없고 트리거가 돌지 않는 대신 아주 빠릅니다. DROP은 표 자체를 없앱니다.

크기도 다릅니다. PostgreSQL에서 DELETE는 자리를 바로 돌려주지 않아 표의 크기가 그대로이고, TRUNCATE는 바로 0이 됩니다.

TRUNCATE는 다른 사람이 그 표를 읽는 것까지 막으므로, 빠르다고 운영 중에 가볍게 쓰지 않습니다.`,
      keywords: [
        '조건으로 한 줄씩',
        '통째로 비우기',
        '표를 없애기',
        '트리거와 일지',
        '크기가 줄어드는지',
        '표 전체 잠금',
      ],
      followUps: ['truncate-rollback', 'soft-delete-tradeoff'],
      sources: [PG_TRUNCATE],
    },
    {
      id: 'truncate-rollback',
      level: 'advanced',
      question: 'TRUNCATE는 되돌릴 수 있나요?',
      answer: `제품마다 다릅니다. PostgreSQL과 SQL Server는 트랜잭션 안에서 실행했다면 커밋하기 전까지 되돌릴 수 있습니다. MySQL은 실행하는 순간 앞의 일까지 저절로 커밋하고, Oracle도 되돌릴 수 없다고 문서에 적혀 있습니다.

그래서 "TRUNCATE는 롤백이 안 된다"는 말은 반만 맞습니다. 다만 어느 제품이든 커밋한 뒤에는 백업에서 되살려야 하므로, 운영에서는 비울 표를 먼저 다른 이름으로 바꿔 두고 며칠 뒤에 없애는 편이 안전합니다.`,
      keywords: [
        '제품마다 다름',
        'PostgreSQL은 커밋 전까지 가능',
        'MySQL은 저절로 커밋',
        '이름을 바꿔 두기',
      ],
      followUps: ['delete-truncate-drop'],
      sources: [PG_TRUNCATE, MARIADB_COMMIT],
    },
    {
      id: 'union-vs-union-all',
      level: 'basic',
      frequent: true,
      question: 'UNION과 UNION ALL의 차이는 무엇인가요?',
      answer: `UNION ALL은 두 결과를 그대로 이어 붙이고, UNION은 이어 붙인 뒤 똑같은 줄을 하나로 줄입니다. 중복을 찾으려고 모든 줄을 견주므로 UNION이 훨씬 느립니다.

속도보다 결과가 더 중요합니다. UNION은 두 표 사이뿐 아니라 한 표 안에서 똑같던 줄까지 합칩니다. 매출처럼 같은 값이 두 번 나올 수 있는 자료를 UNION으로 합치면 금액이 사라집니다.

그래서 겹치는 줄을 꼭 빼야 할 때만 UNION을 쓰고, 나머지는 UNION ALL을 씁니다.`,
      keywords: ['중복 제거', '모든 줄을 견준다', '한 표 안의 중복도 사라진다', '기본은 UNION ALL'],
      followUps: ['exists-in-join'],
      sources: [PG_UNION],
    },
    {
      id: 'exists-in-join',
      level: 'practical',
      frequent: true,
      question: 'EXISTS, IN, JOIN은 어떻게 다르고, NOT IN은 왜 조심하라고 하나요?',
      answer: `"있는지"만 볼 때는 EXISTS나 IN을 쓰고, 다른 표의 칸도 함께 보여 줄 때는 JOIN을 씁니다. JOIN은 짝이 여럿이면 줄이 불어나기 때문입니다. 요즘 PostgreSQL은 EXISTS와 IN을 같은 계획으로 처리하므로, 어느 쪽이 빠르다고 외우기보다 실행 계획을 봅니다.

NOT IN은 두 가지를 조심합니다. 목록에 NULL이 하나라도 있으면 결과가 한 줄도 나오지 않습니다. "NULL과 다른가?"의 답이 참이 아니라 모름이기 때문입니다. 그리고 목록이 크면 매우 느려질 수 있습니다.

그래서 없는 것을 찾을 때는 NOT EXISTS를 씁니다.`,
      keywords: ['있는지만 보기', '줄이 불어남', '같은 실행 계획', 'NOT IN과 NULL', 'NOT EXISTS'],
      followUps: ['union-vs-union-all'],
      sources: [PG_SUBQUERY],
    },
    {
      id: 'view-performance',
      level: 'basic',
      frequent: true,
      question: '뷰는 무엇이고, 뷰를 쓰면 조회가 빨라지나요?',
      answer: `뷰는 자주 쓰는 조회에 이름을 붙여 표처럼 쓰는 것입니다. 복잡한 조인을 숨기고, 필요한 칸만 보이게 해 권한을 나누는 데 씁니다.

빨라지지는 않습니다. 저장된 것은 결과가 아니라 조회문이라서, 열 때마다 원래 표를 읽습니다. 뷰 위에 뷰를 겹겹이 쌓으면 필요 없는 표까지 읽는 느린 쿼리가 되기도 합니다.

빨라지려면 결과를 저장하는 머티리얼라이즈드 뷰를 씁니다. 대신 새로 고칠 때까지 옛 값이라, 언제 고칠지 정해야 합니다.`,
      keywords: [
        '저장된 조회문',
        '복잡함과 칸을 숨긴다',
        '빨라지지 않는다',
        '머티리얼라이즈드 뷰',
        '언제 새로 고칠지',
      ],
      followUps: ['procedure-or-app'],
      sources: [PG_VIEW, PG_MATVIEW],
    },
    {
      id: 'procedure-or-app',
      level: 'practical',
      question: '업무 규칙을 저장 프로시저에 두는 것과 앱 코드에 두는 것, 무엇을 고르시겠어요?',
      answer: `새로 만드는 서비스라면 앱 코드에 둡니다. 버전 관리, 코드 리뷰, 테스트, 되돌리기가 쉽고, 앱 서버는 DB보다 늘리기 쉽습니다. 규칙이 DB와 앱에 나뉘면 값이 왜 바뀌는지 찾기도 어렵습니다.

프로시저가 나은 때도 있습니다. 수백만 줄을 다루는 정산이나 정리처럼, 자료를 앱으로 가져왔다가 돌려보내는 왕복이 비쌀 때입니다. 여러 앱이 같은 DB를 쓰는데 순서를 꼭 지켜야 할 때도 그렇습니다.

이미 프로시저로 돌아가는 회사라면 한 번에 옮기지 않습니다. 결과를 견주는 테스트를 먼저 만들고, 자주 바뀌는 규칙부터 앱으로 옮깁니다.`,
      keywords: ['버전 관리와 테스트', 'DB는 늘리기 어렵다', '왕복이 비쌀 때', '조금씩 옮기기'],
      followUps: ['trigger-tradeoff'],
      sources: [PG_PROCEDURE],
    },
    {
      id: 'trigger-tradeoff',
      level: 'practical',
      question: '트리거는 언제 쓰고, 무엇을 조심하나요?',
      answer: `어느 길로 고치든 빠짐없이 따라야 하는 일에 씁니다. 변경 기록을 남기거나, 고친 시각을 채우는 일이 그렇습니다. 앱 코드로 하면 관리자가 손으로 고친 것은 빠집니다.

조심할 것은 셋입니다. 첫째, 앱 코드만 보면 왜 값이 바뀌는지 알 수 없습니다. 둘째, 줄마다 돌면 많이 넣을 때 몇 배 느려집니다. 셋째, 같은 트랜잭션 안에서 돌기 때문에 트리거가 실패하면 원래 하려던 일도 취소됩니다.

그래서 메일 보내기처럼 바깥과 이야기하는 일은 트리거에 넣지 않습니다.`,
      keywords: [
        '변경 기록',
        '숨은 동작',
        '줄마다 도는 값',
        '같은 트랜잭션',
        '외부 호출은 넣지 않기',
      ],
      followUps: ['procedure-or-app'],
      sources: [PG_TRIGGER],
    },
    {
      id: 'soft-delete-tradeoff',
      level: 'practical',
      frequent: true,
      question: '회원 탈퇴를 DELETE로 처리할까요, 탈퇴 표시만 할까요?',
      answer: `결제나 문의처럼 그 회원을 가리키는 기록이 남아야 한다면, 탈퇴한 시각만 적는 소프트 삭제를 씁니다. 실수로 지웠을 때 되살리기도 쉽습니다.

대가가 있습니다. 모든 조회에 "탈퇴하지 않은 사람만"이라는 조건이 붙고, 한 곳이라도 빠지면 탈퇴한 회원이 나타납니다. 같은 이메일로 다시 가입하면 UNIQUE에 걸리므로, 탈퇴하지 않은 줄에만 겹침을 막는 부분 인덱스를 씁니다.

그리고 개인정보는 숨기는 것으로 충분하지 않습니다. 보관 기간이 지나면 이름과 연락처는 실제로 지우거나 알아볼 수 없게 바꾸고, 법으로 남겨야 하는 거래 기록만 따로 둡니다.`,
      keywords: [
        '가리키는 기록 지키기',
        '빠뜨린 조건',
        '부분 UNIQUE 인덱스',
        '개인정보는 실제로 지우기',
        '보관 기간',
      ],
      followUps: ['delete-truncate-drop', 'foreign-key-tradeoff'],
      sources: [PG_CONSTRAINTS],
    },
    {
      id: 'money-time-type',
      level: 'practical',
      question: '금액과 시각은 어떤 타입으로 저장하나요?',
      answer: `금액은 정확한 십진수인 numeric(decimal)이나 가장 작은 단위의 정수로 저장합니다. float은 0.1을 정확히 담지 못해, 더하다 보면 1원씩 어긋납니다.

시각은 세계 공통의 한 순간으로 저장합니다. PostgreSQL이라면 timestamptz입니다. 시간대가 없는 타입에 넣으면 서버의 시간대가 바뀌거나 다른 나라에서 볼 때 몇 시간씩 어긋납니다.

생일이나 휴무일처럼 어느 나라에서나 같은 날짜여야 하는 값은 date로 둡니다. 시각으로 저장하면 시간대를 바꿀 때 하루가 밀립니다.`,
      keywords: ['numeric 또는 정수', 'float의 오차', 'timestamptz', '날짜는 date'],
      sources: [PG_AVOID],
    },
    {
      id: 'foreign-key-tradeoff',
      level: 'advanced',
      question: '외래 키 제약을 꼭 걸어야 하나요? 걸지 않는 회사도 있던데요.',
      answer: `보통은 겁니다. 앱에 버그가 있어도 주인 없는 주문이 생기지 않고, 표의 관계가 DB에 기록으로 남습니다.

걸지 않는 까닭도 있습니다. 쓸 때마다 상대 표를 확인하고 잠그는 값이 들고, 표를 여러 서버로 나누거나 큰 표를 멈추지 않고 옮길 때 걸립니다. 이럴 때는 앱과 정기 점검이 그 일을 대신해야 합니다.

걸었다면 가리키는 칸에 인덱스가 있는지 봅니다. PostgreSQL은 저절로 만들지 않아서, 회원 한 명을 지울 때마다 주문 표 전체를 읽는 일이 생깁니다.`,
      keywords: [
        '주인 없는 줄 막기',
        '확인과 잠금의 값',
        '샤딩과 옮기기',
        '점검이 대신해야 한다',
        '가리키는 칸의 인덱스',
      ],
      followUps: ['key-types', 'soft-delete-tradeoff'],
      sources: [PG_CONSTRAINTS],
    },
  ],
};
