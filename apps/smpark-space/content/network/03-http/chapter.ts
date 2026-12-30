import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const RFC_9110 = {
  title: 'RFC 9110 — HTTP Semantics',
  url: 'https://www.rfc-editor.org/rfc/rfc9110',
};
const MDN_METHODS = {
  title: 'MDN — HTTP 요청 메서드',
  url: 'https://developer.mozilla.org/ko/docs/Web/HTTP/Reference/Methods',
};
const MDN_STATUS = {
  title: 'MDN — HTTP 상태 코드',
  url: 'https://developer.mozilla.org/ko/docs/Web/HTTP/Reference/Status',
};

export const http: Chapter = {
  slug: 'http',
  order: 3,
  title: 'HTTP — 브라우저와 서버의 주문서',
  summary: '요청과 응답의 모양, 메서드, 멱등성, 상태 코드, 무상태',
  importance: 'core',
  goals: [
    'GET과 POST, PUT과 PATCH의 차이를 설명할 수 있습니다.',
    '멱등성이 무엇이고 왜 중요한지 말할 수 있습니다.',
    '401과 403처럼 헷갈리는 상태 코드를 구분할 수 있습니다.',
  ],
  minutes: 22,
  prerequisites: '1장 "웹 요청이 오가는 과정"을 읽으면 더 쉽습니다',
  Note,
  deep: {
    summary:
      '같은 주문이 두 번 들어가는 순간, 304가 아껴 주는 양, HTTP/2가 더 느렸던 실험까지 직접 재 봅니다.',
    minutes: 20,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'get-vs-post',
      level: 'basic',
      frequent: true,
      must: true,
      question: 'GET과 POST는 어떻게 다른가요?',
      answer: `GET은 데이터를 조회할 때 씁니다. 보낼 값은 주소 뒤 쿼리 스트링에 붙입니다. 서버 데이터를 바꾸지 않는 안전한 메서드이고, 여러 번 보내도 결과가 같은 멱등한 메서드라서 브라우저가 캐시하거나 다시 보내기 쉽습니다.

POST는 새로 만들거나 처리를 요청할 때 씁니다. 데이터는 본문에 싣고, 보낼 때마다 결과가 쌓일 수 있어 멱등하지 않습니다.

GET의 쿼리 스트링은 주소와 함께 기록에 남기 때문에 민감한 값을 넣으면 안 됩니다. 다만 POST 본문도 HTTPS가 아니면 그대로 보이므로, POST가 더 안전하다고 말하는 것은 틀린 설명입니다.`,
      keywords: [
        '조회 vs 생성·처리',
        '쿼리 스트링 vs 본문',
        '안전·멱등',
        '캐시',
        '보안은 HTTPS가 담당',
      ],
      followUps: ['idempotent', 'put-vs-patch'],
      sources: [MDN_METHODS, RFC_9110],
    },
    {
      id: 'status-classes',
      level: 'basic',
      question: 'HTTP 상태 코드는 어떻게 나뉘나요?',
      answer: `첫 자리로 종류를 나눕니다. 2xx는 성공, 3xx는 다른 곳으로 가라는 리다이렉트, 4xx는 요청을 보낸 클라이언트 쪽 문제, 5xx는 서버 쪽 문제입니다(1xx는 처리 중이라는 정보).

자주 쓰는 것으로는 200 성공, 201 생성됨, 204 내용 없음, 301·302 이동, 304 변경 없음, 400 잘못된 요청, 401 인증 필요, 403 권한 없음, 404 없음, 429 요청 과다, 500 서버 오류, 503 일시적으로 처리 불가가 있습니다.

4xx와 5xx를 구분하는 이유는 누가 고쳐야 하는지가 다르기 때문입니다. 4xx는 요청을 고쳐서 다시 보내야 하고, 5xx는 같은 요청을 나중에 다시 보내면 될 수도 있습니다.`,
      keywords: [
        '2xx 성공',
        '3xx 리다이렉트',
        '4xx 클라이언트 오류',
        '5xx 서버 오류',
        '누가 고쳐야 하나',
      ],
      followUps: ['401-vs-403'],
      sources: [MDN_STATUS, RFC_9110],
    },
    {
      id: 'stateless',
      level: 'basic',
      question: 'HTTP가 무상태(stateless)라는 건 무슨 뜻인가요?',
      answer: `서버가 이전 요청을 기억하지 않는다는 뜻입니다. 요청 하나하나가 처리에 필요한 정보를 모두 담아 와야 합니다.

이렇게 하면 서버는 손님별 대화 상태를 들고 있지 않아도 되고, 서버를 여러 대로 늘려도 어느 서버가 요청을 받든 똑같이 처리할 수 있어 확장하기 쉽습니다.

대신 로그인처럼 이어지는 상태가 필요하면 요청마다 쿠키, 세션 ID, 토큰 같은 증표를 함께 보내서 해결합니다.`,
      keywords: [
        '이전 요청을 기억하지 않음',
        '요청마다 필요한 정보 포함',
        '확장이 쉬움',
        '쿠키·세션·토큰으로 보완',
      ],
      sources: [RFC_9110],
    },
    {
      id: '401-vs-403',
      level: 'practical',
      frequent: true,
      question: '401과 403은 어떻게 다른가요?',
      answer: `401은 인증이 안 된 상태입니다. 서버가 요청한 사람이 누군지 모릅니다. 로그인을 안 했거나 토큰이 없거나 만료된 경우이고, 이름은 Unauthorized지만 실제 뜻은 인증 실패입니다. 응답에 WWW-Authenticate 헤더로 어떻게 인증해야 하는지 알려 줍니다.

403은 누군지는 알지만 그 일을 할 권한이 없는 상태, 즉 인가 실패입니다. 다시 로그인해도 결과는 같습니다.

그래서 클라이언트는 401을 받으면 로그인이나 토큰 재발급을 시도하고, 403을 받으면 권한이 없다고 안내합니다.`,
      keywords: [
        '401 = 인증 실패(누군지 모름)',
        '403 = 인가 실패(권한 없음)',
        'WWW-Authenticate',
        '대응이 다름',
      ],
      sources: [
        {
          title: 'MDN — 401 Unauthorized',
          url: 'https://developer.mozilla.org/ko/docs/Web/HTTP/Reference/Status/401',
        },
        {
          title: 'MDN — 403 Forbidden',
          url: 'https://developer.mozilla.org/ko/docs/Web/HTTP/Reference/Status/403',
        },
      ],
    },
    {
      id: 'idempotent',
      level: 'practical',
      frequent: true,
      question: '멱등성이란 무엇이고, 왜 중요한가요?',
      answer: `같은 요청을 한 번 보내든 여러 번 보내든 서버에 남는 결과가 같은 성질입니다. GET, PUT, DELETE는 멱등하고, POST는 멱등하지 않습니다. PATCH는 쓰는 방식에 따라 다릅니다.

중요한 이유는 재시도 때문입니다. 네트워크가 끊겨 응답을 못 받았을 때, 멱등한 요청은 그냥 다시 보내면 되지만 멱등하지 않은 요청을 다시 보내면 주문이나 결제가 두 번 될 수 있습니다.

그래서 결제 같은 POST는 버튼 중복 클릭을 막거나, 요청마다 고유 키를 붙여 서버가 같은 요청을 한 번만 처리하게 만드는 식으로 따로 대비합니다.`,
      keywords: [
        '여러 번 보내도 결과가 같음',
        'GET·PUT·DELETE 멱등, POST 아님',
        '재시도 판단',
        '중복 처리 방지(고유 키)',
      ],
      followUps: ['put-vs-patch'],
      sources: [
        { title: 'MDN — 멱등성', url: 'https://developer.mozilla.org/ko/docs/Glossary/Idempotent' },
        RFC_9110,
      ],
    },
    {
      id: 'put-vs-patch',
      level: 'practical',
      question: 'PUT과 PATCH는 어떻게 다른가요?',
      answer: `PUT은 대상을 보낸 내용으로 통째로 바꿉니다. 보내지 않은 칸은 비워지거나 기본값이 될 수 있어서, 보통 전체 내용을 다 보냅니다. 몇 번 보내도 같은 모습이 되므로 멱등합니다.

PATCH는 바꿀 부분만 보냅니다. 보내는 양은 적지만, "조회수 1 올리기"처럼 쓰면 보낼 때마다 결과가 달라지므로 멱등이 보장되지 않습니다.`,
      keywords: ['PUT = 전체 교체', 'PATCH = 부분 수정', 'PUT은 멱등', 'PATCH는 멱등 보장 안 됨'],
      sources: [MDN_METHODS],
    },
    {
      id: 'http-versions',
      level: 'advanced',
      question: 'HTTP/1.1, HTTP/2, HTTP/3는 무엇이 다른가요?',
      answer: `HTTP/1.1은 연결 하나에서 요청을 차례로 처리해서, 앞 응답이 늦으면 뒤 요청이 기다리는 HOL 블로킹이 있습니다. 그래서 브라우저는 연결을 여러 개 열어 병렬로 받습니다.

HTTP/2는 연결 하나에서 여러 요청을 잘게 쪼개 섞어 보내는 멀티플렉싱과 헤더 압축으로 이 문제를 줄였습니다. 하지만 아래의 TCP가 조각 하나를 잃으면 연결 전체가 멈추는 TCP 수준의 HOL 블로킹은 남습니다.

HTTP/3는 UDP 위의 QUIC을 써서 요청마다 독립적으로 흐르게 해 이 문제를 없앴고, 연결과 TLS 약속을 한 번에 처리해 첫 연결도 빠릅니다.`,
      keywords: [
        '1.1: 순서대로, HOL 블로킹',
        '2: 멀티플렉싱, 헤더 압축',
        '2의 한계: TCP 수준 HOL',
        '3: QUIC(UDP), 빠른 연결',
      ],
      sources: [
        {
          title: 'MDN — HTTP의 진화',
          url: 'https://developer.mozilla.org/ko/docs/Web/HTTP/Guides/Evolution_of_HTTP',
        },
        { title: 'RFC 9113 — HTTP/2', url: 'https://www.rfc-editor.org/rfc/rfc9113' },
        { title: 'RFC 9114 — HTTP/3', url: 'https://www.rfc-editor.org/rfc/rfc9114' },
      ],
    },
    {
      id: 'redirect-codes',
      level: 'practical',
      frequent: true,
      question: '301, 302와 307, 308은 어떻게 다른가요?',
      answer: `301과 308은 영구 이동, 302와 307은 임시 이동입니다. 두 쌍을 가르는 것은 메서드를 지키느냐입니다.

브라우저는 301이나 302를 받으면 POST를 GET으로 바꾸고 본문 없이 다시 보냅니다. 308과 307은 메서드와 본문을 그대로 지킵니다. 그래서 API 주소를 옮길 때는 308이나 307을 씁니다.

처리한 뒤 결과 화면으로 보낼 때는 303을 씁니다. 새로 고쳐도 POST가 되풀이되지 않습니다. 영구 이동은 브라우저가 오래 기억하므로, 잘못 걸면 되돌리기 어렵다는 점도 조심합니다.`,
      keywords: [
        '영구: 301, 308',
        '임시: 302, 307',
        '307·308은 메서드와 본문 유지',
        '303과 PRG 패턴',
        '301은 캐시된다',
      ],
      sources: [
        {
          title: 'RFC 9110 — Redirection 3xx',
          url: 'https://www.rfc-editor.org/rfc/rfc9110#section-15.4',
        },
        {
          title: 'MDN — HTTP 리다이렉트',
          url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Redirections',
        },
      ],
    },
    {
      id: 'http2-inside',
      level: 'advanced',
      question:
        'HTTP/2는 섞어 보낸 조각을 어떻게 구분하고, 브라우저는 HTTP/3를 쓸 수 있는지 어떻게 아나요?',
      answer: `HTTP/2는 요청마다 스트림 번호를 주고, 데이터를 프레임으로 잘라 번호를 적어 보냅니다. 받는 쪽은 같은 번호끼리 모읍니다. 헤더는 HPACK으로 이미 보낸 것을 번호로 대신해 줄입니다.

버전은 TLS 핸드셰이크의 ALPN에서 정합니다. HTTP/3는 UDP 위의 QUIC을 쓰므로, 먼저 받은 응답의 Alt-Svc 헤더나 DNS의 HTTPS 레코드로 알게 된 뒤 옮겨 갑니다.

QUIC은 연결을 IP가 아니라 연결 ID로 구분해서 네트워크가 바뀌어도 이어집니다. 0-RTT로 첫 패킷에 요청을 실을 수도 있지만 재전송 공격에 약해 안전한 요청에만 씁니다.`,
      keywords: ['스트림과 프레임', 'HPACK, QPACK', 'ALPN', 'Alt-Svc', '연결 ID, 0-RTT'],
      sources: [
        { title: 'RFC 9113 — HTTP/2', url: 'https://www.rfc-editor.org/rfc/rfc9113' },
        { title: 'RFC 9114 — HTTP/3', url: 'https://www.rfc-editor.org/rfc/rfc9114' },
        {
          title: '크롬 — HTTP/2 서버 푸시 지원 종료',
          url: 'https://developer.chrome.com/blog/removing-push',
        },
      ],
    },
  ],
};
