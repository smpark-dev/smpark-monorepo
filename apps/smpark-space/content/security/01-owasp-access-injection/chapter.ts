import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const OWASP_2025 = { title: 'OWASP Top 10:2025', url: 'https://owasp.org/Top10/2025/' };
const OWASP_A01 = {
  title: 'OWASP Top 10:2025 — A01 Broken Access Control',
  url: 'https://owasp.org/Top10/2025/A01_2025-Broken_Access_Control/',
};
const OWASP_A05 = {
  title: 'OWASP Top 10:2025 — A05 Injection',
  url: 'https://owasp.org/Top10/2025/A05_2025-Injection/',
};
const IDOR_CS = {
  title: 'OWASP Cheat Sheet — IDOR Prevention',
  url: 'https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html',
};
const SQLI_CS = {
  title: 'OWASP Cheat Sheet — SQL Injection Prevention',
  url: 'https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html',
};
const SSRF_CS = {
  title: 'OWASP Cheat Sheet — SSRF Prevention',
  url: 'https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html',
};

export const owaspAccessInjection: Chapter = {
  slug: 'owasp-access-injection',
  order: 1,
  title: '웹 취약점과 OWASP Top 10 — 호텔에서 사고가 나는 곳',
  summary:
    'OWASP Top 10:2025, 접근 제어 실패와 IDOR, SQL 인젝션과 바인딩 쿼리, SSRF, 보안 설정과 공급망',
  importance: 'core',
  goals: [
    'OWASP Top 10의 상위 항목을 예와 함께 말할 수 있습니다.',
    '접근 제어 실패(IDOR)를 막는 방법을 설명할 수 있습니다.',
    'SQL 인젝션과 SSRF가 무엇이고 어떻게 막는지 말할 수 있습니다.',
  ],
  minutes: 17,
  prerequisites: '네트워크 8장(CORS와 브라우저 보안), 백엔드 1장(계층형 구조)',
  Note,
  deep: {
    summary:
      '연습용 데이터베이스에 직접 넣어 보며, 글이 지시로 바뀌는 순간과 막히는 까닭을 봅니다.',
    minutes: 13,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'owasp-top10',
      level: 'basic',
      frequent: true,
      question: 'OWASP Top 10이란 무엇이고, 주요 항목은?',
      answer: `OWASP Top 10은 비영리 단체 OWASP가 실제 취약점 자료와 업계 의견을 바탕으로, 웹 애플리케이션에서 가장 중요한 보안 위험 10가지를 정리해 몇 년마다 발표하는 목록입니다. 개발과 점검에서 우선 챙겨야 할 기준으로 널리 쓰입니다.

2025년판은 접근 제어 실패가 1위이고, 이어서 보안 설정 오류, 소프트웨어 공급망 실패, 암호화 실패, 인젝션, 안전하지 않은 설계, 인증 실패, 소프트웨어·데이터 무결성 실패, 보안 로깅·알림 실패, 예외 상황 처리 미흡이 포함됩니다. 면접에서는 목록 암기보다 접근 제어 실패나 인젝션 같은 상위 항목의 예와 실제로 어떻게 막는지를 설명하는 것이 중요합니다.`,
      keywords: [
        'OWASP = 웹 보안 비영리 단체',
        '가장 중요한 위험 10가지',
        '2025년판 1위 = 접근 제어 실패',
        '설정 오류·공급망·암호화·인젝션',
        '예와 대응 방법으로 설명',
      ],
      followUps: ['idor', 'sql-injection'],
      sources: [OWASP_2025],
    },
    {
      id: 'idor',
      level: 'basic',
      frequent: true,
      question: 'URL의 id만 바꾸면 다른 사람의 데이터가 보이는 문제(IDOR)는 어떻게 막나요?',
      answer: `이는 인증된 사용자인지만 확인하고, 요청한 리소스에 그 사용자가 접근할 권한이 있는지 확인하지 않아 생기는 접근 제어 실패입니다. 공격자는 주소나 요청 본문의 id를 바꿔 다른 사용자의 데이터를 조회하거나 수정할 수 있습니다.

막으려면 서버에서 모든 요청마다 리소스의 소유자나 역할 기반 권한을 확인해야 합니다. 조회 조건에 WHERE id = ? AND owner_id = 현재사용자를 넣어 본인 것만 찾고, 없으면 404를 돌려주며, 권한 확인은 미들웨어나 가드, 정책 계층에 모아 빠뜨리지 않게 하고, 규칙에 해당하지 않으면 기본적으로 거부합니다. 화면에서 버튼을 숨기는 것은 보안이 아니며, 추측하기 어려운 UUID는 공격을 어렵게 할 뿐 권한 확인을 대신하지 못합니다.`,
      keywords: [
        '인증만 하고 인가 누락',
        '서버에서 매 요청 확인',
        'owner_id 조건',
        '권한 확인 한곳에 모으기',
        '기본 거부',
        'UI 숨김·UUID는 대체 불가',
      ],
      sources: [OWASP_A01, IDOR_CS],
    },
    {
      id: 'sql-injection',
      level: 'basic',
      frequent: true,
      must: true,
      question: 'SQL 인젝션이란 무엇이고 어떻게 막나요?',
      answer: `SQL 인젝션은 사용자 입력을 SQL 문자열에 그대로 이어 붙여 쿼리를 만들 때, 입력에 포함된 따옴표나 SQL 구문이 명령으로 해석되어 공격자가 의도한 쿼리가 실행되는 취약점입니다. 로그인 우회, 데이터 유출, 수정·삭제까지 이어질 수 있습니다.

가장 확실한 방어는 바인딩 쿼리(prepared statement)를 쓰는 것입니다. 쿼리 구조를 먼저 정하고 입력은 매개변수 값으로만 전달하므로 입력이 SQL 구문으로 해석되지 않습니다. ORM과 쿼리 빌더의 기본 기능도 이를 사용하지만, raw 쿼리나 문자열 조합 기능을 쓰면 다시 위험해집니다. 정렬 컬럼이나 테이블 이름처럼 바인딩할 수 없는 부분은 허용 목록에서만 선택하게 하고, 애플리케이션 DB 계정에는 필요한 최소 권한만 주어 피해 범위를 줄입니다.`,
      keywords: [
        '입력이 SQL 구문으로 해석',
        '로그인 우회·유출·삭제',
        '바인딩 쿼리',
        'ORM raw 쿼리 주의',
        '식별자는 허용 목록',
        'DB 계정 최소 권한',
      ],
      followUps: ['owasp-top10', 'idor'],
      sources: [SQLI_CS, OWASP_A05],
    },
    {
      id: 'ssrf',
      level: 'practical',
      question: 'SSRF란 무엇이고 어떻게 막나요?',
      answer: `SSRF는 서버가 사용자가 입력한 URL로 요청을 보내는 기능, 예를 들어 이미지 가져오기나 웹훅, 링크 미리보기를 악용해 서버가 내부망의 관리 페이지나 클라우드 메타데이터 주소처럼 외부에서는 닿을 수 없는 곳에 요청하게 만드는 공격입니다. 클라우드 메타데이터에서 임시 자격 증명을 빼내는 등 큰 사고로 이어질 수 있습니다.

막으려면 요청할 수 있는 도메인을 허용 목록으로 제한하고, URL의 호스트를 DNS로 해석한 실제 IP가 사설 대역, localhost, 링크 로컬, 메타데이터 주소인지 확인해 차단합니다. 리다이렉트를 자동으로 따라가지 않고, 클라우드에서는 메타데이터 접근에 토큰을 요구하는 설정을 쓰며, 외부 요청을 보내는 기능은 내부망 접근 권한이 없는 별도 네트워크나 서비스에서 실행합니다.`,
      keywords: [
        '서버가 사용자 URL로 요청',
        '내부망·메타데이터 접근',
        '허용 목록',
        '해석된 IP로 내부 대역 차단',
        '리다이렉트 미추적',
        'IMDSv2·네트워크 분리',
      ],
      sources: [SSRF_CS],
    },
    {
      id: 'misconfig-supply-chain',
      level: 'advanced',
      question: '코드 외에 보안 설정 오류와 공급망 위험은 어떻게 관리하나요?',
      answer: `운영 환경에서는 상세한 오류 메시지와 스택 트레이스를 사용자에게 보여 주지 않고, 디버그 모드와 기본 계정, 기본 비밀번호를 비활성화하며, 관리자 페이지나 데이터베이스, 캐시 서버를 인터넷에 직접 노출하지 않습니다. HSTS, CSP 같은 보안 헤더를 설정하고, API 키와 비밀번호 같은 비밀값은 코드와 저장소가 아닌 환경 변수나 비밀 관리 서비스에 둡니다. 이런 설정은 인프라 코드와 점검 목록으로 환경마다 일관되게 유지합니다.

공급망 측면에서는 lockfile로 의존성 버전을 고정하고, npm audit이나 Dependabot 같은 도구로 알려진 취약점이 있는 패키지를 찾아 정기적으로 업데이트하며, 이름이 비슷한 가짜 패키지와 관리되지 않는 패키지를 조심합니다. CI 파이프라인에 의존성 취약점 검사와 비밀값 유출 검사를 넣어 자동으로 막고, 빌드 도구와 배포 권한도 최소 권한으로 관리합니다.`,
      keywords: [
        '상세 오류 숨김',
        '디버그·기본 계정 비활성화',
        '내부 서비스 비노출',
        '보안 헤더',
        '비밀값은 비밀 관리',
        'lockfile·취약점 검사·업데이트',
        'CI 자동 검사·최소 권한',
      ],
      sources: [OWASP_2025],
    },
  ],
};
