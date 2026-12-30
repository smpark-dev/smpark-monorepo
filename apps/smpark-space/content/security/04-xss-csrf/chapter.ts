import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const XSS = {
  title: 'OWASP Cheat Sheet — XSS Prevention',
  url: 'https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html',
};
const DOM_XSS = {
  title: 'OWASP Cheat Sheet — DOM based XSS Prevention',
  url: 'https://cheatsheetseries.owasp.org/cheatsheets/DOM_based_XSS_Prevention_Cheat_Sheet.html',
};
const CSRF = {
  title: 'OWASP Cheat Sheet — CSRF Prevention',
  url: 'https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html',
};
const MDN_XSS = {
  title: 'MDN — Cross-site scripting (XSS)',
  url: 'https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/XSS',
};
const MDN_CSRF = {
  title: 'MDN — Cross-site request forgery (CSRF)',
  url: 'https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/CSRF',
};
const COOKIE = {
  title: 'MDN — Set-Cookie',
  url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie',
};
const SITE = {
  title: 'MDN — Site',
  url: 'https://developer.mozilla.org/en-US/docs/Glossary/Site',
};
const FETCH_SITE = {
  title: 'MDN — Sec-Fetch-Site',
  url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Sec-Fetch-Site',
};

export const xssCsrf: Chapter = {
  slug: 'xss-csrf',
  order: 4,
  title: 'XSS와 CSRF — 시키는 대로 하는 신입 사원',
  summary:
    'XSS의 세 종류와 자리마다 다른 방어, HttpOnly의 한계, CSRF의 조건, SameSite와 CSRF 토큰, JWT와의 관계',
  importance: 'core',
  goals: [
    'XSS의 세 종류를 구분하고 자리에 맞는 방어를 고를 수 있습니다.',
    'SameSite만으로 부족한 경우를 설명할 수 있습니다.',
    'JWT와 쿠키가 XSS, CSRF에 각각 어떻게 약한지 견줄 수 있습니다.',
  ],
  minutes: 17,
  prerequisites: '네트워크 8장(CORS와 브라우저 보안), 네트워크 5장(쿠키, 세션, 토큰)',
  Note,
  deep: {
    summary:
      '연습용 은행과 공격자 사이트를 띄워, 스크립트가 도는지와 쿠키가 따라가는지 확인합니다.',
    minutes: 14,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'xss-types',
      level: 'basic',
      frequent: true,
      must: true,
      question: 'XSS란 무엇이고, 어떤 종류가 있나요?',
      answer: `공격자의 스크립트가 우리 사이트의 화면에 섞여, 방문자의 브라우저에서 우리 사이트의 권한으로 실행되는 공격입니다. 화면의 정보를 읽거나 로그인한 사용자로 요청을 보낼 수 있습니다.

저장형은 댓글처럼 서버에 저장되어 그 화면을 연 모두가 당합니다. 반사형은 주소에 담긴 값이 응답에 그대로 되돌아와, 링크를 누른 사람이 당합니다. DOM 기반은 서버를 거치지 않고 브라우저의 코드가 주소 같은 값을 innerHTML 등에 넣어 생기며, 서버 로그에 남지 않을 수 있습니다.`,
      keywords: ['우리 사이트 권한으로 실행', '저장형', '반사형', 'DOM 기반'],
      followUps: ['xss-defense', 'httponly-limit'],
      sources: [XSS, MDN_XSS],
    },
    {
      id: 'csrf-conditions',
      level: 'basic',
      frequent: true,
      must: true,
      question: 'CSRF는 어떤 조건에서 일어나나요?',
      answer: `다른 사이트가 사용자의 브라우저를 시켜 우리 서버로 요청을 보내는 공격입니다. 로그인을 쿠키처럼 브라우저가 저절로 붙이는 것으로 확인하고, 요청에 공격자가 모르는 값이 없을 때 일어납니다.

공격자는 응답을 읽지 못하므로 송금이나 이메일 변경처럼 무엇을 바꾸는 요청을 노립니다. SameSite 쿠키로 다른 사이트의 요청에서 쿠키를 빼거나, CSRF 토큰으로 모르는 값을 요구하면 조건이 깨집니다. GET으로 데이터를 바꾸지 않는 것이 바탕입니다.`,
      keywords: [
        '저절로 붙는 인증 정보',
        '모르는 값이 없음',
        '응답은 못 읽음',
        '바꾸는 요청',
        'GET으로 변경 금지',
      ],
      followUps: ['samesite-limit', 'jwt-csrf'],
      sources: [CSRF, MDN_CSRF],
    },
    {
      id: 'xss-defense',
      level: 'practical',
      frequent: true,
      question: 'React를 쓰면 XSS는 걱정하지 않아도 되나요?',
      answer: `중괄호로 넣은 값은 저절로 이스케이프되어 글자로만 나오므로 대부분 안전합니다. 하지만 dangerouslySetInnerHTML이나 ref로 innerHTML에 넣으면 그대로 실행됩니다. 이런 곳은 DOMPurify로 정화하고 컴포넌트 하나로 모읍니다.

사용자가 적은 주소를 href에 넣는 것도 확인합니다. React 19는 javascript: 주소를 막지만 이전 버전은 경고만 합니다. https로 시작하는지 직접 검사합니다. 서버에서 HTML에 데이터를 스크립트로 심을 때는 여는 꺾쇠를 바꿔 넣습니다. 마지막으로 CSP를 두어 빠뜨린 곳이 있어도 실행되지 않게 합니다.`,
      keywords: [
        '자동 이스케이프',
        'dangerouslySetInnerHTML',
        'DOMPurify',
        'href 주소 검사',
        'CSP',
      ],
      sources: [XSS, DOM_XSS],
    },
    {
      id: 'httponly-limit',
      level: 'practical',
      question: '세션 쿠키에 HttpOnly를 붙이면 XSS를 막을 수 있나요?',
      answer: `XSS 자체는 막지 못하고, 쿠키를 훔쳐 가는 것만 막습니다. 끼어든 스크립트가 fetch로 요청을 보내면 브라우저가 쿠키를 붙여 주므로, 로그인한 사용자로 행동하는 것은 여전히 가능합니다.

그래도 뜻이 있습니다. 쿠키를 빼앗기면 공격자가 자기 컴퓨터에서 오래 쓸 수 있지만, 못 빼앗으면 그 화면이 열려 있는 동안으로 피해가 줄어듭니다. 이스케이프와 CSP로 실행을 막고, 큰일을 할 때는 비밀번호나 인증 번호를 다시 물어 스크립트가 대신할 수 없게 합니다.`,
      keywords: ['읽기만 막음', '요청에는 붙음', '피해 기간 감소', '다시 인증'],
      followUps: ['xss-breaks-csrf'],
      sources: [COOKIE, XSS],
    },
    {
      id: 'samesite-limit',
      level: 'practical',
      frequent: true,
      question: 'SameSite 쿠키가 있으면 CSRF 토큰은 필요 없나요?',
      answer: `Lax 이상이면 다른 사이트의 폼 POST에는 쿠키가 붙지 않아 대부분의 CSRF가 막힙니다. 하지만 SameSite가 보는 사이트는 등록된 도메인이라, 하위 도메인끼리는 같은 사이트입니다. 하위 도메인 하나가 뚫리거나 남에게 내준 곳이 있으면 Strict 쿠키까지 붙어 옵니다. Lax는 링크로 들어오는 GET에는 붙으므로 GET으로 데이터를 바꾸면 뚫립니다.

그래서 토큰이나 Origin 확인을 함께 둡니다. 브라우저 기본값에 기대지 않고 SameSite를 직접 적고, 쿠키 이름에 __Host- 접두사를 써 하위 도메인이 덮어쓰지 못하게 합니다.`,
      keywords: [
        '사이트 ≠ 출처',
        '하위 도메인은 통과',
        'Lax의 GET',
        '토큰·Origin 함께',
        '__Host- 접두사',
      ],
      sources: [CSRF, SITE, COOKIE, FETCH_SITE],
    },
    {
      id: 'jwt-csrf',
      level: 'advanced',
      frequent: true,
      question: 'JWT를 쓰면 CSRF를 걱정하지 않아도 되나요?',
      answer: `JWT인지가 아니라 어떻게 보내는지에 달렸습니다. Authorization 헤더로 보내면 브라우저가 저절로 붙이지 않고, 다른 사이트의 스크립트가 붙이려 해도 프리플라이트에서 막히므로 CSRF가 없습니다. 같은 JWT를 쿠키로 보내면 저절로 붙어 CSRF를 막아야 합니다.

대신 헤더에 붙이려면 자바스크립트가 토큰을 읽을 수 있어야 해서 XSS에 토큰을 빼앗길 수 있습니다. HttpOnly 쿠키는 반대입니다. CSRF는 SameSite와 토큰으로 분명히 막을 수 있으므로, 브라우저 서비스에서는 HttpOnly 쿠키에 CSRF 방어를 더하는 쪽을 권하는 일이 많습니다.`,
      keywords: [
        '보내는 방법이 기준',
        '헤더는 저절로 안 붙음',
        '쿠키면 CSRF 있음',
        '헤더 방식은 XSS에 약함',
      ],
      sources: [CSRF, MDN_CSRF],
    },
    {
      id: 'xss-breaks-csrf',
      level: 'advanced',
      question: 'XSS가 있으면 CSRF 토큰은 어떻게 되나요?',
      answer: `소용없어집니다. 끼어든 스크립트는 우리 출처 안에서 돌아 화면이나 응답에서 토큰을 읽어 함께 보낼 수 있고, SameSite 쿠키도 붙으며 Origin도 우리 주소입니다. CSRF 방어는 우리 화면을 믿을 수 있다는 것에 기대기 때문입니다.

그래서 XSS를 먼저 막아야 합니다. 뚫린 뒤에도 남는 방어는 비밀번호 재확인이나 다른 기기의 승인처럼 스크립트가 대신할 수 없는 것입니다. 이미 일어났다면 저장된 코드를 지우고, 그 화면을 연 사용자의 세션을 끊고, 바뀐 정보를 살핍니다.`,
      keywords: ['같은 출처에서 실행', '토큰을 읽음', 'SameSite·Origin 통과', 'XSS 먼저', '재인증'],
      sources: [CSRF, XSS],
    },
  ],
};
