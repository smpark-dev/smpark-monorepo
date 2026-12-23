import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const ARCH = {
  title: 'Spring Security — Architecture',
  url: 'https://docs.spring.io/spring-security/reference/servlet/architecture.html',
};
const AUTHN = {
  title: 'Spring Security — 인증 구조',
  url: 'https://docs.spring.io/spring-security/reference/servlet/authentication/architecture.html',
};
const AUTHZ = {
  title: 'Spring Security — 요청 인가',
  url: 'https://docs.spring.io/spring-security/reference/servlet/authorization/authorize-http-requests.html',
};
const METHOD = {
  title: 'Spring Security — Method Security',
  url: 'https://docs.spring.io/spring-security/reference/servlet/authorization/method-security.html',
};
const CSRF = {
  title: 'Spring Security — CSRF',
  url: 'https://docs.spring.io/spring-security/reference/servlet/exploits/csrf.html',
};
const CORS = {
  title: 'Spring Security — CORS',
  url: 'https://docs.spring.io/spring-security/reference/servlet/integrations/cors.html',
};
const JWT = {
  title: 'Spring Security — Resource Server JWT',
  url: 'https://docs.spring.io/spring-security/reference/servlet/oauth2/resource-server/jwt.html',
};
const PASSWORD = {
  title: 'Spring Security — Password Storage',
  url: 'https://docs.spring.io/spring-security/reference/features/authentication/password-storage.html',
};

export const springSecurity: Chapter = {
  slug: 'spring-security',
  order: 11,
  title: '스프링 시큐리티 — 공항을 지나 비행기를 타기까지',
  summary:
    '필터 체인의 순서, 인증과 인가, SecurityContextHolder, 세션과 토큰, 401과 403이 갈리는 자리',
  importance: 'frequent',
  goals: [
    '요청이 시큐리티 필터를 지나는 순서와 각자의 일을 말할 수 있습니다.',
    '401과 403이 뜻밖에 나올 때 어느 필터가 막았는지 짚을 수 있습니다.',
    'CSRF 기능을 꺼도 되는 때와 안 되는 때를 가릴 수 있습니다.',
  ],
  minutes: 18,
  prerequisites: '7장(스프링 MVC의 요청 흐름), 4장(프록시와 @Transactional), 보안 4장(XSS와 CSRF)',
  Note,
  deep: {
    summary:
      '필터 15개를 지나는 요청을 기록하고, 설정마다 401과 403이 어떻게 달라지는지 하나씩 확인했습니다.',
    minutes: 10,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'security-flow',
      level: 'basic',
      frequent: true,
      question: '스프링 시큐리티는 어떻게 동작하나요?',
      answer: `서블릿 필터로 동작해 DispatcherServlet보다 앞에서 요청을 거릅니다. 톰캣에 등록된 DelegatingFilterProxy가 스프링 빈인 FilterChainProxy를 부르고, 주소에 맞는 SecurityFilterChain의 필터들이 차례로 돕니다.

앞쪽에서 저장된 인증 정보를 찾고 CSRF를 확인한 뒤, 로그인 필터가 신분을 확인해 SecurityContextHolder에 담습니다. 마지막의 AuthorizationFilter가 들어가도 되는지 보고, 거절되면 ExceptionTranslationFilter가 401이나 403으로 바꿉니다.`,
      keywords: [
        '서블릿 필터',
        'FilterChainProxy',
        'SecurityFilterChain',
        'SecurityContextHolder',
        'AuthorizationFilter',
      ],
      followUps: ['authentication-flow', 'post-403'],
      sources: [ARCH],
    },
    {
      id: 'authn-vs-authz',
      level: 'basic',
      frequent: true,
      question: '인증과 인가의 차이, 401과 403의 차이는 무엇인가요?',
      answer: `인증은 누구인지 확인하는 것이고, 인가는 그 사람이 이 일을 해도 되는지 확인하는 것입니다. 누구인지 모르면 401을, 누구인지는 알지만 권한이 없으면 403을 줍니다. 화면은 401이면 로그인으로 보내고 403이면 권한이 없다고 알립니다.

역할만으로는 모자랍니다. 일반 회원이 주문 조회를 할 수 있어도 남의 주문은 보면 안 되므로, 서비스에서 데이터의 주인인지 함께 확인합니다.`,
      keywords: ['누구인가', '해도 되는가', '401 로그인 필요', '403 권한 없음', '주인 확인'],
      sources: [AUTHN, AUTHZ, METHOD],
    },
    {
      id: 'authentication-flow',
      level: 'practical',
      question: '아이디와 비밀번호로 로그인할 때 내부에서 무슨 일이 일어나나요?',
      answer: `로그인 필터가 요청에서 값을 꺼내 아직 확인되지 않은 Authentication을 만들고 AuthenticationManager에 넘깁니다. 관리자는 알맞은 AuthenticationProvider에 맡기고, 제공자는 UserDetailsService로 회원을 찾은 뒤 PasswordEncoder로 저장된 해시와 견줍니다.

맞으면 권한이 채워진 Authentication을 SecurityContextHolder에 담습니다. 세션을 쓰면 세션에도 저장하고 세션 번호를 새로 바꿔 세션 고정 공격을 막습니다. 우리가 주로 만드는 것은 UserDetailsService와 PasswordEncoder입니다.`,
      keywords: [
        'AuthenticationManager',
        'AuthenticationProvider',
        'UserDetailsService',
        'PasswordEncoder',
        '세션 번호 교체',
      ],
      followUps: ['password-encoder'],
      sources: [AUTHN, PASSWORD],
    },
    {
      id: 'disable-csrf',
      level: 'practical',
      frequent: true,
      question: 'REST API에서 csrf를 꺼도 되나요?',
      answer: `REST인지가 아니라 로그인을 무엇으로 확인하는지에 달렸습니다. Authorization 헤더의 토큰으로만 확인하면 브라우저가 저절로 붙이지 않으므로 꺼도 됩니다. 세션이나 토큰을 쿠키로 보내면 저절로 붙으니 켜 두어야 합니다.

화면이 따로 있는 앱이라면 토큰을 자바스크립트가 읽을 수 있는 쿠키로 내려 주고, 바꾸는 요청마다 헤더에 담아 보내게 합니다. SameSite 쿠키를 함께 쓰되 하위 도메인은 막지 못한다는 점을 생각합니다. 화면용과 외부 API용을 한 서버가 맡으면 SecurityFilterChain을 나눠 각각 정합니다.`,
      keywords: ['쿠키인지 헤더인지', '저절로 붙는가', '쿠키 → 헤더로 토큰', '체인 나누기'],
      followUps: ['post-403'],
      sources: [CSRF],
    },
    {
      id: 'post-403',
      level: 'practical',
      question: 'GET은 되는데 POST만 403이 납니다. 무엇을 의심하나요?',
      answer: `CSRF 토큰이 없는 것을 먼저 봅니다. CsrfFilter가 로그인 필터보다 앞에 있어, 로그인하지 않은 POST도 여기서 403으로 끝납니다. 다만 오류 화면인 /error까지 로그인을 요구하면 302나 401로 덮여 보일 수 있습니다. 시큐리티 로그를 TRACE로 올리면 어느 필터가 왜 거절했는지 보입니다.

GET도 403이면 CSRF가 아닙니다. 로그인 방식을 켜지 않고 직접 만든 필터만 넣으면 로그인하지 않은 요청에 403으로 답하는 것이 기본이라 그렇습니다. AuthenticationEntryPoint를 401로 정해 줍니다.

토큰 문제가 아니면 권한을 봅니다. hasRole은 ROLE_을 붙여 찾으므로 DB에 ADMIN으로만 저장했으면 맞지 않습니다. 규칙은 위에서부터 처음 맞는 것만 쓰니 넓은 규칙이 위에 있는지도 확인합니다.`,
      keywords: ['CsrfFilter가 앞', '401이 아니라 403', 'TRACE 로그', 'ROLE_ 접두사', '규칙 순서'],
      sources: [CSRF, ARCH, AUTHZ, CORS],
    },
    {
      id: 'custom-filter',
      level: 'advanced',
      question: '직접 만든 인증 필터를 넣을 때 조심할 점은 무엇인가요?',
      answer: `먼저 리소스 서버 기능으로 되는지 봅니다. JWT의 서명, 만료, 발급자 확인과 키 가져오기를 해 주므로 직접 짜며 빠뜨릴 일이 줄어듭니다.

직접 만든다면 OncePerRequestFilter를 상속하고 addFilterBefore로 자리를 정합니다. Filter를 빈으로 등록하면 스프링 부트가 톰캣에도 등록해 시큐리티 체인 밖에서 한 번 더 돌 수 있으니, 빈으로 두지 않거나 FilterRegistrationBean으로 끕니다. 토큰이 없으면 막지 말고 넘겨 인가 단계에서 정하게 합니다. 필터의 예외는 @ControllerAdvice가 받지 못하므로 AuthenticationEntryPoint로 응답을 맞춥니다.`,
      keywords: [
        '리소스 서버 먼저',
        'OncePerRequestFilter',
        '이중 등록',
        '토큰 없으면 통과',
        'EntryPoint',
      ],
      sources: [ARCH, JWT],
    },
    {
      id: 'password-encoder',
      level: 'advanced',
      question: '비밀번호 저장 방식을 더 강한 것으로 바꾸려면 어떻게 하나요?',
      answer: `저장된 값은 해시라 되돌릴 수 없어 한꺼번에 바꿀 수 없습니다. DelegatingPasswordEncoder는 해시 앞에 {bcrypt}처럼 방식을 적어 두고 그것을 보고 견주므로, 옛 방식과 새 방식이 함께 있을 수 있습니다.

새로 저장하는 것은 새 방식으로 하고, 옛 회원은 로그인에 성공한 순간 원래 비밀번호를 알 수 있으니 그때 새 방식으로 다시 저장합니다. UserDetailsPasswordService를 두면 시큐리티가 이때 불러 줍니다. 오래 로그인하지 않은 계정은 비밀번호 재설정을 거치게 합니다.`,
      keywords: [
        '해시는 못 되돌림',
        '{bcrypt} 접두사',
        '로그인할 때 교체',
        'UserDetailsPasswordService',
        '휴면 계정은 재설정',
      ],
      sources: [PASSWORD],
    },
  ],
};
