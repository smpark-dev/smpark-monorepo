import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const RFC6749 = {
  title: 'RFC 6749 — The OAuth 2.0 Authorization Framework',
  url: 'https://www.rfc-editor.org/rfc/rfc6749',
};
const RFC7636 = { title: 'RFC 7636 — PKCE', url: 'https://www.rfc-editor.org/rfc/rfc7636' };
const RFC9700 = {
  title: 'RFC 9700 — OAuth 2.0 Security Best Current Practice',
  url: 'https://www.rfc-editor.org/rfc/rfc9700',
};
const OIDC_CORE = {
  title: 'OpenID Connect Core 1.0',
  url: 'https://openid.net/specs/openid-connect-core-1_0.html',
};
const RFC7517 = {
  title: 'RFC 7517 — JSON Web Key (JWK)',
  url: 'https://www.rfc-editor.org/rfc/rfc7517',
};
const OAUTH_NET = { title: 'oauth.net — OAuth 2.0', url: 'https://oauth.net/2/' };

export const oauthOidc: Chapter = {
  slug: 'oauth-oidc',
  order: 4,
  title: 'OAuth 2.0과 OIDC — 청소 업체에 집을 맡길 때',
  summary:
    '비밀번호 대신 권한을 빌려주는 OAuth, 인가 코드 흐름과 state, PKCE, 로그인을 위한 OIDC와 ID 토큰, BFF',
  importance: 'core',
  goals: [
    'OAuth 2.0 인가 코드 흐름을 단계별로 설명할 수 있습니다.',
    'PKCE가 무엇을 막는지 말할 수 있습니다.',
    'OAuth와 OIDC, access 토큰과 ID 토큰의 차이를 표로 말할 수 있습니다.',
  ],
  minutes: 20,
  prerequisites: '네트워크 5장(쿠키, 세션, 토큰), 네트워크 8장(CORS와 브라우저 보안)',
  Note,
  deep: {
    summary:
      '인가 서버를 띄워 로그인 한 번에 오가는 주소와 답을 그대로 보고, 교환권과 재발급권을 일부러 잘못 써 봅니다.',
    minutes: 14,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'oauth-what',
      level: 'basic',
      frequent: true,
      must: true,
      question: 'OAuth 2.0이란 무엇이고, 왜 필요한가요?',
      answer: `OAuth 2.0은 사용자가 자신의 비밀번호를 제3의 애플리케이션에 넘기지 않고, 정해진 범위의 권한만 그 애플리케이션에 위임할 수 있게 하는 인가 프레임워크입니다. 사용자는 인가 서버에서 직접 로그인하고 동의하며, 애플리케이션은 그 결과로 access 토큰을 받아 자원 서버의 API를 호출합니다.

비밀번호를 직접 넘기면 애플리케이션이 계정 전체 권한을 갖게 되고, 그 애플리케이션이 유출되면 계정 전체가 위험해지며, 권한을 일부만 회수하기도 어렵습니다. OAuth는 scope로 권한 범위를 제한하고, 토큰에 만료를 두며, 사용자가 특정 애플리케이션의 권한만 따로 철회할 수 있게 해 이 문제를 해결합니다.`,
      keywords: [
        '비밀번호 없이 권한 위임',
        '인가 프레임워크',
        '자원 소유자·클라이언트·인가 서버·자원 서버',
        'access 토큰',
        'scope로 범위 제한',
        '개별 철회',
      ],
      followUps: ['auth-code-flow', 'oauth-vs-oidc'],
      sources: [RFC6749, OAUTH_NET],
    },
    {
      id: 'auth-code-flow',
      level: 'basic',
      frequent: true,
      must: true,
      question:
        '인가 코드 흐름(Authorization Code Grant)을 설명해 주세요. 왜 토큰을 바로 주지 않고 코드를 거치나요?',
      answer: `클라이언트는 사용자를 인가 서버로 리다이렉트하며 client_id, redirect_uri, scope, state 등을 전달합니다. 사용자가 인가 서버에서 로그인하고 동의하면, 인가 서버는 일회용 인가 코드를 붙여 redirect_uri로 돌려보냅니다. 클라이언트 서버는 이 코드를 자신의 인증 정보와 함께 인가 서버의 토큰 엔드포인트로 직접 보내 access 토큰(필요하면 refresh 토큰)을 받고, 그 토큰으로 API를 호출합니다.

코드를 거치는 이유는 브라우저 주소창과 리다이렉트 경로가 기록, 로그, 리퍼러 등으로 노출되기 쉽기 때문입니다. 그곳에는 짧게 만료되고 한 번만 쓸 수 있는 코드만 보내고, 실제 토큰은 서버끼리의 백채널로 클라이언트 인증을 거쳐 교환해 유출 위험을 줄입니다. 돌아올 때 state가 보낸 값과 같은지 확인해 CSRF도 막습니다.`,
      keywords: [
        '리다이렉트로 인가 요청',
        '로그인·동의 후 코드 전달',
        '백채널로 코드 → 토큰 교환',
        '클라이언트 인증',
        '주소창 노출 위험',
        'state로 CSRF 방지',
      ],
      followUps: ['pkce'],
      sources: [RFC6749, RFC9700],
    },
    {
      id: 'pkce',
      level: 'practical',
      frequent: true,
      question: 'PKCE는 무엇이고 어떤 공격을 막나요?',
      answer: `PKCE는 인가 코드 가로채기 공격을 막는 확장입니다. 모바일 앱이나 브라우저 앱처럼 client secret을 안전하게 보관할 수 없는 공개 클라이언트는, 코드가 악성 앱이나 리다이렉트 과정에서 탈취되면 공격자가 그 코드로 토큰을 받을 수 있습니다.

PKCE를 쓰면 클라이언트는 요청마다 무작위 code_verifier를 만들고, 그 SHA-256 해시인 code_challenge를 인가 요청에 함께 보냅니다. 코드를 토큰으로 교환할 때는 원본 code_verifier를 보내고, 인가 서버는 이를 해시해 처음 받은 challenge와 일치할 때만 토큰을 발급합니다. 공격자는 verifier를 모르므로 코드를 가로채도 쓸 수 없습니다. 현재 보안 권고는 기밀 클라이언트를 포함한 모든 클라이언트에 PKCE를 쓰도록 권장합니다.`,
      keywords: [
        '인가 코드 가로채기 방지',
        '공개 클라이언트(secret 보관 불가)',
        'code_verifier → code_challenge(S256)',
        '교환 시 원본 검증',
        '모든 클라이언트에 권장(RFC 9700)',
      ],
      sources: [RFC7636, RFC9700],
    },
    {
      id: 'oauth-vs-oidc',
      level: 'basic',
      frequent: true,
      question:
        'OAuth 2.0과 OpenID Connect(OIDC)의 차이는? access 토큰과 ID 토큰은 어떻게 다른가요?',
      answer: `OAuth 2.0은 클라이언트가 사용자 대신 API에 접근할 권한을 위임받는 인가 프레임워크이고, 사용자가 누구인지 알려 주는 표준 방법은 정의하지 않습니다. OIDC는 OAuth 2.0 위에 인증 계층을 더한 표준으로, scope에 openid를 요청하면 토큰 응답에 ID 토큰을 함께 주고, 사용자 정보 엔드포인트와 표준 클레임을 정의합니다.

access 토큰은 자원 서버가 받아 API 호출 권한을 확인하는 용도이며 형식이 정해져 있지 않습니다. ID 토큰은 클라이언트가 받아 로그인한 사용자를 확인하는 용도의 서명된 JWT로, 발급자(iss), 대상 클라이언트(aud), 사용자 식별자(sub), 만료(exp), nonce 등을 담습니다. 그래서 ID 토큰을 API 호출에 쓰거나, access 토큰으로 로그인 사용자를 판단하는 것은 잘못된 사용입니다.`,
      keywords: [
        'OAuth = 인가(권한 위임)',
        'OIDC = 인증 계층 추가',
        'openid scope → ID 토큰',
        'access 토큰 = 자원 서버용',
        'ID 토큰 = 클라이언트용 서명 JWT',
        'iss·aud·sub·exp·nonce',
      ],
      followUps: ['validate-id-token'],
      sources: [OIDC_CORE, RFC6749],
    },
    {
      id: 'validate-id-token',
      level: 'practical',
      question: 'ID 토큰이나 JWT access 토큰을 받으면 무엇을 검증해야 하나요?',
      answer: `먼저 서명을 검증합니다. 토큰 헤더의 kid로 발급자의 JWKS에서 해당 공개 키를 찾아 서명을 확인하고, 허용한 알고리즘만 받아들이며 none 같은 알고리즘은 거부합니다. 공개 키는 캐시하되 kid가 없으면 다시 받아 키 교체에 대응합니다.

그다음 클레임을 확인합니다. iss가 신뢰하는 발급자인지, aud가 자신(클라이언트 또는 이 API)인지, exp가 지나지 않았는지, 필요하면 nbf와 iat를 확인합니다. ID 토큰이라면 인가 요청 때 보낸 nonce와 같은지 확인해 재전송 공격을 막고, access 토큰이라면 요청에 필요한 scope나 권한이 들어 있는지 확인합니다. 이 검증은 직접 구현하기보다 검증된 라이브러리를 쓰는 것이 안전합니다.`,
      keywords: [
        '서명 검증(JWKS·kid)',
        '허용 알고리즘만',
        'iss·aud·exp 확인',
        'ID 토큰 = nonce',
        'access 토큰 = scope',
        '검증된 라이브러리',
      ],
      sources: [OIDC_CORE, RFC7517],
    },
    {
      id: 'spa-token-storage',
      level: 'advanced',
      question: 'SPA에서 OAuth 토큰을 안전하게 다루려면 어떻게 하나요?',
      answer: `브라우저 앱이 access 토큰이나 refresh 토큰을 localStorage나 자바스크립트 메모리에 두면, XSS가 한 번만 발생해도 공격자가 토큰을 빼내 다른 곳에서 사용할 수 있습니다.

그래서 BFF(Backend for Frontend) 패턴이 권장됩니다. 같은 사이트의 서버가 기밀 클라이언트로서 인가 코드 흐름과 PKCE를 수행하고 토큰을 서버 쪽에 보관하며, 브라우저에는 HttpOnly, Secure, SameSite 속성의 세션 쿠키만 발급합니다. 브라우저의 API 요청은 BFF를 거쳐 토큰이 붙어 전달되므로 자바스크립트가 토큰에 접근할 수 없습니다. 이와 함께 access 토큰은 짧게 유지하고, refresh 토큰은 사용할 때마다 새로 발급하고 이전 것을 무효화하는 회전을 적용해 탈취된 토큰의 재사용을 감지합니다. 쿠키를 쓰므로 CSRF 대비도 함께 합니다.`,
      keywords: [
        'localStorage = XSS에 취약',
        'BFF가 토큰을 서버에 보관',
        'HttpOnly·Secure·SameSite 쿠키',
        '짧은 access 토큰',
        'refresh 토큰 회전',
        'CSRF 대비',
      ],
      sources: [RFC9700],
    },
  ],
};
