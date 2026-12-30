import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const RFC_6455 = { title: 'RFC 6455 — WebSocket', url: 'https://www.rfc-editor.org/rfc/rfc6455' };
const SSE_SPEC = {
  title: 'HTML 표준 — Server-sent events',
  url: 'https://html.spec.whatwg.org/multipage/server-sent-events.html',
};
const RFC_6202 = {
  title: 'RFC 6202 — 롱 폴링과 스트리밍',
  url: 'https://www.rfc-editor.org/rfc/rfc6202',
};

export const realtime: Chapter = {
  slug: 'realtime',
  order: 10,
  title: '실시간 통신 — 폴링·롱 폴링·SSE·웹소켓·스트리밍',
  summary: '물어봐야 답하는 HTTP에서 서버 소식을 바로 받는 네 가지 방법',
  importance: 'frequent',
  goals: [
    '폴링, 롱 폴링, SSE, 웹소켓의 차이를 표로 설명할 수 있습니다.',
    '웹소켓이 HTTP에서 어떻게 연결을 바꾸는지 말할 수 있습니다.',
    '만들려는 기능에 맞는 방식을 이유와 함께 고를 수 있습니다.',
  ],
  minutes: 17,
  prerequisites: '3장(HTTP)을 읽으면 더 쉽습니다',
  Note,
  deep: {
    summary: '네 방법의 지연과 무게를 재고, 웹소켓의 바이트와 프록시 뒤에서 생기는 문제를 봅니다.',
    minutes: 14,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'realtime-compare',
      level: 'basic',
      frequent: true,
      must: true,
      question: '폴링, 롱 폴링, SSE, 웹소켓은 어떻게 다른가요?',
      answer: `폴링은 클라이언트가 일정 간격으로 새 데이터를 묻는 방식이라 단순하지만, 대부분의 요청이 빈 응답이라 낭비가 크고 간격만큼 늦게 알게 됩니다.

롱 폴링은 서버가 새 데이터가 생길 때까지 응답을 미뤘다가 보내고, 클라이언트는 받자마자 다시 요청합니다. 빈 응답이 줄고 지연도 짧지만 메시지마다 새 요청이 필요합니다.

SSE는 HTTP 응답 하나를 끝내지 않고 열어 둔 채 서버가 클라이언트로 계속 보내는 단방향 방식이고, 자동 재연결을 지원합니다. 웹소켓은 HTTP Upgrade로 연결을 바꾼 뒤 양방향으로 메시지를 주고받는 방식입니다.`,
      keywords: [
        '폴링: 주기 요청, 낭비·지연',
        '롱 폴링: 응답 보류',
        'SSE: 서버 → 클라이언트 단방향, 자동 재연결',
        '웹소켓: 양방향',
      ],
      followUps: ['websocket-handshake', 'sse-vs-websocket'],
      sources: [RFC_6202, RFC_6455, SSE_SPEC],
    },
    {
      id: 'websocket-handshake',
      level: 'basic',
      frequent: true,
      question: '웹소켓은 어떻게 연결되나요?',
      answer: `클라이언트가 일반 HTTP GET 요청에 Upgrade: websocket과 Connection: Upgrade 헤더, 무작위 키(Sec-WebSocket-Key)를 담아 보냅니다. 서버가 동의하면 101 Switching Protocols와 그 키로 계산한 확인 값(Sec-WebSocket-Accept)을 돌려줍니다.

그 뒤로 같은 TCP 연결은 HTTP가 아니라 웹소켓 프레임을 주고받는 통로가 됩니다. 양쪽이 동시에 보낼 수 있고, 메시지마다 HTTP 헤더가 없어 가볍습니다. 주소는 ws://, TLS를 쓰면 wss://입니다.`,
      keywords: [
        'HTTP GET + Upgrade 헤더',
        '101 Switching Protocols',
        'Sec-WebSocket-Key/Accept',
        '같은 TCP 연결 재사용',
        'ws:// / wss://',
      ],
      sources: [RFC_6455],
    },
    {
      id: 'chat-choice',
      level: 'basic',
      question: '채팅 기능을 만든다면 어떤 방식을 쓰겠나요?',
      answer: `여러 사람이 자주, 빠르게 메시지를 주고받으므로 양방향 통신인 웹소켓을 쓰겠습니다. 보낼 때마다 HTTP 요청을 새로 만들지 않아 지연과 부담이 적습니다.

다만 끊김에 대비해 하트비트로 연결을 확인하고, 끊기면 간격을 늘려 가며 재연결하며, 재연결 후 놓친 메시지를 가져오는 처리가 필요합니다. 서버를 여러 대로 늘릴 때는 Redis Pub/Sub 같은 중계로 다른 서버에 붙은 사용자에게도 메시지가 가게 합니다. 읽음 표시처럼 단순한 알림만 필요하면 SSE도 후보가 됩니다.`,
      keywords: [
        '양방향·잦은 메시지 → 웹소켓',
        '하트비트·재연결(백오프)',
        '놓친 메시지 동기화',
        '여러 서버면 Pub/Sub 중계',
      ],
      sources: [RFC_6455],
    },
    {
      id: 'sse-vs-websocket',
      level: 'practical',
      question: 'SSE와 웹소켓 중 무엇을 고르나요?',
      answer: `서버에서 클라이언트로만 보내면 충분한 경우(알림, 진행률, AI 답변 출력)는 SSE가 낫습니다. 평범한 HTTP라 프록시·로드밸런서·인증 방식을 그대로 쓸 수 있고, EventSource가 자동 재연결과 마지막 이벤트 ID 이어 받기를 지원해 구현이 간단합니다. 대신 텍스트만 보내고, HTTP/1.1에서는 브라우저의 동시 연결 수 제한에 걸릴 수 있습니다.

클라이언트도 자주 보내야 하는 경우(채팅, 협업 편집, 게임)는 웹소켓이 맞습니다. 양방향이고 바이너리도 보낼 수 있지만, 재연결·하트비트·확장 처리를 직접 해야 하고 일부 네트워크 장비가 연결을 끊는 문제에도 대비해야 합니다.`,
      keywords: [
        '단방향이면 SSE',
        'SSE: HTTP 그대로, 자동 재연결, 텍스트',
        '양방향이면 웹소켓',
        '웹소켓: 바이너리 가능, 운영 처리 필요',
      ],
      sources: [SSE_SPEC, RFC_6455],
    },
    {
      id: 'websocket-scale',
      level: 'practical',
      question: '웹소켓 서버를 여러 대로 늘리면 어떤 문제가 생기나요?',
      answer: `연결이 특정 서버에 계속 붙어 있기 때문에, A 서버에 연결된 사용자가 보낸 메시지를 B 서버에 연결된 사용자에게 바로 전달할 수 없습니다. 그래서 Redis Pub/Sub이나 메시지 브로커로 서버끼리 메시지를 중계합니다.

로드밸런서는 웹소켓 Upgrade를 지원해야 하고, 긴 연결을 유휴 타임아웃으로 끊지 않도록 설정하거나 하트비트를 보내야 합니다. 서버를 재배포할 때는 연결이 한꺼번에 끊기므로, 클라이언트가 간격을 두고 재연결하게 해 새 서버에 연결이 몰리지 않게 합니다.`,
      keywords: [
        '연결이 서버에 고정',
        'Pub/Sub·브로커로 중계',
        '로드밸런서 Upgrade 지원',
        '유휴 타임아웃·하트비트',
        '배포 시 재연결 분산',
      ],
      sources: [RFC_6455],
    },
    {
      id: 'http-streaming',
      level: 'advanced',
      question: 'HTTP에서 응답을 스트리밍한다는 건 어떻게 동작하나요?',
      answer: `서버가 응답 전체 길이를 미리 정하지 않고 만들어지는 대로 조각을 보내는 것입니다. HTTP/1.1에서는 Content-Length 대신 Transfer-Encoding: chunked로 길이가 붙은 조각을 이어 보내고 마지막에 길이 0 조각으로 끝을 알립니다. HTTP/2·3에서는 스트림 위의 DATA 프레임으로 자연스럽게 나눠 보냅니다.

클라이언트는 fetch의 ReadableStream으로 도착한 조각을 바로 처리할 수 있어, 큰 데이터를 메모리에 다 올리지 않고 처리하거나 AI 답변을 한 글자씩 보여 줄 수 있습니다. SSE는 이 위에 이벤트 형식을 정한 것입니다. 중간 프록시가 응답을 모았다가 한꺼번에 보내는 버퍼링을 하면 스트리밍 효과가 사라지므로 설정을 확인해야 합니다.`,
      keywords: [
        '길이를 미리 정하지 않음',
        'Transfer-Encoding: chunked',
        'HTTP/2 DATA 프레임',
        'ReadableStream',
        '프록시 버퍼링 주의',
      ],
      sources: [
        {
          title: 'MDN — Transfer-Encoding',
          url: 'https://developer.mozilla.org/ko/docs/Web/HTTP/Reference/Headers/Transfer-Encoding',
        },
        {
          title: 'MDN — Streams API',
          url: 'https://developer.mozilla.org/ko/docs/Web/API/Streams_API',
        },
      ],
    },
    {
      id: 'ws-vs-socketio',
      level: 'practical',
      question: 'ws와 socket.io는 어떻게 다르고, 무엇을 고르나요?',
      answer: `ws는 웹소켓 표준만 구현한 Node.js 라이브러리라 브라우저의 내장 WebSocket과 바로 통합니다. 가볍지만 재연결, 방 나누기, 놓친 메시지 처리는 직접 만들어야 합니다.

socket.io는 그 위에 자체 규칙을 얹어 자동 재연결, 방(room), 웹소켓이 막혔을 때 HTTP 롱 폴링으로 이어 가는 기능을 줍니다. 대신 규칙이 달라 클라이언트도 socket.io를 써야 하고 그만큼 받을 코드가 늘어납니다.

기능이 단순하고 받는 코드를 줄이고 싶으면 ws, 방과 재연결을 빨리 갖추고 싶으면 socket.io를 고릅니다. 어느 쪽이든 메시지를 저장하고 순번으로 놓친 것을 채우는 일은 애플리케이션이 해야 합니다.`,
      keywords: [
        '브라우저는 WebSocket 내장, Node 서버는 라이브러리',
        'ws: 표준만, 가벼움',
        'socket.io: 자체 규칙, 재연결·방·롱 폴링 대체',
        '양쪽 모두 socket.io여야 함',
        '저장과 놓친 메시지는 직접',
      ],
      followUps: ['chat-choice'],
      sources: [
        { title: 'Socket.IO — Introduction', url: 'https://socket.io/docs/v4/' },
        {
          title: 'Socket.IO — Delivery guarantees',
          url: 'https://socket.io/docs/v4/delivery-guarantees',
        },
        {
          title: 'Node.js — WebSocket 클라이언트',
          url: 'https://nodejs.org/learn/getting-started/websocket',
        },
      ],
    },
    {
      id: 'websocket-auth',
      level: 'practical',
      frequent: true,
      question: '웹소켓 연결에서 로그인한 사용자인지 어떻게 확인하나요?',
      answer: `브라우저의 WebSocket은 Authorization 헤더를 붙일 수 없습니다. 그래서 세 가지 가운데 고릅니다.

같은 사이트라면 HttpOnly 쿠키가 연결 요청에 함께 가므로 그것으로 확인합니다. 이때 다른 사이트가 연 연결을 막으려고 Origin 헤더를 꼭 봅니다.

토큰 방식이라면 REST로 몇 초짜리 일회용 표를 받아 주소에 붙입니다. 원래 토큰을 주소에 넣으면 로그에 남아 위험합니다. 연결한 뒤 첫 메시지로 토큰을 보내고 정한 시간 안에 안 오면 끊는 방법도 있습니다.

연결은 오래 이어지므로 처음 한 번으로 끝내지 않습니다. 토큰이 만료되거나 권한이 바뀌면 끊습니다.`,
      keywords: [
        '헤더를 못 붙인다',
        'HttpOnly 쿠키 + Origin 확인',
        '일회용 표(ticket)',
        '첫 메시지로 인증',
        '만료되면 끊기',
      ],
      sources: [
        {
          title: 'OWASP — WebSocket Security Cheat Sheet',
          url: 'https://cheatsheetseries.owasp.org/cheatsheets/WebSocket_Security_Cheat_Sheet.html',
        },
        {
          title: 'MDN — WebSocket()',
          url: 'https://developer.mozilla.org/en-US/docs/Web/API/WebSocket/WebSocket',
        },
      ],
    },
  ],
};
