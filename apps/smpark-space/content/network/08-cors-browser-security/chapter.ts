import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const MDN_CORS = {
  title: 'MDN — 교차 출처 리소스 공유(CORS)',
  url: 'https://developer.mozilla.org/ko/docs/Web/HTTP/Guides/CORS',
};
const MDN_SOP = {
  title: 'MDN — 동일 출처 정책',
  url: 'https://developer.mozilla.org/ko/docs/Web/Security/Same-origin_policy',
};
const OWASP_XSS = {
  title: 'OWASP — XSS 방어 치트 시트',
  url: 'https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html',
};
const OWASP_CSRF = {
  title: 'OWASP — CSRF 방어 치트 시트',
  url: 'https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html',
};

export const corsBrowserSecurity: Chapter = {
  slug: 'cors-browser-security',
  order: 8,
  title: 'CORS와 브라우저 보안 — 아파트 출입 규칙',
  summary: '동일 출처 정책, CORS와 프리플라이트, XSS와 CSRF',
  importance: 'frequent',
  goals: [
    'CORS 오류가 왜 나고 어디를 고쳐야 하는지 말할 수 있습니다.',
    '프리플라이트 요청이 언제, 왜 생기는지 설명할 수 있습니다.',
    'XSS와 CSRF의 차이와 각각의 방어법을 말할 수 있습니다.',
  ],
  minutes: 19,
  prerequisites: '3장(HTTP)과 5장(쿠키)을 읽으면 더 쉽습니다',
  Note,
  deep: {
    summary:
      '허락을 하나씩 틀리게 설정하고, 요청이 서버에 닿았는지와 콘솔의 글이 어떻게 달라지는지 봅니다.',
    minutes: 13,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'cors-error',
      level: 'basic',
      frequent: true,
      must: true,
      question: 'CORS 오류는 왜 발생하고, 어떻게 해결하나요?',
      answer: `브라우저의 동일 출처 정책 때문입니다. 스킴·도메인·포트 중 하나라도 다른 출처로 요청하면, 브라우저는 서버 응답에 그 출처를 허락하는 Access-Control-Allow-Origin 헤더가 있는지 확인하고, 없으면 스크립트가 응답을 읽지 못하게 막습니다.

즉 요청은 서버까지 가고 응답도 오지만 브라우저가 읽기를 막은 것이므로, 서버가 허락할 출처를 응답 헤더에 적어 주는 것이 해결책입니다. 쿠키를 보내야 하면 Allow-Credentials: true와 함께 출처를 정확히 적어야 합니다. 또는 화면 서버가 같은 출처의 경로로 받아 대신 API를 부르는 프록시 방식으로 피할 수도 있습니다.`,
      keywords: [
        '동일 출처 정책',
        '스킴·도메인·포트',
        '브라우저가 응답 읽기를 막음',
        '서버의 Access-Control-Allow-Origin',
        '프록시로 회피',
      ],
      followUps: ['sop-why', 'preflight'],
      sources: [MDN_CORS, MDN_SOP],
    },
    {
      id: 'sop-why',
      level: 'basic',
      question: '동일 출처 정책은 왜 필요한가요?',
      answer: `브라우저는 한 사용자가 여러 사이트를 동시에 쓰고, 요청에 그 사이트의 쿠키를 자동으로 붙여 보냅니다. 이 정책이 없으면 악성 사이트의 스크립트가 사용자 브라우저를 통해 은행이나 메일 같은 다른 사이트에 요청하고, 로그인된 사용자의 응답(잔액, 메일 내용)을 그대로 읽어 갈 수 있습니다.

동일 출처 정책은 다른 출처의 응답을 스크립트가 읽지 못하게 해서 이런 정보 탈취를 막습니다. 다만 요청 자체를 보내는 것은 막지 않기 때문에 CSRF 같은 공격은 따로 방어해야 합니다.`,
      keywords: [
        '여러 사이트 동시 사용 + 쿠키 자동 전송',
        '다른 출처의 응답 읽기 차단',
        '정보 탈취 방지',
        '요청 전송은 막지 않음 → CSRF',
      ],
      followUps: ['xss-vs-csrf'],
      sources: [MDN_SOP],
    },
    {
      id: 'xss-vs-csrf',
      level: 'basic',
      frequent: true,
      must: true,
      question: 'XSS와 CSRF는 어떻게 다르고, 각각 어떻게 막나요?',
      answer: `XSS는 공격자가 내 사이트 안에 악성 스크립트를 심어, 방문자의 브라우저에서 내 사이트의 권한으로 실행되게 하는 공격입니다. 출력할 때 이스케이프하고, CSP로 허락된 스크립트만 실행되게 하고, 세션 쿠키에 HttpOnly를 붙여 피해를 줄입니다.

CSRF는 다른 사이트가 사용자 브라우저를 시켜 로그인된 사이트에 원치 않는 요청을 보내게 하는 공격으로, 브라우저가 쿠키를 자동으로 붙이는 점을 노립니다. SameSite 쿠키, CSRF 토큰, 상태를 바꾸는 요청을 GET으로 만들지 않는 것으로 막습니다.

한마디로 XSS는 사이트 안으로 들어오는 공격, CSRF는 바깥에서 사용자 이름을 빌리는 공격입니다.`,
      keywords: [
        'XSS = 내 사이트에 스크립트 삽입',
        '이스케이프·CSP·HttpOnly',
        'CSRF = 다른 사이트에서 요청 위조',
        'SameSite·CSRF 토큰',
      ],
      followUps: ['csp', 'cors-credentials'],
      sources: [OWASP_XSS, OWASP_CSRF],
    },
    {
      id: 'preflight',
      level: 'practical',
      frequent: true,
      question: '프리플라이트 요청은 무엇이고, 언제 발생하나요?',
      answer: `다른 출처로 단순 요청이 아닌 요청을 보내기 전에, 브라우저가 OPTIONS 메서드로 허락을 먼저 묻는 요청입니다. 데이터를 바꾸는지가 아니라, 예전부터 HTML 폼으로 보낼 수 있던 모양인지가 기준입니다. Access-Control-Request-Method와 Access-Control-Request-Headers로 무엇을 보낼지 알리고, 서버가 Allow-Methods·Allow-Headers로 허락하면 본 요청을 보냅니다.

GET·HEAD·POST 중 하나이면서 정해진 단순 헤더와 폼 형식(Content-Type이 application/x-www-form-urlencoded, multipart/form-data, text/plain)만 쓰는 단순 요청은 프리플라이트 없이 바로 갑니다. 그래서 PUT·DELETE, JSON 본문(application/json), Authorization 같은 헤더를 쓰면 프리플라이트가 생깁니다. 서버는 Access-Control-Max-Age로 결과를 캐시하게 해 반복을 줄일 수 있습니다.`,
      keywords: [
        'OPTIONS로 사전 확인',
        'Request-Method/Headers ↔ Allow-Methods/Headers',
        '단순 요청은 생략',
        'JSON·PUT·DELETE·Authorization이면 발생',
        'Max-Age 캐시',
      ],
      sources: [
        {
          title: 'MDN — 프리플라이트 요청',
          url: 'https://developer.mozilla.org/ko/docs/Glossary/Preflight_request',
        },
        MDN_CORS,
      ],
    },
    {
      id: 'cors-credentials',
      level: 'practical',
      question: '쿠키를 포함한 CORS 요청은 어떻게 설정해야 하나요?',
      answer: `클라이언트는 fetch의 credentials: 'include'(또는 XHR의 withCredentials)로 쿠키를 함께 보내야 합니다.

서버는 Access-Control-Allow-Credentials: true를 보내고, Access-Control-Allow-Origin에는 *가 아닌 정확한 출처를 적어야 합니다. 브라우저는 *와 credentials 조합을 거부합니다. 요청의 Origin을 그대로 돌려주면 모든 사이트에 열리는 셈이므로, 허락 목록과 비교해 맞을 때만 적습니다.

또 쿠키 자체도 다른 출처로 가려면 SameSite=None과 Secure가 필요할 수 있어, CORS 헤더와 쿠키 속성을 함께 맞춰야 합니다.`,
      keywords: [
        "credentials: 'include'",
        'Allow-Credentials: true',
        'Allow-Origin에 * 불가',
        '허락 목록과 비교',
        'SameSite=None; Secure',
      ],
      sources: [MDN_CORS],
    },
    {
      id: 'csp',
      level: 'advanced',
      question: 'CSP(Content Security Policy)는 무엇이고, 어떻게 XSS를 막나요?',
      answer: `CSP는 서버가 Content-Security-Policy 응답 헤더로 이 페이지에서 불러오고 실행해도 되는 출처를 브라우저에 알려 주는 정책입니다. 예를 들어 script-src 'self'로 정하면 같은 출처의 스크립트 파일만 실행되고, 인라인 스크립트나 다른 출처 스크립트는 막힙니다.

그래서 이스케이프를 빠뜨려 XSS로 스크립트가 끼어들어도 실행되지 않게 하는 두 번째 방어선 역할을 합니다. 꼭 필요한 인라인 스크립트는 요청마다 바뀌는 nonce나 해시로 하나씩 허락합니다. 처음에는 Content-Security-Policy-Report-Only로 위반만 수집하며 규칙을 다듬는 방식이 흔합니다.`,
      keywords: [
        'Content-Security-Policy 헤더',
        "script-src 'self'",
        '인라인·외부 스크립트 차단',
        'nonce·해시',
        'Report-Only로 점진 적용',
      ],
      sources: [
        {
          title: 'MDN — 콘텐츠 보안 정책(CSP)',
          url: 'https://developer.mozilla.org/ko/docs/Web/HTTP/Guides/CSP',
        },
        OWASP_XSS,
      ],
    },
  ],
};
