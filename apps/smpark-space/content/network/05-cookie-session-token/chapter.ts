import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const MDN_COOKIES = {
  title: 'MDN — HTTP 쿠키',
  url: 'https://developer.mozilla.org/ko/docs/Web/HTTP/Guides/Cookies',
};
const RFC_7519 = {
  title: 'RFC 7519 — JSON Web Token',
  url: 'https://www.rfc-editor.org/rfc/rfc7519',
};
const RFC_9700 = {
  title: 'RFC 9700 — OAuth 2.0 보안 모범 사례',
  url: 'https://www.rfc-editor.org/rfc/rfc9700',
};

export const cookieSessionToken: Chapter = {
  slug: 'cookie-session-token',
  order: 5,
  title: '쿠키·세션·토큰 — 로그인 상태를 기억하는 법',
  summary: '무상태인 HTTP에서 로그인을 유지하는 세 가지 방법과 안전하게 보관하는 법',
  importance: 'core',
  goals: [
    '쿠키, 세션, 토큰이 각각 무엇이고 어떻게 다른지 설명할 수 있습니다.',
    'HttpOnly, Secure, SameSite가 각각 무엇을 막는지 말할 수 있습니다.',
    '세션과 JWT 중 무엇을 고를지, 토큰을 어디에 보관할지 이유와 함께 말할 수 있습니다.',
  ],
  minutes: 23,
  prerequisites: '3장(HTTP, 무상태)과 4장(전자 서명)을 읽으면 더 쉽습니다',
  Note,
  deep: {
    summary: 'SameSite를 진짜 브라우저로 시험하고, 세션과 JWT를 직접 만들어 속여 보고 견줍니다.',
    minutes: 25,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'cookie-vs-session',
      level: 'basic',
      frequent: true,
      must: true,
      question: '쿠키와 세션은 어떻게 다른가요?',
      answer: `쿠키는 서버가 Set-Cookie로 맡긴 작은 데이터를 브라우저가 보관하다가, 같은 사이트로 요청할 때마다 자동으로 보내는 저장 수단입니다. 데이터가 클라이언트에 있습니다.

세션은 로그인 같은 상태를 서버 저장소에 두고, 클라이언트에는 그 기록을 찾을 세션 ID만 주는 방식입니다. 이 세션 ID를 보통 쿠키에 담아 보내므로, 쿠키는 그릇이고 세션은 그 그릇을 쓰는 인증 방식이라고 볼 수 있습니다.

세션은 정보가 서버에 있어 노출 위험이 적고 서버가 즉시 무효화할 수 있지만, 서버가 저장소를 관리해야 합니다.`,
      keywords: [
        '쿠키 = 브라우저 보관 + 자동 전송',
        '세션 = 서버 저장 + 세션 ID',
        '세션 ID를 쿠키에 담음',
        '즉시 무효화 가능',
      ],
      followUps: ['session-vs-jwt', 'cookie-attributes'],
      sources: [MDN_COOKIES],
    },
    {
      id: 'session-vs-jwt',
      level: 'basic',
      frequent: true,
      must: true,
      question: '세션 방식과 JWT 방식은 어떻게 다르고, 언제 무엇을 쓰나요?',
      answer: `세션은 상태를 서버 저장소에 두고 세션 ID로 찾습니다. 서버가 지우면 바로 로그아웃되지만, 서버를 여러 대로 늘리면 Redis 같은 공유 저장소가 필요합니다.

JWT는 사용자 정보와 만료 시각을 토큰에 담고 서명합니다. 서버는 저장소 조회 없이 서명과 만료만 확인하므로 확장이 쉽고, 다른 서비스도 공개키로 검증할 수 있습니다. 대신 발급한 토큰을 중간에 취소하기 어려워 수명을 짧게 하고 refresh 토큰으로 보완하며, 내용은 Base64일 뿐이라 민감 정보를 넣으면 안 됩니다.

하나의 웹 서비스에서 즉시 로그아웃이 중요하면 세션, 여러 서비스나 서버가 같은 인증을 확인해야 하면 JWT가 잘 맞습니다.`,
      keywords: [
        '세션: 서버 저장, 즉시 무효화, 공유 저장소 필요',
        'JWT: 무상태 검증, 확장 쉬움',
        'JWT 취소 어려움 → 짧은 수명 + refresh',
        'JWT 내용은 암호화 아님',
      ],
      followUps: ['jwt-revoke', 'session-scaling'],
      sources: [RFC_7519, MDN_COOKIES],
    },
    {
      id: 'cookie-attributes',
      level: 'basic',
      frequent: true,
      question: '쿠키의 HttpOnly, Secure, SameSite 속성은 각각 무엇을 막나요?',
      answer: `HttpOnly는 자바스크립트(document.cookie)로 쿠키를 읽지 못하게 해서, XSS로 끼어든 스크립트가 세션 쿠키를 훔쳐 가는 것을 막습니다.

Secure는 HTTPS 연결에서만 쿠키를 보내게 해서, 암호화되지 않은 통신에서 엿보이는 것을 막습니다.

SameSite는 다른 사이트에서 시작된 요청에 쿠키를 보낼지 정합니다. Strict는 아예 안 보내고, Lax는 링크로 이동하는 GET 같은 일부만 허용하며, None은 항상 보내되 Secure가 필요합니다. 다른 사이트가 내 브라우저로 몰래 요청을 보내는 CSRF를 막는 데 씁니다.`,
      keywords: [
        'HttpOnly → XSS 탈취 방지',
        'Secure → HTTPS에서만',
        'SameSite → CSRF 방지',
        'Strict / Lax / None',
      ],
      sources: [
        {
          title: 'MDN — Set-Cookie',
          url: 'https://developer.mozilla.org/ko/docs/Web/HTTP/Reference/Headers/Set-Cookie',
        },
        {
          title: 'RFC 6265 — HTTP State Management (쿠키)',
          url: 'https://www.rfc-editor.org/rfc/rfc6265',
        },
      ],
    },
    {
      id: 'token-storage',
      level: 'practical',
      frequent: true,
      must: true,
      question: '브라우저에서 토큰은 어디에 저장해야 하나요?',
      answer: `localStorage는 쓰기 쉽지만 자바스크립트로 읽을 수 있어, XSS가 하나라도 생기면 토큰이 그대로 털립니다.

HttpOnly 쿠키에 담으면 스크립트가 읽을 수 없어 XSS 탈취를 막을 수 있습니다. 대신 브라우저가 자동으로 보내므로 CSRF를 신경 써야 하고, SameSite와 필요하면 CSRF 토큰으로 막습니다.

가장 안전한 쪽은 토큰을 브라우저에 두지 않고 서버(BFF, 프론트용 중간 서버)에만 보관한 뒤, 브라우저와는 HttpOnly 세션 쿠키로만 연결하는 방식입니다. 결국 XSS와 CSRF 중 무엇을 어떻게 막을지의 선택이며, 어느 방식이든 XSS 자체를 막는 노력은 따로 필요합니다.`,
      keywords: [
        'localStorage → XSS에 취약',
        'HttpOnly 쿠키 → CSRF 대비(SameSite)',
        '서버에만 보관(BFF)',
        'XSS 방어는 별도로 필요',
      ],
      followUps: ['cookie-attributes'],
      sources: [MDN_COOKIES, RFC_9700],
    },
    {
      id: 'jwt-revoke',
      level: 'practical',
      question: 'JWT는 로그아웃이나 강제 만료를 어떻게 처리하나요?',
      answer: `JWT는 서버가 저장하지 않으므로, 서명과 만료가 유효하면 기본적으로 통과합니다. 그래서 몇 가지를 조합합니다.

첫째, access 토큰의 수명을 짧게 둬서 털려도 피해 시간을 줄입니다. 둘째, 로그아웃할 때 refresh 토큰을 서버에서 폐기해 더 이상 새 access 토큰을 받지 못하게 합니다(RFC 7009 토큰 폐기). 셋째, 즉시 막아야 하는 경우에는 폐기한 토큰 ID 목록(블랙리스트)을 Redis 같은 곳에 짧게 두고 확인합니다. 다만 이 방법은 결국 서버 조회가 생기므로 JWT의 장점이 줄어듭니다.`,
      keywords: [
        '짧은 access 수명',
        'refresh 토큰 서버 폐기',
        '블랙리스트(jti)',
        '즉시성과 무상태의 트레이드오프',
      ],
      followUps: ['refresh-rotation'],
      sources: [RFC_7519, RFC_9700],
    },
    {
      id: 'session-scaling',
      level: 'practical',
      question: '서버가 여러 대일 때 세션은 어떻게 관리하나요?',
      answer: `서버마다 메모리에 세션을 두면, 다음 요청이 다른 서버로 가는 순간 로그인이 풀립니다.

방법은 세 가지입니다. 같은 사용자를 항상 같은 서버로 보내는 스티키 세션은 간단하지만 그 서버가 죽으면 세션이 사라지고 부하가 고르게 나뉘지 않습니다. 세션을 서버끼리 복제하는 방법은 서버가 늘수록 복제 비용이 커집니다. 가장 흔한 방법은 Redis나 DB 같은 공유 저장소에 세션을 두는 것이고, 어느 서버가 받아도 같은 저장소를 봅니다. 또는 세션 대신 JWT로 무상태 인증을 하는 선택지도 있습니다.`,
      keywords: [
        '서버 메모리 세션의 문제',
        '스티키 세션',
        '세션 복제',
        '공유 저장소(Redis·DB)',
        'JWT로 무상태화',
      ],
      sources: [MDN_COOKIES],
    },
    {
      id: 'refresh-rotation',
      level: 'advanced',
      question: 'refresh 토큰 회전(rotation)과 재사용 감지는 무엇인가요?',
      answer: `refresh 토큰을 쓸 때마다 새 refresh 토큰을 발급하고 이전 것은 무효로 만드는 것이 회전입니다. refresh 토큰은 수명이 길어 탈취 피해가 크기 때문에, 한 번 쓰면 버리게 해서 피해 기간을 줄입니다.

회전을 하면 이미 쓴 토큰이 다시 들어오는 것을 감지할 수 있습니다. 정상 사용자와 탈취자 중 누군가가 옛 토큰을 쓰고 있다는 뜻이므로, 그 토큰에서 이어진 토큰 묶음 전체를 폐기해 양쪽 모두 다시 로그인하게 합니다. 네트워크 재시도처럼 정상적인 중복 요청을 탈취로 오인하지 않도록 아주 짧은 유예 시간을 두기도 합니다.`,
      keywords: [
        '쓸 때마다 새 토큰, 옛 토큰 무효',
        '재사용 = 탈취 신호',
        '토큰 묶음 전체 폐기',
        '짧은 유예 시간',
      ],
      sources: [RFC_9700],
    },
    {
      id: 'web-storage-compare',
      level: 'basic',
      frequent: true,
      question: '쿠키, localStorage, sessionStorage의 차이를 설명해 주세요.',
      answer: `가장 큰 차이는 서버로 저절로 가느냐입니다. 쿠키는 요청마다 브라우저가 붙여 보내고, 나머지 둘은 자바스크립트로 꺼내 써야 합니다.

수명도 다릅니다. 쿠키는 정한 만료까지, localStorage는 지울 때까지, sessionStorage는 탭을 닫을 때까지 남습니다. sessionStorage는 같은 사이트라도 탭마다 따로입니다.

크기는 쿠키가 하나에 약 4KB, 나머지는 약 5MB입니다. 로그인 증표처럼 훔쳐 가면 안 되는 값은 스크립트가 읽지 못하는 HttpOnly 쿠키에 두고, 화면 설정처럼 새어 나가도 괜찮은 값을 localStorage에 둡니다.`,
      keywords: [
        '쿠키는 요청마다 자동 전송',
        'localStorage는 지울 때까지',
        'sessionStorage는 탭마다',
        '4KB와 5MB',
        'HttpOnly',
      ],
      sources: [
        {
          title: 'MDN — Web Storage API',
          url: 'https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API',
        },
        {
          title: 'MDN — HTTP 쿠키',
          url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies',
        },
      ],
    },
    {
      id: 'site-vs-origin',
      level: 'practical',
      frequent: true,
      question:
        '화면은 smpark.dev, API는 api.smpark.dev입니다. CORS 설정이 필요한가요? SameSite=Lax 쿠키는 가나요?',
      answer: `CORS는 필요하고, 쿠키는 갑니다. 두 규칙이 보는 기준이 다르기 때문입니다.

CORS는 출처를 봅니다. 스킴, 도메인, 포트 가운데 하나라도 다르면 다른 출처라 응답 헤더로 허락해야 합니다.

SameSite는 사이트를 봅니다. 등록한 도메인이 smpark.dev로 같으니 같은 사이트이고, Lax 쿠키도 함께 갑니다. 다만 fetch에 credentials를 켜고, 서버는 정확한 출처와 Allow-Credentials를 돌려줘야 합니다.

vercel.app처럼 여럿이 나눠 쓰는 도메인은 예외입니다. 공개 접미사 목록에 있어서 하위 도메인끼리도 다른 사이트로 봅니다.`,
      keywords: [
        '출처: 스킴 + 도메인 + 포트',
        '사이트: 등록한 도메인',
        'credentials: include',
        '공개 접미사 목록',
      ],
      sources: [
        { title: 'MDN — Site', url: 'https://developer.mozilla.org/en-US/docs/Glossary/Site' },
        { title: 'Public Suffix List', url: 'https://publicsuffix.org/' },
      ],
    },
  ],
};
