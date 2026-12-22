import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const OWASP_LOGGING = {
  title: 'OWASP Cheat Sheet — Logging',
  url: 'https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html',
};
const OWASP_A09 = {
  title: 'OWASP Top 10:2025 — A09 Security Logging and Alerting Failures',
  url: 'https://owasp.org/Top10/2025/A09_2025-Security_Logging_and_Alerting_Failures/',
};
const OWASP_PRIVACY = {
  title: 'OWASP Cheat Sheet — User Privacy Protection',
  url: 'https://cheatsheetseries.owasp.org/cheatsheets/User_Privacy_Protection_Cheat_Sheet.html',
};
const KR_PIPA = {
  title: '국가법령정보센터 — 개인정보 보호법',
  url: 'https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EA%B0%9C%EC%9D%B8%EC%A0%95%EB%B3%B4%EB%B3%B4%ED%98%B8%EB%B2%95',
};

export const privacyLogging: Chapter = {
  slug: 'privacy-logging',
  order: 7,
  title: '개인정보 보호와 보안 로깅 — 병원의 진료 기록',
  summary:
    '최소 수집과 보관 기간, 접근 제어와 마스킹, 로그에 남길 것과 남기면 안 되는 것, 감사 로그와 알림, 유출 대응',
  importance: 'good',
  goals: [
    '최소 수집 원칙을 실제 예로 설명할 수 있습니다.',
    '로그에 남겨야 할 것과 남기면 안 되는 것을 구분할 수 있습니다.',
    '감사 로그와 보안 알림을 어떻게 운영하는지 말할 수 있습니다.',
  ],
  minutes: 12,
  prerequisites: '1장(웹 취약점), 5장(비밀값과 키 관리)',
  Note,
  questions: [
    {
      id: 'protect-personal-data',
      level: 'basic',
      frequent: true,
      question: '서비스에서 개인정보를 보호하기 위해 무엇을 하나요?',
      answer: `가장 먼저 꼭 필요한 개인정보만 수집하고 목적에 맞게만 사용하며, 보관 기간을 정해 지나면 파기합니다. 카드 번호처럼 직접 보관할 필요가 없는 정보는 결제 대행사의 토큰으로 대신해 아예 저장하지 않습니다.

저장한 정보는 업무에 필요한 사람과 시스템만 접근하도록 권한을 제한하고, 관리자 화면과 API 응답에서는 필요한 만큼만 마스킹해 보여 주며, 주민번호 같은 민감한 정보는 저장 시 암호화합니다. 개발·테스트 환경에는 운영 데이터를 그대로 쓰지 않고, 개인정보 조회와 내려받기는 감사 로그로 기록해 이상한 접근을 감지합니다.`,
      keywords: [
        '최소 수집·목적 내 사용',
        '보관 기간 후 파기',
        '대행사 토큰으로 미보관',
        '접근 권한 제한',
        '마스킹·민감 정보 암호화',
        '테스트 데이터 분리·감사 로그',
      ],
      followUps: ['what-to-log'],
      sources: [OWASP_PRIVACY, KR_PIPA],
    },
    {
      id: 'what-to-log',
      level: 'practical',
      frequent: true,
      question: '보안 관점에서 로그에 무엇을 남기고, 무엇을 남기면 안 되나요?',
      answer: `로그인 성공과 실패, 비밀번호와 다중 인증 변경, 권한 변경과 관리자 작업, 접근 거부와 입력 검증 실패, 개인정보 조회와 내려받기 같은 보안 사건은 언제, 누가(사용자 id), 어디서(IP 등), 무엇을, 결과가 어땠는지와 함께 남겨야 합니다. 이런 기록이 없으면 공격을 알아채지 못하고 사고가 나도 범위를 파악할 수 없습니다.

반대로 비밀번호(틀린 것 포함), 액세스·리프레시 토큰, 세션 id, API 키, 카드 번호, 주민번호 같은 값은 로그에 남기면 로그가 유출 통로가 되므로 남기지 않습니다. 요청 본문이나 헤더 전체를 그대로 기록하는 미들웨어가 흔한 원인이라, 로그 라이브러리의 민감 필드 자동 가림 기능을 켜고 이메일 같은 개인정보는 마스킹하며, 로그 저장소에도 접근 제어와 보관 기간을 둡니다.`,
      keywords: [
        '보안 사건 기록',
        '언제·누가·어디서·무엇을·결과',
        '비밀번호·토큰·세션 id·카드 번호 금지',
        '요청 전체 로깅 주의',
        '민감 필드 자동 가림(redact)',
        '로그 저장소 접근 제어',
      ],
      sources: [OWASP_LOGGING, OWASP_A09],
    },
    {
      id: 'audit-alerting',
      level: 'advanced',
      question: '감사 로그는 일반 로그와 어떻게 다르게 다루고, 공격은 어떻게 알아채나요?',
      answer: `감사 로그는 누가 무엇을 했는지에 대한 증거이므로, 애플리케이션 서버와 분리된 저장소에 추가만 가능하고 수정이나 삭제는 할 수 없게 보관해 공격자가 흔적을 지우지 못하게 합니다. 모든 서버의 시각을 동기화하고 UTC로 기록해 여러 시스템의 사건 순서를 맞출 수 있게 하며, 법과 내부 기준에 맞는 기간 동안 보관합니다.

기록만으로는 부족하므로 이상 패턴에 알림을 겁니다. 한 IP나 계정에 로그인 실패가 몰리면 무차별 대입, 여러 계정에 같은 패턴의 시도는 크리덴셜 스터핑, 403 응답이 특정 사용자에게 몰리면 접근 제어 우회 시도, 평소보다 많은 개인정보 조회는 내부자나 탈취된 계정을 의심할 수 있습니다. 알림을 받은 뒤 누가 어떻게 대응할지 사고 대응 절차를 미리 정해 둡니다.`,
      keywords: [
        '분리 저장소·추가만 가능',
        '흔적 삭제 방지',
        '시각 동기화·UTC',
        '보관 기간',
        '이상 패턴 알림',
        '사고 대응 절차',
      ],
      sources: [OWASP_LOGGING, OWASP_A09],
    },
  ],
};
