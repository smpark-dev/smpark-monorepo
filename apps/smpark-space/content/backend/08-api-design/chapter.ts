import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const HTTP = {
  title: 'RFC 9110 — HTTP Semantics',
  url: 'https://www.rfc-editor.org/rfc/rfc9110.html',
};
const PROBLEM = {
  title: 'RFC 9457 — Problem Details for HTTP APIs',
  url: 'https://www.rfc-editor.org/rfc/rfc9457.html',
};
const MERGE = {
  title: 'RFC 7396 — JSON Merge Patch',
  url: 'https://www.rfc-editor.org/rfc/rfc7396.html',
};
const PATCH = {
  title: 'RFC 5789 — PATCH Method for HTTP',
  url: 'https://www.rfc-editor.org/rfc/rfc5789.html',
};
const SUNSET = {
  title: 'RFC 8594 — The Sunset HTTP Header Field',
  url: 'https://www.rfc-editor.org/rfc/rfc8594.html',
};
const COMPAT = {
  title: 'Google AIP-180 — Backwards compatibility',
  url: 'https://google.aip.dev/180',
};
const PAGE = {
  title: 'Google AIP-158 — Pagination',
  url: 'https://google.aip.dev/158',
};
const MSAPI = {
  title: 'Microsoft — Web API design best practices',
  url: 'https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design',
};
const ASYNC = {
  title: 'Microsoft — Asynchronous Request-Reply 패턴',
  url: 'https://learn.microsoft.com/en-us/azure/architecture/patterns/asynchronous-request-reply',
};

export const apiDesign: Chapter = {
  slug: 'api-design',
  order: 8,
  title: 'API 설계 — 구청 민원 창구',
  summary: '하위 호환과 버전, 오류 형식, PUT·PATCH와 If-Match, 오래 걸리는 작업, 목록과 한도',
  importance: 'frequent',
  goals: [
    '어떤 변경이 이미 쓰는 쪽을 깨뜨리는지 가려낼 수 있습니다.',
    '프로그램이 다음 행동을 정할 수 있는 오류 응답을 설계할 수 있습니다.',
    '동시 수정과 오래 걸리는 작업을 API로 풀 수 있습니다.',
  ],
  minutes: 17,
  prerequisites: '네트워크 3장(HTTP), 7장(REST·GraphQL·gRPC), 3장(동시성과 멱등성)',
  Note,
  deep: {
    summary:
      '두 사람이 같은 문서를 고치는 순간과 목록이 밀리는 순간을 만들고, JSON이 바꿔 버리는 값을 모았습니다.',
    minutes: 6,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'breaking-change',
      level: 'basic',
      frequent: true,
      question: 'API에서 어떤 변경이 호환을 깨뜨리나요?',
      answer: `이미 쓰는 쪽이 고치지 않으면 멈추는 변경입니다. 응답의 칸을 지우거나 이름과 형식을 바꾸는 것, 꼭 적어야 하는 요청 칸을 더하는 것, 받아 주는 범위를 좁히는 것이 그렇습니다. 응답에 칸을 더하거나 선택 칸을 더하는 것은 대개 괜찮습니다.

상태 값에 새 종류를 더하는 것은 애매합니다. 모르는 값을 오류로 다루는 쪽이 있으면 멈추기 때문에, 처음부터 새 값이 늘 수 있다고 설명서에 적습니다.`,
      keywords: ['칸 삭제·이름 변경', '필수 칸 추가', '칸 추가는 호환', '상태 값 추가는 주의'],
      followUps: ['api-versioning'],
      sources: [COMPAT, MSAPI],
    },
    {
      id: 'api-versioning',
      level: 'practical',
      frequent: true,
      question: 'API 버전은 어떻게 관리하나요?',
      answer: `먼저 버전을 올리지 않을 방법을 찾습니다. 새 칸을 더해 옛 칸과 함께 보내고, 모두 옮겨 간 뒤 옛 칸을 지웁니다. 그래도 깨야 하면 주소에 v2를 두거나 헤더로 고르게 합니다. 주소 방식은 눈에 잘 보이고 로그와 캐시에서 가르기 쉬워 많이 씁니다.

두 벌을 함께 돌보는 비용이 있으므로 끝낼 날을 정합니다. Deprecation과 Sunset 헤더와 문서로 알리고, 옛 버전을 누가 쓰는지 로그로 세어 직접 연락한 뒤 닫습니다.`,
      keywords: ['먼저 칸을 더해 해결', '주소에 v2', '끝낼 날 공지', '사용량 측정'],
      sources: [COMPAT, SUNSET, MSAPI],
    },
    {
      id: 'error-format',
      level: 'basic',
      frequent: true,
      question: '오류 응답은 어떻게 설계하나요?',
      answer: `모든 오류를 같은 모양으로 주고, 상태 코드와 본문이 같은 말을 하게 합니다. RFC 9457의 Problem Details를 바탕으로 바뀌지 않는 오류 부호와 틀린 칸의 목록, 로그와 이어 볼 추적 번호를 더합니다. 부르는 쪽은 문구가 아니라 부호로 판단합니다.

4xx는 보낸 쪽이 고칠 일, 5xx는 서버의 잘못입니다. 결제 거절처럼 예상한 실패를 500으로 주면 재시도와 알람이 잘못 움직입니다. SQL이나 스택은 밖으로 내보내지 않습니다.`,
      keywords: ['같은 모양', '바뀌지 않는 부호', '틀린 칸 모두', '4xx와 5xx', '내부 정보 숨김'],
      sources: [PROBLEM, HTTP],
    },
    {
      id: 'put-patch',
      level: 'basic',
      question: 'PUT과 PATCH는 어떻게 다른가요?',
      answer: `PUT은 자원을 보낸 내용으로 통째로 바꿉니다. 같은 요청을 여러 번 해도 결과가 같고, 안 적은 칸은 지워지는 것이 원칙입니다. PATCH는 적은 칸만 바꾸며, 내용에 따라 여러 번 하면 결과가 달라질 수도 있습니다.

PATCH를 받을 때는 칸이 없는 것과 null을 가려야 합니다. JSON Merge Patch에서는 없으면 그대로 두고 null이면 지웁니다. 둘을 같게 다루면 건드리지 않은 칸이 지워집니다.`,
      keywords: ['통째로', '일부만', '없음과 null 구분', 'PUT은 멱등'],
      followUps: ['concurrent-edit'],
      sources: [HTTP, PATCH, MERGE],
    },
    {
      id: 'concurrent-edit',
      level: 'practical',
      question: '두 사람이 같은 문서를 동시에 고치는 것을 API에서 어떻게 막나요?',
      answer: `조회 응답에 ETag로 판 번호를 주고, 고칠 때 If-Match 헤더로 돌려보내게 합니다. 서버는 지금 판과 다르면 412로 거절합니다. DB에서는 버전을 조건으로 건 UPDATE 한 문장으로 확인과 수정을 함께 합니다.

거절된 화면은 새 내용을 받아 무엇이 달라졌는지 보여 주고 합치게 합니다. If-Match를 꼭 보내게 하려면 없을 때 428을 줍니다.`,
      keywords: ['ETag', 'If-Match', '412', '버전 조건 UPDATE'],
      sources: [HTTP],
    },
    {
      id: 'long-running',
      level: 'practical',
      frequent: true,
      question: '처리에 몇 분이 걸리는 요청은 API를 어떻게 설계하나요?',
      answer: `요청을 받으면 작업을 기록하고 큐에 넣은 뒤 202와 상태를 볼 주소를 바로 돌려줍니다. 부르는 쪽은 그 주소를 간격을 두고 물어보거나 웹훅으로 알림을 받습니다. 연결을 붙들고 있으면 프록시가 먼저 끊고 사용자가 다시 눌러 같은 일이 두 번 돕니다.

같은 요청이 다시 와도 새 작업을 만들지 않게 멱등성 키를 받고, 실패의 까닭, 취소, 결과를 언제까지 보관하는지도 정합니다. 웹훅은 서명으로 보낸 쪽을 확인하게 하고 다시 보낼 수 있으니 받는 쪽도 중복을 견뎌야 합니다.`,
      keywords: ['202 Accepted', '상태 주소', '큐', '웹훅', '멱등성 키'],
      sources: [ASYNC, HTTP],
    },
    {
      id: 'list-limits',
      level: 'practical',
      question: '목록 API를 설계할 때 처음부터 정해야 할 것은 무엇인가요?',
      answer: `처음부터 나눠 주고 한 번에 받을 최대 개수를 서버가 정합니다. 다 주던 목록을 나중에 나누면 깨지는 변경이 됩니다. 이어 보는 화면은 커서로 하고, 커서는 뜻을 감춘 글자로 주어 정렬 방식을 바꿀 여지를 남깁니다. 정렬 끝에는 겹치지 않는 컬럼을 더합니다.

전체 개수는 데이터가 많으면 세는 데 오래 걸리므로 기본으로 넣지 않습니다. 정렬과 거르기는 인덱스가 있는 칸만 열어 둡니다.`,
      keywords: ['처음부터 나누기', '최대 개수', '불투명한 커서', '전체 개수는 선택'],
      sources: [PAGE, COMPAT],
    },
    {
      id: 'big-number-money',
      level: 'advanced',
      question: 'JSON으로 큰 정수 ID나 금액을 보낼 때 주의할 점은 무엇인가요?',
      answer: `자바스크립트의 숫자는 2의 53제곱보다 큰 정수를 정확히 담지 못해, 64비트 ID를 숫자로 보내면 끝자리가 바뀔 수 있습니다. 문자열로 보냅니다.

금액은 소수로 보내면 계산 오차가 생기므로, 가장 작은 단위의 정수와 통화를 함께 보냅니다. 통화마다 소수 자릿수가 다르다는 것도 문서에 적습니다. 시각은 시간대를 붙인 표준 형식으로, 생일 같은 날짜는 날짜로만 보냅니다.`,
      keywords: ['2의 53제곱', 'ID는 문자열', '최소 단위 정수', '통화 함께', '시간대'],
      sources: [MSAPI],
    },
  ],
};
