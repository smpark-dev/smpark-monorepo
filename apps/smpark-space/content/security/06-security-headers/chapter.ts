import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const NEXT_CSP = {
  title: 'Next.js — Content Security Policy',
  url: 'https://nextjs.org/docs/app/guides/content-security-policy',
};
const MDN_CSP = {
  title: 'MDN — Content Security Policy(CSP)',
  url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP',
};
const MDN_HSTS = {
  title: 'MDN — Strict-Transport-Security',
  url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Strict-Transport-Security',
};
const MDN_FRAME = {
  title: 'MDN — CSP frame-ancestors',
  url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-ancestors',
};
const MDN_NOSNIFF = {
  title: 'MDN — X-Content-Type-Options',
  url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/X-Content-Type-Options',
};
const MDN_SRI = {
  title: 'MDN — Subresource Integrity',
  url: 'https://developer.mozilla.org/en-US/docs/Web/Security/Subresource_Integrity',
};
const OWASP_HEADERS = {
  title: 'OWASP Cheat Sheet — HTTP Security Response Headers',
  url: 'https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html',
};
const STRICT_CSP = {
  title: 'web.dev — Strict CSP로 XSS 막기',
  url: 'https://web.dev/articles/strict-csp',
};

export const securityHeaders: Chapter = {
  slug: 'security-headers',
  order: 6,
  title: '보안 헤더와 CSP — 건물 출입 규칙 게시판',
  summary:
    'HSTS로 HTTPS 강제, CSP와 nonce로 허락한 스크립트만 실행, frame-ancestors로 클릭재킹 방지, nosniff·Referrer-Policy·SRI',
  importance: 'frequent',
  goals: [
    'HSTS가 막는 공격을 설명할 수 있습니다.',
    'CSP가 무엇이고 nonce 방식이 왜 안전한지 말할 수 있습니다.',
    '클릭재킹이 무엇이고 어떻게 막는지 설명할 수 있습니다.',
  ],
  minutes: 13,
  prerequisites: '4장(XSS와 CSRF), 네트워크 4장(HTTPS)',
  Note,
  deep: {
    summary:
      '페이지에 스크립트를 몰래 끼워 넣고, 헤더마다 브라우저가 무엇을 막는지 하나씩 확인했습니다.',
    minutes: 7,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'what-csp',
      level: 'basic',
      frequent: true,
      question: 'CSP(Content Security Policy)란 무엇이고, 어떻게 XSS를 막나요?',
      answer: `CSP는 서버가 Content-Security-Policy 응답 헤더로 페이지에서 실행하거나 불러올 수 있는 스크립트, 스타일, 이미지 같은 자원의 출처를 지정하고, 브라우저가 그 밖의 자원은 차단하게 하는 정책입니다. 출력 이스케이프를 빠뜨려 공격자의 스크립트가 HTML에 들어가더라도 정책에 맞지 않으면 실행되지 않으므로, XSS의 피해를 줄이는 두 번째 방어선이 됩니다.

도메인 허용 목록 방식은 허용한 도메인에 악용 가능한 스크립트가 있으면 우회되기 쉬워, 요청마다 새 무작위 nonce를 만들어 그 값이 붙은 스크립트만 실행하게 하는 strict CSP가 권장됩니다. unsafe-inline과 unsafe-eval은 효과를 크게 떨어뜨리므로 피하고, 인라인 이벤트 핸들러를 코드로 옮기며, 처음에는 Report-Only 모드로 위반만 보고받아 정상 기능이 막히지 않는지 확인한 뒤 적용합니다.`,
      keywords: [
        '응답 헤더로 자원 출처 제한',
        '정책 밖 스크립트 차단',
        'XSS 두 번째 방어선',
        '도메인 목록은 우회 위험',
        '요청마다 nonce(strict CSP)',
        'unsafe-inline 피하기·Report-Only로 시험',
      ],
      followUps: ['hsts', 'clickjacking'],
      sources: [MDN_CSP, STRICT_CSP],
    },
    {
      id: 'hsts',
      level: 'basic',
      question: 'HSTS는 무엇이고 왜 필요한가요?',
      answer: `사용자가 주소창에 도메인만 입력하면 브라우저는 처음에 HTTP로 접속하고 서버가 HTTPS로 리다이렉트합니다. 이 첫 HTTP 요청은 암호화되지 않아, 공용 와이파이 같은 환경의 공격자가 가로채 HTTPS로 넘어가지 못하게 하고 가짜 페이지를 보여 주는 중간자 공격이 가능합니다.

HSTS는 Strict-Transport-Security 헤더로 브라우저에 정해진 기간 동안 그 도메인에는 HTTPS로만 접속하라고 기억시킵니다. 이후 브라우저는 HTTP 요청을 보내지 않고 바로 HTTPS로 접속하며, 인증서 오류가 있어도 사용자가 무시하고 넘어갈 수 없습니다. 첫 방문까지 보호하려면 브라우저에 미리 등록하는 preload를 쓰고, includeSubDomains를 켜면 모든 하위 도메인이 HTTPS를 지원하는지 먼저 확인해야 합니다.`,
      keywords: [
        '첫 HTTP 요청 = 암호화 안 됨',
        '중간자 공격',
        '기간 동안 HTTPS만 접속',
        '인증서 오류 무시 불가',
        'preload',
        'includeSubDomains 주의',
      ],
      sources: [MDN_HSTS],
    },
    {
      id: 'clickjacking',
      level: 'practical',
      frequent: true,
      question: '클릭재킹(clickjacking)이란 무엇이고 어떻게 막나요?',
      answer: `클릭재킹은 공격자 사이트가 우리 사이트를 투명하거나 보이지 않는 iframe으로 띄우고, 그 위에 다른 버튼이나 내용을 겹쳐 보여 사용자가 의도하지 않은 클릭을 우리 사이트에서 하게 만드는 공격입니다. 사용자는 로그인 상태이므로 계정 삭제나 설정 변경 같은 동작이 실제로 실행될 수 있습니다.

막으려면 우리 페이지가 다른 사이트의 프레임 안에 표시되지 않게 합니다. CSP의 frame-ancestors 'none'으로 어떤 사이트에도 끼워 넣지 못하게 하거나 'self'로 같은 사이트만 허용하고, 오래된 브라우저를 위해 X-Frame-Options: DENY나 SAMEORIGIN을 함께 보내기도 합니다. 중요한 동작에는 재인증이나 확인 단계를 두어 피해를 더 줄입니다.`,
      keywords: [
        '투명 iframe으로 겹치기',
        '의도하지 않은 클릭',
        '로그인 상태라 실제 실행',
        'CSP frame-ancestors',
        'X-Frame-Options',
        '중요 동작 재확인',
      ],
      sources: [MDN_FRAME, OWASP_HEADERS],
    },
    {
      id: 'basic-headers',
      level: 'practical',
      question: '서비스에 기본으로 넣는 보안 헤더에는 무엇이 있나요?',
      answer: `HTTPS 강제를 위한 Strict-Transport-Security, 스크립트 출처를 제한하는 Content-Security-Policy와 그 안의 frame-ancestors로 클릭재킹 방지를 기본으로 둡니다. X-Content-Type-Options: nosniff는 브라우저가 응답 내용을 보고 파일 종류를 추측하지 않게 해, 글 파일로 준 응답이 스크립트로 실행되는 것을 막습니다. 그림으로 준 것은 요즘 브라우저가 헤더 없이도 막지만, 종류를 잘못 적은 응답까지 지키려고 늘 켭니다.

Referrer-Policy는 strict-origin-when-cross-origin 등으로 다른 사이트로 이동할 때 전체 주소와 쿼리에 담긴 정보가 새어 나가지 않게 하고, Permissions-Policy로 카메라나 위치 같은 브라우저 기능 사용을 제한합니다. 외부 CDN 스크립트에는 integrity 속성(SRI)으로 바뀐 파일이 실행되지 않게 하고, 쿠키에는 HttpOnly, Secure, SameSite를 붙입니다. 이런 헤더는 리버스 프록시나 helmet 같은 미들웨어로 한곳에서 설정해 모든 응답에 일관되게 적용합니다.`,
      keywords: [
        'HSTS·CSP·frame-ancestors',
        'nosniff = 형식 추측 금지',
        'Referrer-Policy = 주소 노출 축소',
        'Permissions-Policy',
        'SRI',
        '쿠키 속성',
        '한곳에서 일괄 설정',
      ],
      sources: [OWASP_HEADERS, MDN_NOSNIFF, MDN_SRI],
    },
    {
      id: 'csp-static-page',
      level: 'advanced',
      question: 'CDN에 캐시하는 정적 페이지에도 nonce 방식의 CSP를 쓸 수 있나요?',
      answer: `그대로는 어렵습니다. nonce는 요청마다 새로 만든 무작위 값이어야 하는데, 미리 만들어 캐시한 HTML에는 같은 값이 계속 들어 있습니다. 공격자가 그 값을 읽어 자기 스크립트에 붙이면 방어가 무너집니다.

그래서 정적 페이지에는 해시 방식을 씁니다. 허락할 인라인 스크립트의 내용을 sha256으로 계산해 script-src에 적어 두면, 글자가 하나라도 다른 스크립트는 실행되지 않습니다. 내용이 정해져 있으니 캐시해도 안전합니다.

페이지마다 스크립트가 달라 해시를 관리하기 어렵다면, 보호가 꼭 필요한 페이지만 요청마다 서버에서 만들어 nonce를 씁니다. 대신 그 페이지는 캐시의 빠르기를 포기해야 합니다. 어느 쪽이든 Report-Only로 먼저 위반을 모아 봅니다.`,
      keywords: [
        'nonce는 요청마다 새 값',
        '캐시하면 값이 고정',
        '정적 페이지는 해시',
        '동적 렌더링과 캐시의 맞바꿈',
      ],
      followUps: ['what-csp'],
      sources: [NEXT_CSP],
    },
  ],
};
