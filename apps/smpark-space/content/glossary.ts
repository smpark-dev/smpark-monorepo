import type { GlossaryEntry } from '@/entities/glossary';

// 용어 사전. 노트 본문에서 <Term id="키">글자</Term>로 부르면 누를 때 이 풀이가 뜬다.
// 기초 지식이 없어도 읽히게 쓰고, 면접에서 말할 발음을 함께 적는다.
export const glossary: Record<string, GlossaryEntry> = {
  url: {
    term: 'URL',
    en: 'Uniform Resource Locator',
    reading: '유알엘',
    plain: '인터넷에서 "어디에 있는 무엇을" 가져올지 적은 주소.',
    example:
      'https://smpark.dev/topics 에서 smpark.dev는 어느 서버, /topics는 그 서버의 어떤 페이지인지를 뜻한다.',
  },
  'ip-address': {
    term: 'IP 주소',
    en: 'IP address',
    reading: '아이피 주소',
    plain: '인터넷에 연결된 컴퓨터마다 붙는 번호. 컴퓨터끼리는 이 번호로 서로를 찾는다.',
    example: '203.0.113.10 처럼 점으로 나뉜 숫자 네 개(IPv4)가 흔하다.',
  },
  rtt: {
    term: 'RTT',
    en: 'round-trip time',
    reading: '알티티, 왕복 시간',
    plain: '보낸 것이 상대에게 갔다가 답이 돌아올 때까지 걸리는 시간. 거리가 멀수록 길어진다.',
    example: '왕복 시간이 30ms인 서버와 네 번 주고받으면, 서버가 아무리 빨라도 120ms가 든다.',
  },
  sni: {
    term: 'SNI',
    en: 'Server Name Indication',
    reading: '에스엔아이',
    plain:
      'TLS를 시작할 때 "어느 사이트에 온 건지" 이름을 알려 주는 칸. 서버 하나가 여러 사이트를 맡을 때 알맞은 인증서를 고르게 한다.',
    example: '암호로 바꾸기 전에 보내는 값이라, 길목에서 사이트 이름은 볼 수 있다.',
  },
  mss: {
    term: 'MSS',
    en: 'Maximum Segment Size',
    reading: '엠에스에스',
    plain: 'TCP가 패킷 하나에 담을 수 있는 내용의 최대 크기. 연결을 맺을 때 서로 알려 준다.',
    example: '한 번에 1,500바이트까지 지나가는 길이면, 머리말 40바이트를 뺀 1,460바이트다.',
  },
  'tcp-rst': {
    term: 'RST',
    en: 'reset',
    reading: '리셋',
    plain: 'TCP에서 "그런 연결은 없다, 당장 끊자"라고 알리는 신호. 닫힌 포트로 연결하면 바로 온다.',
  },
  dns: {
    term: 'DNS',
    en: 'Domain Name System',
    reading: '디엔에스',
    plain: '사이트 이름(smpark.dev)을 IP 주소로 바꿔 주는 인터넷의 전화번호 안내 서비스.',
  },
  cache: {
    term: '캐시',
    en: 'cache',
    reading: '캐시',
    plain:
      '한 번 찾은 결과를 잠깐 적어 두는 메모. 다음에 같은 걸 찾을 때 처음부터 다시 찾지 않아도 된다.',
  },
  resolver: {
    term: '리졸버',
    en: 'resolver',
    reading: '리졸버',
    plain: '내 대신 IP 주소를 끝까지 찾아다 주는 안내원. 114 상담원 역할이다.',
    example: '보통 인터넷 통신사가 운영하고, 구글(8.8.8.8) 같은 공용 리졸버도 있다.',
  },
  ttl: {
    term: 'TTL',
    en: 'Time To Live',
    reading: '티티엘',
    plain: '찾아 둔 결과를 몇 초 동안 믿고 쓸지 정한 유효 시간. 시간이 지나면 다시 찾는다.',
  },
  'ip-ttl': {
    term: 'TTL(IP 패킷)',
    en: 'Time To Live',
    reading: '티티엘',
    plain:
      '패킷이 앞으로 지날 수 있는 라우터 수. 하나를 지날 때마다 1씩 줄고, 0이 되면 버려진다. DNS의 TTL과는 이름만 같다.',
  },
  tcp: {
    term: 'TCP',
    en: 'Transmission Control Protocol',
    reading: '티씨피',
    plain: '데이터가 빠짐없이, 보낸 순서대로 도착하게 해 주는 통신 약속.',
    example: '빠진 조각이 있으면 다시 보내 달라고 하고, 순서가 뒤섞이면 다시 맞춘다.',
  },
  handshake: {
    term: '핸드셰이크',
    en: 'handshake',
    reading: '핸드셰이크',
    plain:
      '본격적으로 데이터를 주고받기 전에 서로 준비됐는지 확인하는 인사 과정. "악수"라는 뜻이다.',
  },
  packet: {
    term: '패킷',
    en: 'packet',
    reading: '패킷',
    plain:
      '인터넷으로 보낼 데이터를 잘게 나눈 조각 하나. 큰 데이터도 조각으로 나눠 보내고, 받는 쪽에서 다시 합친다.',
  },
  tls: {
    term: 'TLS',
    en: 'Transport Layer Security',
    reading: '티엘에스',
    plain: '주고받는 내용을 암호화해서, 중간에서 엿보거나 바꾸지 못하게 하는 약속.',
    example: '예전 이름인 SSL(에스에스엘)로 부르는 사람도 많다.',
  },
  https: {
    term: 'HTTPS',
    en: 'HTTP Secure',
    reading: '에이치티티피에스',
    plain:
      'TLS로 암호화한 연결 위에서 주고받는 HTTP. 예전에는 주소창에 자물쇠로 표시했다. 믿어도 되는 사이트라는 오해가 많아 크롬은 2023년에 없앴다.',
  },
  certificate: {
    term: '인증서',
    en: 'certificate',
    reading: '인증서',
    plain: '"이 서버는 정말 smpark.dev가 맞다"는 것을 믿을 수 있는 기관이 보증해 주는 전자 신분증.',
  },
  ca: {
    term: 'CA',
    en: 'Certificate Authority',
    reading: '씨에이',
    plain: '인증서를 발급하고 보증하는 기관. 브라우저는 믿을 수 있는 CA 목록을 미리 갖고 있다.',
    example: "무료 인증서를 주는 Let's Encrypt(렛츠 인크립트)가 대표적이다.",
  },
  http: {
    term: 'HTTP',
    en: 'HyperText Transfer Protocol',
    reading: '에이치티티피',
    plain: '브라우저와 서버가 "무엇을 달라", "여기 있다"를 주고받을 때 쓰는 말의 형식.',
  },
  'status-code': {
    term: '상태 코드',
    en: 'status code',
    reading: '상태 코드',
    plain: '서버가 요청을 어떻게 처리했는지 알려 주는 세 자리 숫자.',
    example: '200 성공, 301·302 다른 주소로 이동, 404 없음, 500 서버 오류.',
  },
  html: {
    term: 'HTML',
    en: 'HyperText Markup Language',
    reading: '에이치티엠엘',
    plain: '웹 페이지의 내용과 뼈대(제목, 문단, 버튼 등)를 적은 문서.',
  },
  css: {
    term: 'CSS',
    en: 'Cascading Style Sheets',
    reading: '씨에스에스',
    plain: '웹 페이지의 모양(색, 크기, 배치)을 정하는 문서.',
  },
  dom: {
    term: 'DOM',
    en: 'Document Object Model',
    reading: '돔',
    plain:
      '브라우저가 HTML을 읽어서 만든 나무 모양의 구조. 자바스크립트는 이 구조를 고쳐서 화면을 바꾼다.',
  },
  rendering: {
    term: '렌더링',
    en: 'rendering',
    reading: '렌더링',
    plain: '받은 HTML·CSS를 바탕으로 실제 화면에 글자와 그림을 그리는 일.',
  },
  'react-rendering': {
    term: '렌더링(React)',
    en: 'rendering',
    reading: '렌더링',
    plain:
      '컴포넌트 함수를 실행해 화면이 어떤 모습이어야 하는지 설계도를 만드는 일. 앞의 설계도와 달라진 곳만 DOM에 옮긴다. 브라우저가 실제로 그리는 일은 그다음이다.',
  },
  'html-rendering': {
    term: '렌더링(HTML 만들기)',
    en: 'rendering',
    reading: '렌더링',
    plain:
      '컴포넌트를 실행해 화면의 HTML을 만드는 일. 어디서, 언제 만드느냐에 따라 CSR, SSR, SSG로 나뉜다.',
  },
  port: {
    term: '포트',
    en: 'port',
    reading: '포트',
    plain:
      '한 컴퓨터 안에서 어느 프로그램에게 전달할지 구분하는 번호. IP가 건물 주소라면 포트는 호수다.',
    example: 'HTTP는 80번, HTTPS는 443번을 기본으로 쓴다.',
  },
  'http-method': {
    term: '메서드',
    en: 'HTTP method',
    reading: '메서드',
    plain:
      '요청으로 "무엇을 하고 싶은지" 알려 주는 동사. 가져오기(GET), 새로 만들기(POST), 지우기(DELETE) 같은 것.',
  },
  header: {
    term: '헤더',
    en: 'header',
    reading: '헤더',
    plain: '요청·응답에 붙는 부가 정보 한 줄 한 줄. "이름: 값" 모양이다.',
    example: 'Content-Type: application/json 은 "본문이 JSON 형식"이라는 뜻.',
  },
  body: {
    term: '본문',
    en: 'body',
    reading: '바디',
    plain: '요청·응답에 실어 보내는 실제 내용. 회원가입 정보, 받아 온 HTML, JSON 데이터 같은 것.',
  },
  'query-string': {
    term: '쿼리 스트링',
    en: 'query string',
    reading: '쿼리 스트링',
    plain:
      '주소 뒤에 ?를 붙이고 이름=값을 이어 쓰는 부분. 검색어나 페이지 번호처럼 작은 값을 주소에 담아 보낼 때 쓴다.',
    example: '/search?q=http&page=2',
  },
  json: {
    term: 'JSON',
    en: 'JavaScript Object Notation',
    reading: '제이슨',
    plain:
      '{ "name": "smpark" } 처럼 이름과 값을 묶어 적는 데이터 형식. 서버와 브라우저가 데이터를 주고받을 때 가장 많이 쓴다.',
  },
  'safe-method': {
    term: '안전한 메서드',
    en: 'safe method',
    reading: '세이프 메서드',
    plain: '서버의 데이터를 바꾸지 않는 요청. 읽기만 한다. GET이 대표적이다.',
  },
  idempotent: {
    term: '멱등성',
    en: 'idempotency',
    reading: '멱등성 (아이뎀포턴시)',
    plain: '같은 요청을 한 번 보내든 열 번 보내든, 서버에 남는 결과가 똑같은 성질.',
    example:
      '"이 글을 지워라"는 몇 번을 보내도 글이 없는 상태로 같다(멱등). "주문을 하나 추가해라"는 보낼 때마다 주문이 늘어난다(멱등 아님).',
  },
  stateless: {
    term: '무상태',
    en: 'stateless',
    reading: '스테이트리스',
    plain:
      '서버가 앞의 요청을 기억하지 않는다는 뜻. 요청 하나하나가 필요한 정보를 다 들고 와야 한다.',
  },
  authentication: {
    term: '인증',
    en: 'authentication',
    reading: '어센티케이션',
    plain: '"당신이 누구인지" 확인하는 일. 로그인이 대표적이다.',
  },
  authorization: {
    term: '인가',
    en: 'authorization',
    reading: '어소리제이션',
    plain: '"당신이 이것을 해도 되는지" 확인하는 일. 누군지는 알지만 관리자 메뉴는 막는 것.',
  },
  multiplexing: {
    term: '멀티플렉싱',
    en: 'multiplexing',
    reading: '멀티플렉싱',
    plain:
      '연결 하나로 여러 요청과 응답을 섞어서 동시에 주고받는 것. 차선 하나에 여러 차가 번갈아 달리는 것과 비슷하다.',
  },
  'hol-blocking': {
    term: 'HOL 블로킹',
    en: 'Head-of-Line blocking',
    reading: '헤드 오브 라인 블로킹',
    plain:
      '줄 맨 앞이 막히면 뒤에 선 것들이 다 기다려야 하는 문제. 계산대 앞사람이 오래 걸리면 뒤 줄 전체가 멈추는 것과 같다.',
  },
  quic: {
    term: 'QUIC',
    en: 'QUIC',
    reading: '퀵',
    plain:
      'TCP 대신 UDP 위에서 연결·암호화·재전송을 한꺼번에 처리하는 새 전송 방식. HTTP/3가 이걸 쓴다.',
  },
  udp: {
    term: 'UDP',
    en: 'User Datagram Protocol',
    reading: '유디피',
    plain:
      '연결 인사도, 받았는지 확인도 없이 데이터를 바로 보내는 통신 약속. 빠르지만 잃어버려도 다시 보내 주지 않는다.',
  },
  ack: {
    term: 'ACK',
    en: 'acknowledgement',
    reading: '액',
    plain: '"여기까지 잘 받았어요"라고 돌려보내는 확인 신호.',
  },
  'sequence-number': {
    term: '순서 번호',
    en: 'sequence number',
    reading: '시퀀스 넘버',
    plain:
      'TCP가 보내는 데이터에 붙이는 번호. 받는 쪽은 이 번호로 순서를 맞추고, 빠진 곳을 찾아낸다.',
  },
  retransmission: {
    term: '재전송',
    en: 'retransmission',
    reading: '리트랜스미션',
    plain: '정해진 시간 안에 "잘 받았다"는 확인이 안 오면 같은 데이터를 다시 보내는 것.',
  },
  'flow-control': {
    term: '흐름 제어',
    en: 'flow control',
    reading: '플로우 컨트롤',
    plain:
      '받는 쪽이 처리할 수 있는 만큼만 보내도록 속도를 맞추는 것. 받는 쪽이 "지금은 이만큼만 받을 수 있어요"라고 알려 준다.',
  },
  'congestion-control': {
    term: '혼잡 제어',
    en: 'congestion control',
    reading: '컨제스천 컨트롤',
    plain:
      '길(네트워크)이 막히지 않게 보내는 양을 조절하는 것. 데이터가 자꾸 사라지면 길이 막혔다고 보고 천천히 보낸다.',
  },
  socket: {
    term: '소켓',
    en: 'socket',
    reading: '소켓',
    plain:
      '프로그램이 네트워크로 데이터를 주고받는 출입구. "IP 주소 + 포트"로 어느 컴퓨터의 어느 프로그램인지 가리킨다.',
  },
  'time-wait': {
    term: 'TIME_WAIT',
    en: 'TIME_WAIT',
    reading: '타임 웨이트',
    plain:
      '연결을 먼저 끊은 쪽이 끊은 뒤에도 잠깐 기다리는 상태. 늦게 도착한 데이터가 다음 연결에 섞이지 않게 한다.',
  },
  encryption: {
    term: '암호화',
    en: 'encryption',
    reading: '인크립션',
    plain:
      '내용을 열쇠 없이는 알아볼 수 없는 모양으로 바꾸는 것. 열쇠로 다시 원래대로 돌리는 것은 복호화라고 한다.',
  },
  'symmetric-key': {
    term: '대칭키 암호',
    en: 'symmetric-key cryptography',
    reading: '시메트릭 키',
    plain:
      '잠그는 열쇠와 여는 열쇠가 같은 방식. 빠르지만, 그 열쇠를 상대에게 안전하게 건네는 방법이 문제다.',
    example: 'AES(에이이에스)가 대표적이다.',
  },
  'public-key': {
    term: '공개키 암호',
    en: 'public-key cryptography',
    reading: '퍼블릭 키',
    plain:
      '공개키와 개인키 한 쌍을 쓰는 방식. 공개키는 누구에게나 나눠 주고, 개인키는 주인만 갖는다. 느리지만 열쇠를 미리 건넬 필요가 없다.',
    example: 'RSA(알에스에이), 타원곡선(ECC)이 대표적이다.',
  },
  'private-key': {
    term: '개인키',
    en: 'private key',
    reading: '프라이빗 키',
    plain:
      '공개키와 짝을 이루는, 주인만 가진 열쇠. 이 열쇠로 서명하면 누구나 공개키로 "주인이 서명한 게 맞다"를 확인할 수 있다.',
  },
  'digital-signature': {
    term: '전자 서명',
    en: 'digital signature',
    reading: '디지털 시그니처',
    plain:
      '개인키로 만든 도장. 공개키로 확인해서 "누가 만들었는지"와 "중간에 바뀌지 않았는지"를 알 수 있다.',
  },
  'key-exchange': {
    term: '키 교환',
    en: 'key exchange',
    reading: '키 익스체인지',
    plain:
      '중간에서 주고받는 내용을 다 엿봐도, 양쪽만 같은 비밀 열쇠를 계산해 낼 수 있게 하는 방법.',
    example: 'TLS 1.3은 (EC)DHE(디피-헬만) 방식만 쓴다.',
  },
  'session-key': {
    term: '세션 키',
    en: 'session key',
    reading: '세션 키',
    plain: '연결 한 번 동안만 쓰는 대칭키. 연결이 끝나면 버린다.',
  },
  'forward-secrecy': {
    term: '전방 비밀성',
    en: 'forward secrecy',
    reading: '포워드 시크리시',
    plain:
      '나중에 서버의 개인키가 털려도, 그전에 오간 대화는 풀 수 없게 하는 성질. 연결마다 새 열쇠를 만들고 버리기 때문이다.',
  },
  'root-certificate': {
    term: '루트 인증서',
    en: 'root certificate',
    reading: '루트 인증서',
    plain:
      '운영체제나 브라우저에 처음부터 들어 있는, 믿을 수 있는 기관(CA)의 인증서. 다른 인증서를 믿을지 판단하는 출발점이다.',
  },
  jwt: {
    term: 'JWT',
    en: 'JSON Web Token',
    reading: '제이더블유티 (줄여서 "jot", 잣)',
    plain:
      '정보를 JSON으로 담고 서명을 붙인 토큰. 서명을 확인하면 누가 발급했고 중간에 바뀌지 않았는지 알 수 있다.',
  },
  cookie: {
    term: '쿠키',
    en: 'cookie',
    reading: '쿠키',
    plain:
      '서버가 "이거 들고 다니세요" 하고 브라우저에 맡기는 작은 메모. 브라우저는 그 사이트에 요청할 때마다 자동으로 같이 보낸다.',
  },
  session: {
    term: '세션',
    en: 'session',
    reading: '세션',
    plain:
      '로그인 같은 상태를 서버가 자기 저장소에 적어 두는 방식. 브라우저에는 그 기록을 찾을 번호표(세션 ID)만 준다.',
  },
  'session-layer': {
    term: '세션 계층',
    en: 'session layer',
    reading: '세션 레이어',
    plain:
      '두 프로그램 사이의 대화를 열고, 이어 가고, 닫는 일을 맡은 층. 로그인 상태를 적어 두는 세션과는 이름만 같다.',
  },
  'session-id': {
    term: '세션 ID',
    en: 'session ID',
    reading: '세션 아이디',
    plain:
      '서버 저장소의 내 기록을 찾는 번호표. 그 자체에는 정보가 없고, 맞추기 어려운 긴 무작위 값이다.',
  },
  'access-token': {
    term: 'access 토큰',
    en: 'access token',
    reading: '액세스 토큰',
    plain: 'API를 쓸 수 있다는 증표. 털려도 피해가 짧게 끝나도록 수명을 짧게(몇 분~한 시간) 둔다.',
  },
  'refresh-token': {
    term: 'refresh 토큰',
    en: 'refresh token',
    reading: '리프레시 토큰',
    plain:
      'access 토큰이 만료됐을 때 새 access 토큰을 받는 데만 쓰는 증표. 수명이 길어서 더 조심히 보관한다.',
  },
  httponly: {
    term: 'HttpOnly',
    en: 'HttpOnly',
    reading: '에이치티티피 온리',
    plain:
      '쿠키에 붙이는 표시. 붙이면 자바스크립트가 그 쿠키를 읽을 수 없어서, 악성 스크립트가 훔쳐 가기 어렵다.',
  },
  samesite: {
    term: 'SameSite',
    en: 'SameSite',
    reading: '세임사이트',
    plain:
      '다른 사이트에서 시작된 요청에도 쿠키를 보낼지 정하는 쿠키 표시. Strict, Lax, None 세 가지가 있다.',
  },
  xss: {
    term: 'XSS',
    en: 'Cross-Site Scripting',
    reading: '엑스에스에스',
    plain:
      '공격자가 남의 사이트에 자기 자바스크립트를 끼워 넣어, 그 사이트를 보는 사람의 브라우저에서 실행되게 하는 공격.',
  },
  csrf: {
    term: 'CSRF',
    en: 'Cross-Site Request Forgery',
    reading: '씨에스알에프 (시서프)',
    plain:
      '다른 사이트가 내 브라우저를 시켜, 내가 로그인해 둔 사이트에 내 뜻이 아닌 요청을 보내게 하는 공격. 브라우저가 쿠키를 자동으로 붙여 보내는 점을 노린다.',
  },
  'local-storage': {
    term: 'localStorage',
    en: 'localStorage',
    reading: '로컬 스토리지',
    plain:
      '브라우저에 데이터를 오래 저장하는 곳. 자바스크립트로 자유롭게 읽고 쓸 수 있어서 편하지만, 악성 스크립트도 똑같이 읽을 수 있다.',
  },
  base64: {
    term: 'Base64',
    en: 'Base64',
    reading: '베이스 육십사',
    plain: '데이터를 글자로 옮겨 적는 방식. 암호화가 아니라서 누구나 원래대로 되돌려 읽을 수 있다.',
  },
  origin: {
    term: '출처',
    en: 'origin',
    reading: '오리진',
    plain: '"스킴 + 도메인 + 포트" 세 가지를 묶은 것. 셋이 모두 같아야 같은 출처다.',
    example: 'https://smpark.dev 와 https://api.smpark.dev 는 도메인이 달라서 다른 출처다.',
  },
  sop: {
    term: '동일 출처 정책',
    en: 'Same-Origin Policy',
    reading: '세임 오리진 폴리시 (에스오피)',
    plain:
      '한 출처의 페이지에서 돌아가는 스크립트가 다른 출처의 응답을 마음대로 읽지 못하게 하는 브라우저의 기본 규칙.',
  },
  cors: {
    term: 'CORS',
    en: 'Cross-Origin Resource Sharing',
    reading: '코스',
    plain:
      '서버가 "이 출처는 내 응답을 읽어도 된다"고 헤더로 허락해 주는 방법. 동일 출처 정책에 정식으로 예외를 여는 약속이다.',
  },
  preflight: {
    term: '프리플라이트',
    en: 'preflight request',
    reading: '프리플라이트',
    plain:
      '본 요청을 보내기 전에 브라우저가 OPTIONS 요청으로 "이런 요청 보내도 되나요?"를 먼저 묻는 것.',
  },
  csp: {
    term: 'CSP',
    en: 'Content Security Policy',
    reading: '씨에스피',
    plain:
      '서버가 "이 페이지에서는 이 출처의 스크립트만 실행해라"처럼 규칙을 헤더로 알려 주는 것. XSS가 끼어들어도 실행되지 않게 막는 두 번째 방어선이다.',
  },
  escaping: {
    term: '이스케이프',
    en: 'escaping',
    reading: '이스케이프',
    plain:
      '사용자가 입력한 < > 같은 글자를 화면에 "글자 그대로" 보이게 바꿔서, 코드로 실행되지 않게 하는 것.',
  },
  'cache-control': {
    term: 'Cache-Control',
    en: 'Cache-Control',
    reading: '캐시 컨트롤',
    plain: '응답을 어디에, 얼마나 오래 저장해 둬도 되는지 서버가 알려 주는 헤더.',
    example: 'max-age=3600 은 "1시간 동안은 다시 묻지 말고 저장해 둔 걸 써라".',
  },
  etag: {
    term: 'ETag',
    en: 'entity tag',
    reading: '이태그',
    plain:
      '응답 내용마다 붙이는 버전 표시. 내용이 바뀌면 값도 바뀐다. 브라우저는 이 값을 보여 주며 "이거 아직 그대로예요?"라고 물을 수 있다.',
  },
  cdn: {
    term: 'CDN',
    en: 'Content Delivery Network',
    reading: '씨디엔',
    plain:
      '전 세계 여러 곳에 서버를 두고, 사용자와 가까운 서버가 이미지·JS 같은 파일을 대신 내주는 서비스.',
  },
  proxy: {
    term: '프록시',
    en: 'proxy',
    reading: '프록시',
    plain: '요청을 대신 받아서 전달해 주는 중간 서버. "대리인"이라는 뜻이다.',
  },
  'reverse-proxy': {
    term: '리버스 프록시',
    en: 'reverse proxy',
    reading: '리버스 프록시',
    plain:
      '서버 쪽 앞에 서서 모든 요청을 먼저 받는 대리인. 뒤에 서버가 몇 대인지, 어디 있는지 손님은 모른다.',
    example: 'Nginx(엔진엑스)가 대표적이다.',
  },
  'load-balancer': {
    term: '로드밸런서',
    en: 'load balancer',
    reading: '로드밸런서',
    plain: '들어오는 요청을 여러 서버에 나눠 보내서 한 서버에만 몰리지 않게 하는 장치.',
  },
  'health-check': {
    term: '헬스 체크',
    en: 'health check',
    reading: '헬스 체크',
    plain: '서버가 살아 있는지 주기적으로 찔러 보는 것. 대답이 없는 서버에는 요청을 보내지 않는다.',
  },
  protocol: {
    term: '프로토콜',
    en: 'protocol',
    reading: '프로토콜',
    plain:
      '컴퓨터끼리 대화할 때 지키기로 한 약속. 무엇을 어떤 순서와 모양으로 보낼지 정해 둔 규칙이다.',
    example: 'HTTP, TCP, IP가 모두 프로토콜이다.',
  },
  'osi-model': {
    term: 'OSI 7계층',
    en: 'OSI model',
    reading: '오에스아이 7계층',
    plain:
      '네트워크 통신을 일곱 단계로 나눠 설명하는 참고용 모델. 문제를 계층별로 나눠 생각할 때 쓴다.',
  },
  encapsulation: {
    term: '캡슐화',
    en: 'encapsulation',
    reading: '인캡슐레이션',
    plain:
      '보낼 데이터에 계층마다 자기 헤더를 덧붙여 포장하는 것. 받는 쪽은 반대로 한 겹씩 벗긴다.',
  },
  'oop-encapsulation': {
    term: '캡슐화(객체지향)',
    en: 'encapsulation',
    reading: '인캡슐레이션',
    plain: '값을 객체 안에 숨기고, 정해진 메서드로만 읽고 고치게 하는 것.',
  },
  'mac-address': {
    term: 'MAC 주소',
    en: 'MAC address',
    reading: '맥 주소',
    plain:
      '네트워크 장치(랜카드, 와이파이 칩)마다 붙는 고유 번호. 같은 네트워크 안에서 바로 옆 장치를 찾을 때 쓴다.',
  },
  router: {
    term: '라우터',
    en: 'router',
    reading: '라우터',
    plain:
      '서로 다른 네트워크를 이어 주고, IP 주소를 보고 다음에 보낼 곳을 정하는 장치. 교차로의 이정표 같은 역할이다.',
  },
  'network-switch': {
    term: '스위치',
    en: 'switch',
    reading: '스위치',
    plain: '같은 네트워크 안의 장치들을 이어 주고, MAC 주소를 보고 맞는 장치에만 전달하는 장치.',
  },
  mtu: {
    term: 'MTU',
    en: 'Maximum Transmission Unit',
    reading: '엠티유',
    plain: '한 번에 보낼 수 있는 조각의 최대 크기. 흔한 이더넷에서는 1500바이트다.',
  },
  ipv6: {
    term: 'IPv6',
    en: 'Internet Protocol version 6',
    reading: '아이피 브이식스',
    plain:
      '128비트 길이의 새 IP 주소 체계. IPv4(약 43억 개) 주소가 모자라서 만들었고, 사실상 무한에 가까운 개수를 쓸 수 있다.',
    example: '2001:db8::1 처럼 16진수와 콜론으로 쓴다.',
  },
  'private-ip': {
    term: '사설 IP',
    en: 'private IP address',
    reading: '프라이빗 아이피',
    plain:
      '집이나 회사 안에서만 쓰는 IP 주소. 인터넷에서 바로 찾아올 수 없고, 여러 집이 같은 번호를 겹쳐 써도 된다.',
    example: '192.168.x.x, 10.x.x.x, 172.16~31.x.x',
  },
  subnet: {
    term: '서브넷',
    en: 'subnet',
    reading: '서브넷',
    plain:
      '큰 네트워크를 잘라 만든 작은 네트워크 하나. 같은 서브넷 안의 장치끼리는 라우터를 거치지 않고 바로 통신한다.',
  },
  cidr: {
    term: 'CIDR',
    en: 'Classless Inter-Domain Routing',
    reading: '사이더',
    plain: 'IP 주소 뒤에 /숫자를 붙여, 앞에서 몇 비트까지가 "네트워크 번호"인지 나타내는 표기법.',
    example: '192.168.0.0/24 는 앞 24비트가 네트워크, 뒤 8비트(256개)가 그 안의 장치 번호.',
  },
  gateway: {
    term: '게이트웨이',
    en: 'default gateway',
    reading: '게이트웨이',
    plain: '내 네트워크 밖으로 나갈 때 거치는 문. 보통 집 공유기(라우터)다.',
  },
  nat: {
    term: 'NAT',
    en: 'Network Address Translation',
    reading: '낫',
    plain:
      '안쪽의 사설 IP를 바깥의 공인 IP로 바꿔서 내보내고, 돌아온 응답을 다시 맞는 안쪽 장치로 돌려주는 기능. 공유기가 해 준다.',
  },
  dhcp: {
    term: 'DHCP',
    en: 'Dynamic Host Configuration Protocol',
    reading: '디에이치씨피',
    plain:
      '네트워크에 새 장치가 들어오면 IP 주소, 게이트웨이, DNS 서버 주소를 자동으로 나눠 주는 약속.',
  },
  arp: {
    term: 'ARP',
    en: 'Address Resolution Protocol',
    reading: '아르프 (에이알피)',
    plain:
      '같은 네트워크 안에서 "이 IP 쓰는 장치 누구야?"라고 외쳐 그 장치의 MAC 주소를 알아내는 약속.',
  },
  'port-forwarding': {
    term: '포트 포워딩',
    en: 'port forwarding',
    reading: '포트 포워딩',
    plain:
      '공유기에 "바깥에서 이 포트로 오는 요청은 안쪽 이 장치로 보내라"고 정해 두는 것. 집 안 서버를 밖에 열 때 쓴다.',
  },
  polling: {
    term: '폴링',
    en: 'polling',
    reading: '폴링',
    plain:
      '새 소식이 있는지 정해진 간격마다 서버에 계속 물어보는 방법. 단순하지만 대부분의 질문은 "없어요"로 끝나 낭비가 크다.',
  },
  'long-polling': {
    term: '롱 폴링',
    en: 'long polling',
    reading: '롱 폴링',
    plain:
      '물어본 뒤 서버가 새 소식이 생길 때까지 대답을 미뤘다가 알려 주는 방법. 대답을 받으면 바로 다시 물어본다.',
  },
  sse: {
    term: 'SSE',
    en: 'Server-Sent Events',
    reading: '에스에스이',
    plain:
      '연결 하나를 열어 두고, 서버가 브라우저 쪽으로 소식을 계속 흘려보내는 방법. 서버 → 브라우저 한 방향만 된다.',
  },
  websocket: {
    term: '웹소켓',
    en: 'WebSocket',
    reading: '웹소켓',
    plain: '한 번 연결하면 브라우저와 서버가 언제든 서로에게 메시지를 보낼 수 있는 양방향 통로.',
  },
  'ws-library': {
    term: 'ws',
    en: 'ws',
    reading: '더블유에스',
    plain:
      'Node.js 서버가 웹소켓 연결을 받게 해 주는 얇은 라이브러리. 웹소켓 표준만 지키므로 브라우저에 들어 있는 WebSocket과 바로 통한다.',
  },
  'socket-io': {
    term: 'socket.io',
    en: 'Socket.IO',
    reading: '소켓 아이오',
    plain:
      '웹소켓 위에 다시 연결하기, 방 나누기 같은 기능을 얹은 라이브러리. 자기만의 규칙을 쓰므로 브라우저와 서버 양쪽이 모두 socket.io를 써야 한다.',
  },
  streaming: {
    term: '스트리밍',
    en: 'streaming',
    reading: '스트리밍',
    plain:
      '데이터를 다 만든 뒤 한꺼번에 보내지 않고, 만들어지는 대로 조금씩 흘려보내는 방식. 받는 쪽은 도착하는 대로 바로 쓴다.',
  },
  'full-duplex': {
    term: '전이중',
    en: 'full-duplex',
    reading: '풀 듀플렉스',
    plain:
      '양쪽이 동시에 말하고 들을 수 있는 통신. 전화처럼. 반대로 무전기처럼 한 번에 한쪽만 말하는 건 반이중이다.',
  },
  api: {
    term: 'API',
    en: 'Application Programming Interface',
    reading: '에이피아이',
    plain:
      '프로그램끼리 기능을 주고받기로 정한 창구. 웹에서는 보통 "이 주소로 이렇게 요청하면 이런 데이터를 준다"는 약속이다.',
  },
  rest: {
    term: 'REST',
    en: 'Representational State Transfer',
    reading: '레스트',
    plain:
      '데이터를 "자원"으로 보고 주소(URL)로 가리키며, 무엇을 할지는 HTTP 메서드로 표현하는 API 설계 방식.',
    example: 'GET /users/7 (7번 사용자 조회), DELETE /users/7 (삭제)',
  },
  resource: {
    term: '자원',
    en: 'resource',
    reading: '리소스',
    plain: 'API가 다루는 대상. 사용자, 게시글, 주문처럼 이름을 붙일 수 있는 것.',
  },
  graphql: {
    term: 'GraphQL',
    en: 'GraphQL',
    reading: '그래프큐엘',
    plain:
      '주소 하나에 "이 데이터의 이 칸들만 주세요"라고 질의문을 보내, 필요한 만큼만 정확히 받아 오는 API 방식.',
  },
  grpc: {
    term: 'gRPC',
    en: 'gRPC Remote Procedure Call',
    reading: '지알피씨',
    plain:
      '다른 서버의 함수를 내 함수처럼 부르는 방식. 미리 정한 형식(Protocol Buffers)으로 작게 줄여 HTTP/2 위에서 빠르게 주고받는다.',
  },
  protobuf: {
    term: 'Protocol Buffers',
    en: 'Protocol Buffers',
    reading: '프로토콜 버퍼 (프로토버프)',
    plain: '데이터 모양을 미리 정의해 두고, JSON보다 훨씬 작은 이진 형식으로 바꿔 보내는 방법.',
  },
  'over-fetching': {
    term: '오버페칭',
    en: 'over-fetching',
    reading: '오버페칭',
    plain:
      '필요한 것보다 많은 데이터를 받아 오는 것. 이름만 필요한데 사용자 정보 전체를 받는 경우.',
  },
  ddos: {
    term: 'DDoS',
    en: 'Distributed Denial of Service',
    reading: '디도스',
    plain:
      '수많은 컴퓨터로 한꺼번에 요청을 쏟아부어 서비스가 진짜 사용자에게 응답하지 못하게 만드는 공격.',
  },
  mitm: {
    term: '중간자 공격',
    en: 'Man-in-the-Middle attack',
    reading: '맨 인 더 미들 (엠아이티엠)',
    plain:
      '두 사람 사이에 몰래 끼어들어 대화를 엿보거나 바꿔치기하는 공격. 가짜 와이파이가 대표적인 통로다.',
  },
  hsts: {
    term: 'HSTS',
    en: 'HTTP Strict Transport Security',
    reading: '에이치에스티에스',
    plain:
      '"앞으로 이 사이트는 무조건 HTTPS로만 접속해라"라고 브라우저에 기억시키는 헤더. http로 시작하는 틈을 없앤다.',
  },
  firewall: {
    term: '방화벽',
    en: 'firewall',
    reading: '파이어월',
    plain:
      '정해 둔 규칙에 맞는 통신만 통과시키고 나머지는 막는 장치나 프로그램. 예: 443 포트만 열고 나머지는 차단.',
  },
  waf: {
    term: 'WAF',
    en: 'Web Application Firewall',
    reading: '와프',
    plain:
      'HTTP 요청 내용까지 들여다보고 SQL 인젝션, XSS 같은 공격 모양의 요청을 걸러 내는 웹 전용 방화벽.',
  },
  vpn: {
    term: 'VPN',
    en: 'Virtual Private Network',
    reading: '브이피엔',
    plain:
      '인터넷 위에 암호화된 전용 통로를 만들어, 멀리 있어도 회사 내부망에 있는 것처럼 접속하게 하는 기술.',
  },
  'rate-limiting': {
    term: '요청 제한',
    en: 'rate limiting',
    reading: '레이트 리미팅',
    plain:
      '같은 사용자나 IP가 정해진 시간에 보낼 수 있는 요청 수를 제한하는 것. 넘으면 429로 거절한다.',
  },
  domain: {
    term: '도메인',
    en: 'domain name',
    reading: '도메인',
    plain: '숫자 IP 대신 사람이 기억하기 쉬운 인터넷 주소 이름. 1년 단위로 빌려 쓴다.',
    example: 'smpark.dev',
  },
  registrar: {
    term: '도메인 등록 대행자',
    en: 'registrar',
    reading: '레지스트라',
    plain: '도메인을 빌려 주는 회사. 가비아, Cloudflare, Namecheap 같은 곳에서 도메인을 산다.',
  },
  nameserver: {
    term: '네임서버',
    en: 'name server',
    reading: '네임서버',
    plain:
      '"이 도메인의 주소록은 내가 관리한다"고 정해진 DNS 서버. 여기에 적힌 레코드가 진짜 답이 된다.',
  },
  'dns-record': {
    term: 'DNS 레코드',
    en: 'DNS record',
    reading: '디엔에스 레코드',
    plain:
      '네임서버의 주소록 한 줄. "이 이름은 이 IP", "이 이름은 저 이름과 같다" 같은 내용을 종류별로 적는다.',
  },
  'a-record': {
    term: 'A 레코드',
    en: 'A record',
    reading: '에이 레코드',
    plain: '이름을 IPv4 주소에 연결하는 레코드. IPv6 주소는 AAAA(쿼드 에이) 레코드에 적는다.',
  },
  cname: {
    term: 'CNAME',
    en: 'Canonical Name record',
    reading: '씨네임',
    plain:
      '"이 이름은 저 이름과 같다"고 다른 이름을 가리키는 레코드. 가리킨 쪽의 IP가 바뀌어도 따라간다.',
    example: 'www.example.com → example.com',
  },
  'apex-domain': {
    term: '루트 도메인',
    en: 'apex domain',
    reading: '에이펙스 도메인',
    plain:
      'www 같은 앞부분이 붙지 않은 도메인 자체. smpark.dev 가 루트, www.smpark.dev 는 서브도메인이다.',
  },
  subdomain: {
    term: '서브도메인',
    en: 'subdomain',
    reading: '서브도메인',
    plain: '도메인 앞에 이름을 붙여 만든 하위 주소. 도메인 하나로 여러 서비스를 나눠 쓸 수 있다.',
    example: 'api.smpark.dev, staging.smpark.dev',
  },
  tunnel: {
    term: '터널',
    en: 'tunnel',
    reading: '터널',
    plain:
      '서버가 바깥의 중계 서비스로 먼저 연결을 열어 두고, 사용자 요청을 그 연결을 통해 받아 오는 방식. 공유기 포트를 열지 않아도 된다.',
    example: 'Cloudflare Tunnel, ngrok',
  },
  cgnat: {
    term: 'CGNAT',
    en: 'Carrier-Grade NAT',
    reading: '씨지낫',
    plain:
      '통신사가 여러 가정에 공인 IP 하나를 나눠 쓰게 하는 NAT. 이 경우 집 공유기의 바깥 주소도 사설 주소라 포트 포워딩이 안 된다.',
  },
  'public-ip': {
    term: '공인 IP',
    en: 'public IP address',
    reading: '퍼블릭 아이피',
    plain: '인터넷 전체에서 하나뿐이라 어디서든 찾아올 수 있는 IP 주소.',
  },
  ssh: {
    term: 'SSH',
    en: 'Secure Shell',
    reading: '에스에스에이치',
    plain: '멀리 있는 서버에 암호화된 연결로 접속해 명령을 내리는 방법. 기본 포트는 22번.',
  },
  'tls-termination': {
    term: 'TLS 종료',
    en: 'TLS termination',
    reading: '티엘에스 터미네이션',
    plain:
      '앞단(리버스 프록시·로드밸런서)에서 HTTPS 암호화를 풀고, 뒤의 서버에는 평범한 HTTP로 넘겨주는 것.',
  },
  container: {
    term: '컨테이너',
    en: 'container',
    reading: '컨테이너',
    plain:
      '프로그램과 그 프로그램이 돌아가는 데 필요한 것(라이브러리, 설정)을 한데 묶어, 다른 프로그램과 분리된 공간에서 실행하는 것.',
  },
  'container-image': {
    term: '이미지',
    en: 'container image',
    reading: '이미지',
    plain:
      '컨테이너를 만들기 위한 읽기 전용 설계도이자 재료 묶음. 이미지 하나로 똑같은 컨테이너를 여러 개 만들 수 있다.',
  },
  dockerfile: {
    term: 'Dockerfile',
    en: 'Dockerfile',
    reading: '도커파일',
    plain:
      '이미지를 어떻게 만들지 한 줄씩 적은 조리법. "이 기본 이미지에서 시작해, 이 파일을 복사하고, 이 명령을 실행해라."',
  },
  'image-layer': {
    term: '레이어',
    en: 'image layer',
    reading: '레이어',
    plain:
      'Dockerfile 명령 하나하나가 만드는 변경분. 이미지는 레이어를 겹겹이 쌓은 것이고, 바뀌지 않은 레이어는 다시 만들지 않고 재사용한다.',
  },
  vm: {
    term: '가상 머신',
    en: 'virtual machine',
    reading: '브이엠',
    plain:
      '컴퓨터 한 대 안에 운영체제까지 통째로 들어간 가짜 컴퓨터를 여러 대 만드는 것. 컨테이너보다 무겁지만 더 강하게 분리된다.',
  },
  volume: {
    term: '볼륨',
    en: 'volume',
    reading: '볼륨',
    plain:
      '컨테이너가 지워져도 남도록 컨테이너 밖에 따로 둔 저장 공간. DB 데이터처럼 지켜야 하는 파일을 둔다.',
  },
  'container-registry': {
    term: '레지스트리',
    en: 'container registry',
    reading: '레지스트리',
    plain:
      '만든 이미지를 올려 두고 다른 서버에서 내려받는 저장소. Docker Hub, GitHub Container Registry 등.',
  },
  'docker-compose': {
    term: 'Docker Compose',
    en: 'Docker Compose',
    reading: '도커 컴포즈',
    plain: '여러 컨테이너(앱, DB, Redis 등)를 파일 하나에 적어 두고 한 번에 띄우고 내리는 도구.',
  },
  ci: {
    term: 'CI',
    en: 'Continuous Integration',
    reading: '씨아이 (지속적 통합)',
    plain:
      '여러 사람의 코드 변경을 자주 합치고, 합칠 때마다 자동으로 빌드·테스트해서 문제를 일찍 찾는 습관과 도구.',
  },
  cd: {
    term: 'CD',
    en: 'Continuous Delivery / Deployment',
    reading: '씨디 (지속적 전달·배포)',
    plain:
      '검사를 통과한 코드를 언제든 배포할 수 있는 상태로 만드는 것(전달), 또는 사람 손 없이 운영까지 자동으로 내보내는 것(배포).',
  },
  pipeline: {
    term: '파이프라인',
    en: 'pipeline',
    reading: '파이프라인',
    plain: '코드가 올라온 뒤 거치는 자동 단계의 줄. 예: 설치 → 린트 → 테스트 → 빌드 → 배포.',
  },
  staging: {
    term: '스테이징',
    en: 'staging environment',
    reading: '스테이징',
    plain:
      '운영과 거의 똑같이 꾸민 연습용 환경. 진짜 사용자에게 내보내기 전에 여기서 먼저 확인한다.',
  },
  'build-artifact': {
    term: '빌드 결과물',
    en: 'build artifact',
    reading: '아티팩트',
    plain:
      '빌드가 만들어 낸 배포용 결과물. 컨테이너 이미지, 압축 파일 등. 한 번 만든 결과물을 스테이징과 운영에 똑같이 쓴다.',
  },
  'env-var': {
    term: '환경 변수',
    en: 'environment variable',
    reading: '환경 변수',
    plain:
      '프로그램을 실행할 때 밖에서 넣어 주는 설정값. 같은 코드라도 환경(스테이징·운영)마다 다른 값을 넣을 수 있다.',
  },
  'secret-management': {
    term: '비밀값 관리',
    en: 'secret management',
    reading: '시크릿 매니지먼트',
    plain:
      'API 키, 비밀번호 같은 값을 코드나 이미지에 넣지 않고, 따로 안전한 저장소에 두었다가 실행할 때만 꺼내 쓰게 하는 것.',
  },
  'zero-downtime': {
    term: '무중단 배포',
    en: 'zero-downtime deployment',
    reading: '제로 다운타임 배포',
    plain: '새 버전으로 바꾸는 동안에도 사용자가 접속 끊김이나 오류를 겪지 않게 하는 배포.',
  },
  'rolling-deploy': {
    term: '롤링 배포',
    en: 'rolling deployment',
    reading: '롤링 배포',
    plain:
      '서버 여러 대를 한두 대씩 차례로 새 버전으로 바꾸는 방식. 나머지가 그동안 요청을 받는다.',
  },
  'blue-green': {
    term: '블루-그린 배포',
    en: 'blue-green deployment',
    reading: '블루 그린 배포',
    plain:
      '지금 버전(블루) 옆에 새 버전(그린)을 통째로 띄워 두고, 준비되면 트래픽을 한 번에 그린으로 돌리는 방식.',
  },
  canary: {
    term: '카나리 배포',
    en: 'canary release',
    reading: '카나리 배포',
    plain:
      '새 버전을 사용자 일부(예: 5%)에게만 먼저 내보내 지켜보고, 문제가 없으면 점점 늘리는 방식.',
  },
  rollback: {
    term: '롤백',
    en: 'rollback',
    reading: '롤백',
    plain: '문제가 생긴 배포를 되돌려 이전 버전으로 돌아가는 것.',
  },
  'feature-flag': {
    term: '기능 플래그',
    en: 'feature flag',
    reading: '피처 플래그',
    plain:
      '코드는 배포해 두고, 기능을 켜고 끄는 스위치를 설정으로 조절하는 방법. 배포와 기능 공개를 따로 할 수 있다.',
  },
  'graceful-shutdown': {
    term: '우아한 종료',
    en: 'graceful shutdown',
    reading: '그레이스풀 셧다운',
    plain: '서버를 끌 때 새 요청은 그만 받고, 처리 중인 요청은 끝까지 마친 뒤에 종료하는 것.',
  },
  'readiness-check': {
    term: '준비 상태 확인',
    en: 'readiness check',
    reading: '레디니스 체크',
    plain:
      '서버가 막 켜졌을 때 "이제 요청 받을 준비가 됐는지"를 확인하는 검사. 준비가 끝나야 로드밸런서가 요청을 보낸다.',
  },
  'scale-up': {
    term: '스케일 업',
    en: 'scale up (vertical scaling)',
    reading: '스케일 업',
    plain:
      '서버 한 대를 더 좋은 사양(CPU·메모리)으로 바꿔 감당량을 늘리는 것. 쉽지만 한계와 비용이 가파르게 오른다.',
  },
  'scale-out': {
    term: '스케일 아웃',
    en: 'scale out (horizontal scaling)',
    reading: '스케일 아웃',
    plain:
      '같은 서버를 여러 대로 늘려 나눠 처리하는 것. 거의 끝없이 늘릴 수 있지만 서버가 상태를 갖지 않게 만들어야 한다.',
  },
  autoscaling: {
    term: '오토스케일링',
    en: 'autoscaling',
    reading: '오토스케일링',
    plain: 'CPU 사용률이나 요청 수 같은 지표를 보고 서버 대수를 자동으로 늘리고 줄이는 것.',
  },
  'read-replica': {
    term: '읽기 복제본',
    en: 'read replica',
    reading: '리드 레플리카',
    plain:
      '원본 DB의 내용을 계속 복사해 두는 읽기 전용 DB. 조회를 여기로 나눠 원본 부담을 덜어 준다.',
  },
  'cold-start': {
    term: '콜드 스타트',
    en: 'cold start',
    reading: '콜드 스타트',
    plain: '새 서버나 함수가 처음 켜질 때 준비하느라 첫 요청이 느려지는 현상.',
  },
  observability: {
    term: '관측 가능성',
    en: 'observability',
    reading: '옵저버빌리티',
    plain:
      '서비스 밖에서 보이는 정보(지표·로그·추적)만으로 안에서 무슨 일이 일어나는지 알아낼 수 있는 정도.',
  },
  metric: {
    term: '지표',
    en: 'metric',
    reading: '메트릭',
    plain:
      '시간에 따라 재는 숫자. 초당 요청 수, 오류율, 응답 시간, CPU 사용률처럼 그래프로 그릴 수 있는 값.',
  },
  'structured-log': {
    term: '구조화된 로그',
    en: 'structured logging',
    reading: '스트럭처드 로그',
    plain:
      '로그를 사람이 읽는 문장 대신 { "level": "error", "userId": 7 } 처럼 칸이 정해진 데이터로 남기는 것. 검색과 집계가 쉬워진다.',
  },
  'distributed-tracing': {
    term: '분산 추적',
    en: 'distributed tracing',
    reading: '디스트리뷰티드 트레이싱',
    plain:
      '요청 하나가 여러 서비스를 거쳐 가는 길을 하나의 ID로 이어 붙여, 어디서 얼마나 걸렸는지 보는 것.',
  },
  percentile: {
    term: '백분위수',
    en: 'percentile (p95, p99)',
    reading: '퍼센타일',
    plain:
      '값을 줄 세웠을 때 몇 % 지점의 값. p99 응답 시간 500ms는 "100명 중 99명은 500ms 안에 받았다"는 뜻이다.',
  },
  'sli-slo': {
    term: 'SLI·SLO',
    en: 'Service Level Indicator / Objective',
    reading: '에스엘아이·에스엘오',
    plain:
      'SLI는 서비스 품질을 재는 지표(예: 성공한 요청 비율), SLO는 그 지표의 목표(예: 한 달 동안 99.9%).',
  },
  'error-budget': {
    term: '에러 예산',
    en: 'error budget',
    reading: '에러 버짓',
    plain:
      '목표(SLO)를 지키는 선에서 허용되는 실패의 양. 99.9% 목표라면 한 달에 약 43분까지는 실패해도 된다.',
  },
  kubernetes: {
    term: '쿠버네티스',
    en: 'Kubernetes (K8s)',
    reading: '쿠버네티스 (케이에이츠)',
    plain:
      '여러 서버에 컨테이너를 알아서 배치하고, 죽으면 다시 띄우고, 늘리고 줄여 주는 컨테이너 운영 도구.',
  },
  orchestration: {
    term: '오케스트레이션',
    en: 'container orchestration',
    reading: '오케스트레이션',
    plain:
      '많은 컨테이너를 어느 서버에 몇 개 띄울지, 죽으면 어떻게 할지 등을 자동으로 지휘하는 것. 지휘자가 악단을 이끄는 것에 빗댄 말.',
  },
  pod: {
    term: '파드',
    en: 'Pod',
    reading: '파드',
    plain:
      '쿠버네티스가 띄우는 가장 작은 단위. 컨테이너 하나(가끔 몇 개)를 감싼 묶음이고, 언제든 사라졌다 새로 생길 수 있다.',
  },
  'k8s-service': {
    term: '서비스',
    en: 'Kubernetes Service',
    reading: '서비스',
    plain: '계속 바뀌는 파드들 앞에 붙는 고정된 이름과 주소. 요청을 살아 있는 파드들에 나눠 준다.',
  },
  ingress: {
    term: '인그레스',
    en: 'Ingress',
    reading: '인그레스',
    plain:
      '바깥에서 들어오는 HTTP 요청을 도메인·경로에 따라 안쪽 서비스로 보내 주는 규칙. 클러스터의 리버스 프록시 역할.',
  },
  declarative: {
    term: '선언형',
    en: 'declarative',
    reading: '디클레러티브',
    plain:
      '"이렇게 해라"를 순서대로 시키는 대신 "이런 상태여야 한다"를 적어 두면, 도구가 알아서 그 상태로 맞추는 방식.',
  },
  iaas: {
    term: 'IaaS',
    en: 'Infrastructure as a Service',
    reading: '아이에스 (이아스)',
    plain:
      '서버·네트워크·저장소 같은 기반만 빌려 주는 클라우드. 운영체제부터 위는 내가 관리한다. 예: EC2 가상 서버.',
  },
  paas: {
    term: 'PaaS',
    en: 'Platform as a Service',
    reading: '파스',
    plain:
      '코드만 올리면 서버·운영체제·실행 환경은 클라우드가 관리해 주는 서비스. 예: Vercel, Heroku.',
  },
  saas: {
    term: 'SaaS',
    en: 'Software as a Service',
    reading: '사스',
    plain: '완성된 프로그램을 인터넷으로 빌려 쓰는 것. 예: Gmail, Slack, Notion.',
  },
  serverless: {
    term: '서버리스',
    en: 'serverless',
    reading: '서버리스',
    plain:
      '서버를 직접 띄우고 관리하지 않고, 요청이 올 때만 코드가 실행되고 실행한 만큼만 돈을 내는 방식. 서버가 없는 게 아니라 안 보이는 것이다.',
  },
  'object-storage': {
    term: '객체 저장소',
    en: 'object storage',
    reading: '오브젝트 스토리지',
    plain:
      '파일을 이름(키)으로 넣고 꺼내는 거대한 저장 공간. 이미지·동영상·백업처럼 큰 파일을 싸고 튼튼하게 보관한다. 예: S3.',
  },
  'managed-service': {
    term: '관리형 서비스',
    en: 'managed service',
    reading: '매니지드 서비스',
    plain:
      '설치·백업·업데이트·장애 대응 같은 운영을 클라우드가 대신 해 주는 서비스. 예: 관리형 DB(RDS).',
  },
  region: {
    term: '리전',
    en: 'region',
    reading: '리전',
    plain: '클라우드 회사가 데이터센터를 모아 둔 지역. 서울 리전, 도쿄 리전처럼 나뉜다.',
  },
  'availability-zone': {
    term: '가용 영역',
    en: 'Availability Zone',
    reading: '에이지 (가용 영역)',
    plain:
      '한 리전 안에서 전기·네트워크가 서로 분리된 데이터센터 묶음. 한 곳이 멈춰도 다른 곳은 살아 있게 나눠 둔다.',
  },
  'operating-system': {
    term: '운영체제',
    en: 'operating system (OS)',
    reading: '오에스',
    plain:
      '컴퓨터의 CPU·메모리·디스크를 여러 프로그램이 나눠 쓰도록 관리하는 기본 소프트웨어. 윈도우, macOS, 리눅스.',
  },
  program: {
    term: '프로그램',
    en: 'program',
    reading: '프로그램',
    plain: '디스크에 저장된 실행 파일. 아직 실행되지 않은, 가만히 있는 코드 묶음이다.',
  },
  cpu: {
    term: 'CPU',
    en: 'central processing unit',
    reading: '시피유',
    plain:
      '컴퓨터에서 계산을 맡는 부품. 메모리보다 훨씬 빨라서, 자주 쓰는 값을 바로 옆의 작은 저장소(CPU 캐시)에 가져다 두고 쓴다.',
  },
  process: {
    term: '프로세스',
    en: 'process',
    reading: '프로세스',
    plain:
      '실행 중인 프로그램. 운영체제가 메모리 공간을 따로 떼어 주고, 다른 프로세스와 서로 침범하지 못하게 한다.',
  },
  thread: {
    term: '스레드',
    en: 'thread',
    reading: '스레드',
    plain:
      '한 프로세스 안에서 실제로 코드를 실행하는 흐름. 한 프로세스에 여러 스레드가 있으면 메모리를 함께 쓰며 동시에 일한다.',
  },
  'context-switch': {
    term: '컨텍스트 스위칭',
    en: 'context switch',
    reading: '컨텍스트 스위칭',
    plain:
      'CPU가 하던 일을 잠시 멈추고 다른 프로세스·스레드로 바꿔 탈 때, 하던 상태를 저장하고 새 상태를 불러오는 일.',
  },
  'stack-memory': {
    term: '스택',
    en: 'stack',
    reading: '스택',
    plain:
      '함수를 부를 때마다 지역 변수와 돌아갈 위치를 차곡차곡 쌓는 메모리. 스레드마다 하나씩 따로 있다.',
  },
  'heap-memory': {
    term: '힙',
    en: 'heap',
    reading: '힙',
    plain:
      '프로그램이 실행 중에 필요할 때 크게 떼어 쓰는 메모리. 한 프로세스의 스레드들이 함께 쓴다.',
  },
  ipc: {
    term: 'IPC',
    en: 'Inter-Process Communication',
    reading: '아이피씨',
    plain:
      '서로 메모리를 나누지 않는 프로세스끼리 데이터를 주고받는 방법. 파이프, 소켓, 공유 메모리, 메시지 큐 등.',
  },
  'race-condition': {
    term: '경쟁 상태',
    en: 'race condition',
    reading: '레이스 컨디션',
    plain:
      '여러 실행 흐름이 같은 데이터를 동시에 고칠 때, 누가 먼저 하느냐에 따라 결과가 달라지는 문제.',
  },
  'critical-section': {
    term: '임계 구역',
    en: 'critical section',
    reading: '크리티컬 섹션',
    plain: '공유 데이터를 고치는 코드 부분. 한 번에 하나만 들어가야 안전하다.',
  },
  mutex: {
    term: '뮤텍스',
    en: 'mutex (mutual exclusion)',
    reading: '뮤텍스',
    plain:
      '임계 구역에 한 번에 하나만 들어가게 하는 자물쇠. 잠근 쪽이 열어야 다음 사람이 들어간다.',
  },
  semaphore: {
    term: '세마포어',
    en: 'semaphore',
    reading: '세마포어',
    plain:
      '동시에 들어갈 수 있는 수를 세는 열쇠 묶음. 열쇠가 N개면 N명까지 들어가고, 다 쓰면 기다린다.',
  },
  atomic: {
    term: '원자적 연산',
    en: 'atomic operation',
    reading: '아토믹',
    plain: '중간에 끼어들 틈 없이 한 번에 끝나는 연산. 읽고-고치고-쓰기가 쪼개지지 않는다.',
  },
  'condition-variable': {
    term: '조건 변수',
    en: 'condition variable',
    reading: '컨디션 변수',
    plain: '"조건이 될 때까지 자고 있다가, 누가 깨워 주면 일어나는" 대기 장치. 뮤텍스와 함께 쓴다.',
  },
  deadlock: {
    term: '교착 상태',
    en: 'deadlock',
    reading: '데드락',
    plain: '둘 이상이 서로 상대가 가진 것을 기다리느라 아무도 앞으로 못 나가고 영원히 멈춘 상태.',
  },
  starvation: {
    term: '기아 상태',
    en: 'starvation',
    reading: '스타베이션',
    plain:
      '다른 것들에게 계속 밀려서, 특정 작업이 자원을 오랫동안(어쩌면 영원히) 받지 못하는 상태.',
  },
  livelock: {
    term: '라이브락',
    en: 'livelock',
    reading: '라이브락',
    plain:
      '서로 양보만 계속하느라 움직이고는 있는데 아무 일도 진척되지 않는 상태. 좁은 복도에서 서로 같은 쪽으로 비켜 주는 것과 같다.',
  },
  'lock-timeout': {
    term: '락 타임아웃',
    en: 'lock timeout',
    reading: '락 타임아웃',
    plain: '자물쇠를 정해진 시간 안에 얻지 못하면 기다리기를 포기하고 실패로 처리하는 것.',
  },
  'virtual-memory': {
    term: '가상 메모리',
    en: 'virtual memory',
    reading: '버추얼 메모리',
    plain:
      '프로세스마다 "나 혼자 큰 메모리를 다 쓴다"고 보이게 해 주는 운영체제의 기법. 실제 메모리 위치는 운영체제가 뒤에서 연결해 준다.',
  },
  paging: {
    term: '페이징',
    en: 'paging',
    reading: '페이징',
    plain:
      '메모리를 같은 크기(보통 4KB)의 조각(페이지)으로 나눠, 가상 주소의 조각을 실제 메모리의 아무 빈 조각에나 연결하는 방식.',
  },
  'page-table': {
    term: '페이지 테이블',
    en: 'page table',
    reading: '페이지 테이블',
    plain:
      '"가상 주소의 몇 번 페이지가 실제 메모리의 몇 번 칸에 있다"를 적어 둔 주소록. 프로세스마다 하나씩 있다.',
  },
  'page-fault': {
    term: '페이지 폴트',
    en: 'page fault',
    reading: '페이지 폴트',
    plain: '필요한 페이지가 지금 실제 메모리에 없어서, 운영체제가 디스크에서 가져와야 하는 상황.',
  },
  swap: {
    term: '스왑',
    en: 'swap',
    reading: '스왑',
    plain:
      '메모리가 모자랄 때 잘 안 쓰는 페이지를 디스크로 잠시 내려 두는 공간. 디스크는 느려서 많이 쓰면 컴퓨터가 크게 느려진다.',
  },
  tlb: {
    term: 'TLB',
    en: 'Translation Lookaside Buffer',
    reading: '티엘비',
    plain:
      '최근에 바꾼 "가상 주소 → 실제 주소" 결과를 기억해 두는 CPU 안의 작은 캐시. 매번 페이지 테이블을 보지 않아도 되게 한다.',
  },
  lru: {
    term: 'LRU',
    en: 'Least Recently Used',
    reading: '엘알유',
    plain:
      '자리가 모자랄 때 "가장 오래전에 쓴 것"부터 내보내는 규칙. 캐시와 페이지 교체에서 널리 쓴다.',
  },
  thrashing: {
    term: '스래싱',
    en: 'thrashing',
    reading: '스래싱',
    plain:
      '메모리가 너무 모자라 페이지를 디스크로 내렸다 올렸다 하는 데 시간을 다 써서, 실제 일은 거의 못 하는 상태.',
  },
  oom: {
    term: 'OOM',
    en: 'Out Of Memory',
    reading: '오오엠 (아웃 오브 메모리)',
    plain:
      '메모리가 바닥난 상태. 리눅스는 이때 메모리를 많이 쓰는 프로세스를 강제로 끝내기도 한다(OOM 킬러).',
  },
  'cpu-scheduling': {
    term: 'CPU 스케줄링',
    en: 'CPU scheduling',
    reading: '씨피유 스케줄링',
    plain:
      '실행을 기다리는 여러 프로세스·스레드 중 다음에 누구에게 CPU를 줄지 정하는 운영체제의 일.',
  },
  preemption: {
    term: '선점',
    en: 'preemption',
    reading: '프리엠션',
    plain:
      '실행 중인 작업을 운영체제가 중간에 멈추고 다른 작업에게 CPU를 넘기는 것. 비선점은 스스로 내려놓을 때까지 기다린다.',
  },
  'time-slice': {
    term: '타임 슬라이스',
    en: 'time slice (quantum)',
    reading: '타임 슬라이스',
    plain: '한 작업이 한 번에 CPU를 쓸 수 있도록 정해 준 짧은 시간. 다 쓰면 다음 작업 차례가 된다.',
  },
  'round-robin': {
    term: '라운드 로빈',
    en: 'round robin',
    reading: '라운드 로빈',
    plain: '모든 작업에게 같은 길이의 시간을 차례대로 돌아가며 주는 방식.',
  },
  'convoy-effect': {
    term: '호위 효과',
    en: 'convoy effect',
    reading: '컨보이 이펙트',
    plain:
      '오래 걸리는 작업 하나가 앞에 있어서, 금방 끝날 작업들이 줄줄이 뒤에서 오래 기다리는 현상.',
  },
  blocking: {
    term: '블로킹',
    en: 'blocking',
    reading: '블로킹',
    plain: '함수를 부르면 그 일이 끝날 때까지 돌아오지 않고 멈춰서 기다리는 것.',
  },
  'non-blocking': {
    term: '논블로킹',
    en: 'non-blocking',
    reading: '논블로킹',
    plain:
      '함수를 부르면 일이 안 끝났어도 바로 돌아오는 것. "아직 안 됐어요"라고 답하고, 그동안 다른 일을 할 수 있다.',
  },
  synchronous: {
    term: '동기',
    en: 'synchronous',
    reading: '싱크로너스',
    plain: '일을 시킨 쪽이 결과를 직접 챙기는 방식. 끝났는지 스스로 확인하고 다음으로 넘어간다.',
  },
  asynchronous: {
    term: '비동기',
    en: 'asynchronous',
    reading: '에이싱크로너스',
    plain:
      '일을 시켜 놓고 결과는 나중에 알림(콜백, 이벤트, Promise)으로 받는 방식. 기다리는 동안 다른 일을 한다.',
  },
  'async-replication': {
    term: '비동기 복제',
    en: 'asynchronous replication',
    reading: '에이싱크로너스 레플리케이션',
    plain:
      '원본에 적자마자 성공이라고 답하고, 사본에는 뒤따라 보내는 방식. 빠르지만 사본이 조금 늦고, 원본이 갑자기 죽으면 마지막 몇 줄을 잃을 수 있다.',
  },
  'io-multiplexing': {
    term: 'I/O 멀티플렉싱',
    en: 'I/O multiplexing',
    reading: '아이오 멀티플렉싱',
    plain:
      '스레드 하나가 여러 연결을 한꺼번에 지켜보다가, 준비된 것만 골라 처리하는 방법. select, epoll, kqueue 등.',
  },
  'event-loop': {
    term: '이벤트 루프',
    en: 'event loop',
    reading: '이벤트 루프',
    plain:
      '"처리할 일이 생겼나?"를 계속 확인하며, 준비된 일의 콜백을 하나씩 실행하는 반복. Node.js와 브라우저 자바스크립트의 핵심.',
  },
  'thread-pool': {
    term: '스레드 풀',
    en: 'thread pool',
    reading: '스레드 풀',
    plain: '스레드를 일마다 새로 만들지 않고 미리 몇 개 만들어 두고 돌려 쓰는 것.',
  },
  kernel: {
    term: '커널',
    en: 'kernel',
    reading: '커널',
    plain:
      '운영체제의 핵심 부분. 하드웨어(CPU, 메모리, 디스크, 네트워크)를 직접 다루고, 프로그램들이 나눠 쓰도록 관리한다.',
  },
  'user-mode': {
    term: '사용자 모드',
    en: 'user mode',
    reading: '유저 모드',
    plain:
      '일반 프로그램이 도는 제한된 상태. 하드웨어를 직접 만지거나 다른 프로그램 메모리를 볼 수 없다.',
  },
  'kernel-mode': {
    term: '커널 모드',
    en: 'kernel mode',
    reading: '커널 모드',
    plain: '운영체제(커널)가 도는 상태. 모든 명령과 하드웨어에 접근할 수 있다.',
  },
  'system-call': {
    term: '시스템 콜',
    en: 'system call',
    reading: '시스템 콜',
    plain:
      '프로그램이 운영체제에 "파일 읽어 줘", "네트워크로 보내 줘"처럼 권한이 필요한 일을 부탁하는 공식 창구.',
    example: 'read, write, open, fork, socket',
  },
  interrupt: {
    term: '인터럽트',
    en: 'interrupt',
    reading: '인터럽트',
    plain:
      '하드웨어나 프로그램이 CPU에 "지금 하던 일 잠깐 멈추고 이것 좀 처리해"라고 끼어드는 신호.',
    example: '키보드 입력, 네트워크 패킷 도착, 타이머',
  },
  'file-descriptor': {
    term: '파일 디스크립터',
    en: 'file descriptor',
    reading: '파일 디스크립터',
    plain:
      '프로그램이 연 파일·소켓 등을 가리키는 번호표. 운영체제가 주고, 프로그램은 이 번호로 읽고 쓴다.',
    example: '0 표준 입력, 1 표준 출력, 2 표준 에러',
  },
  'memory-hierarchy': {
    term: '메모리 계층',
    en: 'memory hierarchy',
    reading: '메모리 하이어라키',
    plain:
      '빠르지만 작고 비싼 저장소(레지스터, CPU 캐시)부터 느리지만 크고 싼 저장소(RAM, SSD, 디스크)까지 층층이 쌓은 구조.',
  },
  locality: {
    term: '지역성',
    en: 'locality',
    reading: '로컬리티',
    plain:
      '프로그램이 방금 쓴 데이터를 곧 다시 쓰고(시간 지역성), 가까이 있는 데이터를 이어서 쓰는(공간 지역성) 경향. 캐시가 잘 맞는 이유.',
  },
  'cache-line': {
    term: '캐시 라인',
    en: 'cache line',
    reading: '캐시 라인',
    plain:
      'CPU 캐시가 메모리에서 데이터를 가져오는 단위. 보통 64바이트라서 1바이트만 필요해도 주변까지 함께 가져온다.',
  },
  'cache-hit': {
    term: '캐시 적중',
    en: 'cache hit / miss',
    reading: '캐시 히트 / 미스',
    plain: '찾는 데이터가 캐시에 있으면 적중(히트), 없어서 더 느린 곳까지 가야 하면 실패(미스).',
  },
  scope: {
    term: '스코프',
    en: 'scope',
    reading: '스코프',
    plain:
      '변수 이름이 통하는 범위. 같은 이름도 어느 블록·함수 안에 있느냐에 따라 다른 변수가 된다.',
  },
  'execution-context': {
    term: '실행 컨텍스트',
    en: 'execution context',
    reading: '익스큐션 컨텍스트',
    plain:
      '코드가 실행될 때 자바스크립트 엔진이 만드는 "작업 환경". 그 안에서 쓸 수 있는 변수, this 값 등을 담는다.',
  },
  hoisting: {
    term: '호이스팅',
    en: 'hoisting',
    reading: '호이스팅',
    plain:
      '변수·함수 선언이 코드 맨 위로 끌어올려진 것처럼 동작하는 현상. 실제로 옮겨지는 게 아니라, 실행 전에 선언부터 먼저 등록되기 때문.',
  },
  tdz: {
    term: 'TDZ',
    en: 'Temporal Dead Zone',
    reading: '티디지, 일시적 사각지대',
    plain:
      'let·const 변수가 선언은 등록됐지만 아직 값이 정해지지 않아 접근하면 오류가 나는 구간. 블록 시작부터 선언문까지.',
  },
  closure: {
    term: '클로저',
    en: 'closure',
    reading: '클로저',
    plain:
      '함수가 자신이 만들어진 곳의 변수를 기억해서, 그 바깥 함수가 끝난 뒤에도 그 변수를 계속 쓸 수 있는 것.',
  },
  'garbage-collection': {
    term: '가비지 컬렉션',
    en: 'garbage collection',
    reading: '가비지 컬렉션, 지씨',
    plain:
      '더 이상 아무도 쓰지 않는 메모리를 엔진이 알아서 찾아 비우는 것. 누가 참조하고 있으면 지워지지 않는다.',
  },
  'call-stack': {
    term: '콜 스택',
    en: 'call stack',
    reading: '콜 스택',
    plain:
      '지금 실행 중인 함수들을 쌓아 두는 곳. 함수를 부르면 위에 쌓이고, 끝나면 빠진다. 자바스크립트는 이 스택이 하나뿐이다.',
  },
  callback: {
    term: '콜백',
    en: 'callback',
    reading: '콜백',
    plain: '"이 일이 끝나면 이 함수를 불러 줘"라며 다른 함수에 넘겨주는 함수.',
  },
  promise: {
    term: 'Promise',
    en: 'Promise',
    reading: '프로미스',
    plain:
      '"나중에 결과를 줄게"라는 약속 객체. 대기(pending) → 성공(fulfilled) 또는 실패(rejected) 중 하나로 한 번만 정해진다.',
  },
  'async-await': {
    term: 'async/await',
    en: 'async/await',
    reading: '에이싱크 어웨이트',
    plain:
      'Promise를 위에서 아래로 읽히는 코드처럼 쓰게 해 주는 문법. await에서 결과가 올 때까지 그 함수만 잠시 멈춘다.',
  },
  'task-queue': {
    term: '태스크 큐',
    en: 'task queue (macrotask)',
    reading: '태스크 큐, 매크로태스크',
    plain:
      'setTimeout, 클릭 같은 이벤트의 콜백이 차례를 기다리는 줄. 이벤트 루프가 한 번에 하나씩 꺼낸다.',
  },
  microtask: {
    term: '마이크로태스크',
    en: 'microtask',
    reading: '마이크로태스크',
    plain:
      'Promise의 then·await 다음 코드가 기다리는 우선순위 높은 줄. 지금 코드가 끝나면 태스크보다 먼저, 비워질 때까지 전부 실행된다.',
  },
  this: {
    term: 'this',
    en: 'this',
    reading: '디스',
    plain:
      '함수 안에서 "지금 나를 부른 주인"을 가리키는 값. 함수를 어떻게 불렀느냐에 따라 달라진다.',
  },
  'arrow-function': {
    term: '화살표 함수',
    en: 'arrow function',
    reading: '애로우 펑션',
    plain: '() => {} 모양의 짧은 함수. 자기 this가 없어서 바깥의 this를 그대로 쓴다.',
  },
  'strict-mode': {
    term: '엄격 모드',
    en: 'strict mode',
    reading: '스트릭트 모드',
    plain:
      '실수하기 쉬운 문법을 오류로 막는 자바스크립트 실행 방식. 모듈과 클래스 안은 자동으로 엄격 모드다.',
  },
  prototype: {
    term: '프로토타입',
    en: 'prototype',
    reading: '프로토타입',
    plain:
      '객체가 "모르는 속성은 여기서 찾아"라고 연결해 둔 다른 객체. 자바스크립트의 상속은 이 연결로 이뤄진다.',
  },
  'prototype-chain': {
    term: '프로토타입 체인',
    en: 'prototype chain',
    reading: '프로토타입 체인',
    plain:
      '속성을 찾을 때 자기 자신 → 프로토타입 → 그 프로토타입 … 순서로 null을 만날 때까지 따라가는 연결.',
  },
  primitive: {
    term: '원시값',
    en: 'primitive',
    reading: '프리미티브',
    plain:
      '더 쪼갤 수 없는 기본 값. 숫자, 문자열, 불리언, null, undefined, bigint, symbol. 바꿀 수 없고, 복사하면 값 자체가 복사된다.',
  },
  'reference-value': {
    term: '참조값',
    en: 'reference',
    reading: '레퍼런스',
    plain:
      '객체·배열·함수처럼 메모리 어딘가에 있는 값을 가리키는 주소. 복사하면 주소만 복사되어 같은 객체를 함께 보게 된다.',
  },
  'type-coercion': {
    term: '형 변환',
    en: 'type coercion',
    reading: '타입 코어션',
    plain:
      '자바스크립트가 비교·계산할 때 값을 다른 타입으로 알아서 바꾸는 것. 예: "1" == 1 이 true.',
  },
  'shallow-copy': {
    term: '얕은 복사',
    en: 'shallow copy',
    reading: '섈로 카피',
    plain: '겉 한 겹만 새로 만들고, 안에 든 객체는 원본과 같은 것을 함께 가리키는 복사.',
  },
  'deep-copy': {
    term: '깊은 복사',
    en: 'deep copy',
    reading: '딥 카피',
    plain: '안에 든 객체까지 전부 새로 만들어, 원본과 완전히 따로 노는 복사.',
  },
  immutability: {
    term: '불변성',
    en: 'immutability',
    reading: '이뮤터빌리티',
    plain:
      '값을 직접 고치지 않고, 바꾼 내용을 담은 새 값을 만드는 방식. 무엇이 바뀌었는지 비교하기 쉬워진다.',
  },
  typescript: {
    term: 'TypeScript',
    en: 'TypeScript',
    reading: '타입스크립트',
    plain:
      '자바스크립트에 타입 표시를 더한 언어. 실행 전에 타입 오류를 잡고, 실행할 때는 타입을 지운 자바스크립트로 바뀐다.',
  },
  'type-inference': {
    term: '타입 추론',
    en: 'type inference',
    reading: '타입 인퍼런스',
    plain: '타입을 적지 않아도 값을 보고 컴파일러가 알아서 타입을 정하는 것.',
  },
  generic: {
    term: '제네릭',
    en: 'generic',
    reading: '제네릭',
    plain:
      '타입을 나중에 정하는 빈칸을 둔 함수·타입. 쓰는 쪽이 타입을 넣으면 그 타입에 맞게 검사된다. 예: 타입스크립트의 Array<string>, 자바의 List<String>.',
  },
  'type-narrowing': {
    term: '타입 좁히기',
    en: 'narrowing',
    reading: '내로잉',
    plain:
      'if, typeof, in 같은 검사를 통과한 곳에서 컴파일러가 타입을 더 구체적으로 알아차리는 것.',
  },
  module: {
    term: '모듈',
    en: 'module',
    reading: '모듈',
    plain:
      '자기만의 스코프를 가진 코드 파일 하나. 밖에 보여 줄 것만 내보내고(export), 필요한 것만 가져와(import) 쓴다.',
  },
  esm: {
    term: 'ES 모듈',
    en: 'ECMAScript Modules (ESM)',
    reading: '이에스 모듈, 이에스엠',
    plain:
      'import/export 문법을 쓰는 자바스크립트 표준 모듈 방식. 브라우저와 Node.js 모두 지원한다.',
  },
  commonjs: {
    term: 'CommonJS',
    en: 'CommonJS',
    reading: '커먼제이에스',
    plain:
      'require()와 module.exports를 쓰는 Node.js의 옛 모듈 방식. 실행하면서 그때그때 파일을 불러온다.',
  },
  bundler: {
    term: '번들러',
    en: 'bundler',
    reading: '번들러',
    plain:
      '여러 파일로 나뉜 코드를 브라우저가 받기 좋게 몇 개의 파일로 묶고 줄여 주는 도구. webpack, Vite, esbuild 등.',
  },
  'tree-shaking': {
    term: '트리 셰이킹',
    en: 'tree shaking',
    reading: '트리 셰이킹',
    plain:
      '나무를 흔들어 마른 잎을 떨어뜨리듯, 가져왔지만 실제로 쓰지 않는 코드를 번들에서 빼는 것.',
  },
  'code-splitting': {
    term: '코드 분할',
    en: 'code splitting',
    reading: '코드 스플리팅',
    plain:
      '번들을 여러 조각으로 나눠, 지금 화면에 필요한 조각만 먼저 받고 나머지는 필요할 때 받는 것.',
  },
  heap: {
    term: '힙',
    en: 'heap',
    reading: '힙',
    plain:
      '객체·배열처럼 크기가 정해지지 않은 값이 저장되는 메모리 공간. 가비지 컬렉터가 정리한다.',
  },
  'memory-leak': {
    term: '메모리 누수',
    en: 'memory leak',
    reading: '메모리 리크',
    plain:
      '더 이상 쓰지 않는 메모리가 어딘가에서 계속 참조되어 지워지지 않고 쌓이는 것. 오래 켜 둘수록 느려지거나 멈춘다.',
  },
  cssom: {
    term: 'CSSOM',
    en: 'CSS Object Model',
    reading: '씨에스에스오엠',
    plain:
      'CSS를 브라우저가 읽어서 만든 "어떤 요소에 어떤 스타일" 정리표. DOM과 합쳐져 화면을 그리는 데 쓰인다.',
  },
  'render-tree': {
    term: '렌더 트리',
    en: 'render tree',
    reading: '렌더 트리',
    plain: 'DOM과 CSSOM을 합쳐 화면에 실제로 보일 요소만 모은 트리. display: none인 요소는 빠진다.',
  },
  reflow: {
    term: '리플로우',
    en: 'reflow (layout)',
    reading: '리플로우, 레이아웃',
    plain:
      '요소들의 위치와 크기를 다시 계산하는 일. 한 요소가 커지면 주변까지 다시 계산해야 해서 비싸다.',
  },
  repaint: {
    term: '리페인트',
    en: 'repaint',
    reading: '리페인트',
    plain: '위치·크기는 그대로 두고 색, 그림자 같은 겉모습만 다시 칠하는 일. 리플로우보다 싸다.',
  },
  compositing: {
    term: '합성',
    en: 'compositing',
    reading: '컴포지팅',
    plain:
      '따로 그려 둔 여러 층(레이어)을 겹쳐 최종 화면을 만드는 일. transform, opacity 변경은 이 단계만 다시 해서 빠르다.',
  },
  component: {
    term: '컴포넌트',
    en: 'component',
    reading: '컴포넌트',
    plain: '화면의 한 조각(버튼, 카드, 목록)을 그리는 함수. 조각을 조립해 화면 전체를 만든다.',
  },
  props: {
    term: 'props',
    en: 'props',
    reading: '프롭스',
    plain: '부모 컴포넌트가 자식에게 넘겨주는 값. 자식은 읽기만 한다.',
  },
  'react-state': {
    term: 'state',
    en: 'state',
    reading: '스테이트, 상태',
    plain: '컴포넌트가 스스로 기억하고 바꾸는 값. 바뀌면 React가 그 컴포넌트를 다시 그린다.',
  },
  'virtual-dom': {
    term: '가상 DOM',
    en: 'virtual DOM',
    reading: '버추얼 돔',
    plain:
      '화면이 어떻게 생겨야 하는지를 담은 가벼운 자바스크립트 객체 트리. 진짜 DOM을 바꾸기 전에 이걸로 먼저 비교한다.',
  },
  reconciliation: {
    term: '재조정',
    en: 'reconciliation',
    reading: '리컨실리에이션',
    plain:
      '이전 화면 설계도와 새 설계도를 비교해, 진짜 DOM에서 바꿔야 할 최소한의 부분을 찾는 React의 과정.',
  },
  hook: {
    term: '훅',
    en: 'hook',
    reading: '훅',
    plain:
      'use로 시작하는 React 함수. 함수 컴포넌트에서 state를 기억하거나(useState) 화면 밖 일을 하는(useEffect) 기능을 걸어 쓴다.',
  },
  'side-effect': {
    term: '부수 효과',
    en: 'side effect',
    reading: '사이드 이펙트',
    plain:
      '돌려줄 값을 만드는 것 말고 바깥에 영향을 주는 일. 서버 요청, 타이머, DOM 직접 조작, 바깥 변수나 리스트 고치기 등.',
  },
  'react-context': {
    term: 'Context',
    en: 'Context',
    reading: '컨텍스트',
    plain:
      '값을 props로 한 단계씩 넘기지 않고, 아래 어디서든 바로 꺼내 쓰게 하는 React 기능. 테마, 로그인 사용자 등에 쓴다.',
  },
  'prop-drilling': {
    term: 'props 드릴링',
    en: 'prop drilling',
    reading: '프롭 드릴링',
    plain:
      '깊은 자식에게 값을 주려고, 그 값을 쓰지도 않는 중간 컴포넌트들이 props로 계속 넘겨주기만 하는 상황.',
  },
  'server-state': {
    term: '서버 상태',
    en: 'server state',
    reading: '서버 스테이트',
    plain:
      '서버에 원본이 있고 화면은 그 복사본을 잠시 들고 있는 데이터. 오래되면 다시 가져와야 한다. 예: 게시글 목록.',
  },
  csr: {
    term: 'CSR',
    en: 'Client-Side Rendering',
    reading: '씨에스알, 클라이언트 사이드 렌더링',
    plain: '거의 빈 HTML을 받은 뒤, 브라우저가 자바스크립트를 실행해 화면을 만드는 방식.',
  },
  ssr: {
    term: 'SSR',
    en: 'Server-Side Rendering',
    reading: '에스에스알, 서버 사이드 렌더링',
    plain: '요청이 올 때마다 서버가 화면 HTML을 다 만들어 보내는 방식. 받자마자 내용이 보인다.',
  },
  ssg: {
    term: 'SSG',
    en: 'Static Site Generation',
    reading: '에스에스지, 정적 사이트 생성',
    plain: '빌드할 때 HTML을 미리 다 만들어 두고, 요청이 오면 만들어 둔 파일을 그대로 주는 방식.',
  },
  isr: {
    term: 'ISR',
    en: 'Incremental Static Regeneration',
    reading: '아이에스알',
    plain:
      '미리 만든 정적 페이지를 정해진 시간이 지나거나 요청이 있을 때 뒤에서 새로 만들어 바꿔 끼우는 방식.',
  },
  hydration: {
    term: '하이드레이션',
    en: 'hydration',
    reading: '하이드레이션',
    plain:
      '서버가 보낸 HTML에 브라우저의 자바스크립트가 이벤트와 상태를 연결해 "움직이는" 화면으로 만드는 과정. 마른 HTML에 물을 붓는다는 비유.',
  },
  rsc: {
    term: '서버 컴포넌트',
    en: 'React Server Components',
    reading: '서버 컴포넌트, 알에스씨',
    plain:
      '서버에서만 실행되고 결과만 브라우저로 보내는 React 컴포넌트. 자기 자바스크립트 코드는 브라우저로 내려가지 않는다.',
  },
  seo: {
    term: 'SEO',
    en: 'Search Engine Optimization',
    reading: '에스이오, 검색 엔진 최적화',
    plain: '검색 엔진이 페이지 내용을 잘 읽고 검색 결과에 잘 보이게 하는 것.',
  },
  'core-web-vitals': {
    term: 'Core Web Vitals',
    en: 'Core Web Vitals',
    reading: '코어 웹 바이탈',
    plain:
      '구글이 정한 "사용자가 느끼는 웹 속도" 핵심 지표 세 가지. LCP(보이는 속도), INP(반응 속도), CLS(화면 흔들림).',
  },
  lcp: {
    term: 'LCP',
    en: 'Largest Contentful Paint',
    reading: '엘씨피',
    plain: '화면에서 가장 큰 그림이나 글 덩어리가 보이기까지 걸린 시간. 2.5초 이하면 좋음.',
  },
  inp: {
    term: 'INP',
    en: 'Interaction to Next Paint',
    reading: '아이엔피',
    plain:
      '클릭·입력을 한 뒤 화면이 바뀌어 보이기까지 걸린 시간. 페이지에 머무는 동안의 거의 최악 값을 본다. 200ms 이하면 좋음.',
  },
  cls: {
    term: 'CLS',
    en: 'Cumulative Layout Shift',
    reading: '씨엘에스',
    plain: '읽는 도중 요소가 갑자기 밀려 움직인 정도를 점수로 매긴 것. 0.1 이하면 좋음.',
  },
  'lazy-loading': {
    term: '지연 로딩',
    en: 'lazy loading',
    reading: '레이지 로딩',
    plain: '당장 화면에 안 보이는 이미지·코드는 나중에, 필요해질 때 받는 것.',
  },
  lighthouse: {
    term: 'Lighthouse',
    en: 'Lighthouse',
    reading: '라이트하우스',
    plain: '크롬에 들어 있는 페이지 점검 도구. 성능, 접근성, SEO 점수와 고칠 점을 알려 준다.',
  },
  accessibility: {
    term: '웹 접근성',
    en: 'accessibility (a11y)',
    reading: '액세서빌리티, 에이일레븐와이',
    plain: '장애가 있거나 마우스를 못 쓰는 등 어떤 사용자라도 웹을 쓸 수 있게 만드는 것.',
  },
  'semantic-html': {
    term: '시맨틱 HTML',
    en: 'semantic HTML',
    reading: '시맨틱 에이치티엠엘',
    plain: '모양이 아니라 뜻에 맞는 태그를 쓰는 것. 버튼은 button, 제목은 h1~h6, 내비게이션은 nav.',
  },
  'screen-reader': {
    term: '스크린 리더',
    en: 'screen reader',
    reading: '스크린 리더',
    plain:
      '화면의 내용을 소리로 읽어 주는 프로그램. 시각 장애가 있는 사용자가 쓴다. 예: VoiceOver, NVDA.',
  },
  aria: {
    term: 'ARIA',
    en: 'Accessible Rich Internet Applications',
    reading: '아리아',
    plain:
      'HTML 태그만으로 뜻을 전할 수 없을 때, 스크린 리더에 역할과 상태를 알려 주는 속성 모음. 예: aria-label, aria-expanded.',
  },
  wcag: {
    term: 'WCAG',
    en: 'Web Content Accessibility Guidelines',
    reading: '더블유캐그, 위캐그',
    plain: 'W3C가 정한 국제 웹 접근성 기준. 대부분의 나라 법과 기준이 이것을 바탕으로 한다.',
  },
  'unit-test': {
    term: '단위 테스트',
    en: 'unit test',
    reading: '유닛 테스트',
    plain:
      '함수 하나, 컴포넌트 하나처럼 작은 조각만 떼어서 기대한 대로 동작하는지 확인하는 테스트.',
  },
  'integration-test': {
    term: '통합 테스트',
    en: 'integration test',
    reading: '인티그레이션 테스트',
    plain: '여러 조각을 함께 붙여 놓고, 서로 맞물려 제대로 동작하는지 확인하는 테스트.',
  },
  'e2e-test': {
    term: 'E2E 테스트',
    en: 'end-to-end test',
    reading: '이투이 테스트, 엔드 투 엔드',
    plain: '진짜 브라우저를 띄워 사용자처럼 클릭·입력하며 처음부터 끝까지 흐름을 확인하는 테스트.',
  },
  mock: {
    term: '모의 객체',
    en: 'mock',
    reading: '목',
    plain:
      '테스트할 때 진짜 서버·DB·시간 대신 넣는 가짜. 정해 둔 답을 돌려줘서 결과를 예측할 수 있게 한다.',
  },
  'box-model': {
    term: '박스 모델',
    en: 'box model',
    reading: '박스 모델',
    plain:
      '모든 HTML 요소를 내용(content) → 안쪽 여백(padding) → 테두리(border) → 바깥 여백(margin)으로 된 상자로 보는 CSS의 규칙.',
  },
  flexbox: {
    term: 'Flexbox',
    en: 'Flexible Box Layout',
    reading: '플렉스박스',
    plain: '요소들을 한 줄(가로 또는 세로)로 늘어놓고, 간격과 정렬을 쉽게 맞추는 CSS 배치 방식.',
  },
  'css-grid': {
    term: 'CSS Grid',
    en: 'CSS Grid Layout',
    reading: '그리드',
    plain:
      '가로줄과 세로줄을 함께 나눈 격자 위에 요소를 배치하는 CSS 방식. 페이지 전체 틀에 잘 맞는다.',
  },
  'media-query': {
    term: '미디어 쿼리',
    en: 'media query',
    reading: '미디어 쿼리',
    plain: '"화면 너비가 768px 이상이면"처럼 기기 조건에 따라 다른 CSS를 적용하는 문법.',
  },
  specificity: {
    term: '명시도',
    en: 'specificity',
    reading: '스페시피시티',
    plain:
      '같은 요소에 CSS 규칙이 여러 개 걸렸을 때 어느 것이 이기는지 정하는 점수. id > class > 태그 순으로 세다.',
  },
  'layered-architecture': {
    term: '계층형 구조',
    en: 'layered architecture',
    reading: '레이어드 아키텍처',
    plain:
      '코드를 "요청 받기 → 업무 규칙 → 데이터 저장"처럼 역할별 층으로 나누고, 위층이 아래층만 부르게 하는 구조.',
  },
  controller: {
    term: '컨트롤러',
    en: 'controller',
    reading: '컨트롤러',
    plain: 'HTTP 요청을 받아 입력을 확인하고, 서비스에 일을 맡긴 뒤 응답을 만들어 돌려주는 층.',
  },
  'service-layer': {
    term: '서비스 계층',
    en: 'service layer',
    reading: '서비스 레이어',
    plain:
      '"주문하면 재고를 줄이고 결제를 요청한다" 같은 업무 규칙을 담는 층. HTTP나 DB 종류를 모른다.',
  },
  repository: {
    term: '리포지토리',
    en: 'repository',
    reading: '리포지토리',
    plain:
      'DB에 저장하고 꺼내는 일을 맡는 층. 서비스는 "사용자 찾아 줘"라고만 하고 SQL은 여기서 쓴다.',
  },
  'dependency-injection': {
    term: '의존성 주입',
    en: 'dependency injection (DI)',
    reading: '디펜던시 인젝션, 디아이',
    plain:
      '객체가 필요한 부품을 스스로 만들지 않고, 바깥(프레임워크나 생성자)에서 넣어 받는 방식. 부품을 가짜로 바꿔 끼우기 쉬워진다.',
  },
  dto: {
    term: 'DTO',
    en: 'Data Transfer Object',
    reading: '디티오',
    plain:
      '층과 층 사이, 또는 서버와 클라이언트 사이에 데이터를 옮기려고 만든 단순한 객체. 비밀번호처럼 내보내면 안 되는 값을 빼고 담는다.',
  },
  oauth: {
    term: 'OAuth 2.0',
    en: 'OAuth 2.0',
    reading: '오어스 투',
    plain:
      '내 비밀번호를 알려 주지 않고, 다른 서비스에 "내 정보 중 이것만 써도 된다"는 권한을 빌려주는 표준.',
  },
  oidc: {
    term: 'OIDC',
    en: 'OpenID Connect',
    reading: '오아이디씨, 오픈아이디 커넥트',
    plain:
      'OAuth 2.0 위에 "이 사용자가 누구인지" 알려 주는 기능(ID 토큰)을 더한 로그인 표준. 구글·카카오 로그인이 이것을 쓴다. 사람만이 아니라, 배포 작업이 클라우드에 신원을 밝히고 짧은 출입증을 받을 때도 쓴다.',
  },
  'id-token': {
    term: 'ID 토큰',
    en: 'ID token',
    reading: '아이디 토큰',
    plain:
      'OIDC에서 "이 사용자가 누구이고, 언제 로그인했는지"를 담아 서명한 JWT. API 호출용이 아니라 로그인 확인용이다.',
  },
  'authorization-code': {
    term: '인가 코드',
    en: 'authorization code',
    reading: '어소리제이션 코드',
    plain:
      '사용자가 로그인·동의를 마치면 브라우저 주소로 잠깐 전달되는 일회용 교환권. 서버가 이것을 토큰으로 바꾼다.',
  },
  pkce: {
    term: 'PKCE',
    en: 'Proof Key for Code Exchange',
    reading: '픽시',
    plain:
      '인가 코드를 중간에 가로채도 쓸 수 없게, 처음 요청한 쪽만 아는 비밀값으로 교환하게 하는 OAuth 보안 장치.',
  },
  'oauth-scope': {
    term: 'scope',
    en: 'OAuth scope',
    reading: '스코프',
    plain: 'OAuth에서 "어디까지 허락하는지"를 적은 권한 목록. 예: profile, email, calendar.read.',
  },
  'client-secret': {
    term: 'client_secret',
    en: 'client secret',
    reading: '클라이언트 시크릿',
    plain:
      '인가 서버에 등록한 앱의 비밀번호. 교환하러 온 서버가 정말 그 앱인지 확인할 때 쓴다. 브라우저나 휴대폰 앱에는 숨길 수 없어서 넣지 않는다.',
  },
  userinfo: {
    term: 'userinfo',
    en: 'UserInfo endpoint',
    reading: '유저인포',
    plain:
      'access 토큰을 들고 가면 그 사람의 이름, 이메일 같은 정보를 돌려주는 인가 서버의 주소. OIDC가 정한 약속이다.',
  },
  'composition-root': {
    term: 'Composition Root',
    en: 'composition root',
    reading: '컴포지션 루트',
    plain:
      '프로그램이 시작될 때 필요한 부품을 모두 만들어 서로 끼워 주는 한 군데. 나머지 코드는 부품을 만들지 않고 받기만 한다.',
  },
  jwks: {
    term: 'JWKS',
    en: 'JSON Web Key Set',
    reading: '제이더블유케이에스, 지웍스',
    plain:
      '토큰 서명을 확인하는 데 쓰는 공개 키 목록을 JSON으로 공개한 주소. 키를 바꿔도 받는 쪽이 자동으로 새 키를 가져갈 수 있다.',
  },
  redis: {
    term: 'Redis',
    en: 'Redis',
    reading: '레디스',
    plain:
      '데이터를 메모리에 두는 아주 빠른 키-값 저장소. 캐시, 세션, 순위표, 작업 대기열 등에 쓴다.',
  },
  'cache-aside': {
    term: 'Cache-Aside',
    en: 'cache-aside (lazy loading)',
    reading: '캐시 어사이드',
    plain: '먼저 캐시를 보고, 없으면 DB에서 읽어 캐시에 넣어 두는 방식. 가장 흔한 캐시 사용법.',
  },
  'cache-invalidation': {
    term: '캐시 무효화',
    en: 'cache invalidation',
    reading: '캐시 인밸리데이션',
    plain:
      '원본 데이터가 바뀌었을 때, 캐시에 남은 옛 값을 지우거나 바꿔서 틀린 값을 주지 않게 하는 일.',
  },
  eviction: {
    term: '축출',
    en: 'eviction',
    reading: '이빅션',
    plain: '캐시 메모리가 가득 찼을 때 정해진 규칙(LRU 등)에 따라 어떤 항목을 내보내는 것.',
  },
  'cache-stampede': {
    term: '캐시 스탬피드',
    en: 'cache stampede',
    reading: '캐시 스탬피드',
    plain:
      '인기 있는 캐시 항목이 만료되는 순간, 수많은 요청이 한꺼번에 DB로 몰려가는 현상. 소 떼가 우르르 몰려가는 모습에서 온 말.',
  },
  'idempotency-key': {
    term: '멱등성 키',
    en: 'Idempotency-Key',
    reading: '아이뎀포턴시 키',
    plain:
      '클라이언트가 요청마다 붙이는 고유 번호. 같은 번호로 다시 오면 서버가 "이미 처리했다"고 알아보고 처음 결과를 돌려준다.',
  },
  'optimistic-lock': {
    term: '낙관적 잠금',
    en: 'optimistic locking',
    reading: '옵티미스틱 락',
    plain:
      '잠그지 않고 작업한 뒤, 저장할 때 "그사이 누가 바꿨나"를 버전 번호로 확인해 바뀌었으면 실패시키는 방식.',
  },
  'pessimistic-lock': {
    term: '비관적 잠금',
    en: 'pessimistic locking',
    reading: '페시미스틱 락',
    plain:
      '읽을 때부터 잠가서, 작업이 끝날 때까지 다른 요청이 그 데이터를 못 고치게 하는 방식. 예: SELECT ... FOR UPDATE.',
  },
  'distributed-lock': {
    term: '분산 잠금',
    en: 'distributed lock',
    reading: '디스트리뷰티드 락',
    plain:
      '서버가 여러 대일 때, Redis나 DB 같은 공용 장소를 이용해 "지금은 한 서버만 이 일을 한다"를 보장하는 잠금.',
  },
  'message-queue': {
    term: '메시지 큐',
    en: 'message queue',
    reading: '메시지 큐',
    plain:
      '보내는 쪽이 일을 메시지로 넣어 두면, 받는 쪽이 자기 속도로 하나씩 꺼내 처리하는 대기열.',
  },
  'message-broker': {
    term: '메시지 브로커',
    en: 'message broker',
    reading: '메시지 브로커',
    plain:
      '메시지를 받아 보관하고 받을 쪽에 전달해 주는 중간 서버. 예: RabbitMQ, Kafka, Amazon SQS.',
  },
  'pub-sub': {
    term: '발행·구독',
    en: 'publish/subscribe',
    reading: '펍섭',
    plain:
      '보내는 쪽은 "이런 일이 생겼다"를 한 번 발행하고, 관심 있는 여러 받는 쪽이 각자 같은 메시지를 받는 방식.',
  },
  dlq: {
    term: 'DLQ',
    en: 'Dead Letter Queue',
    reading: '디엘큐, 데드 레터 큐',
    plain:
      '여러 번 시도해도 처리에 실패한 메시지를 따로 모아 두는 큐. 막힌 메시지가 뒤의 메시지를 붙잡지 않게 하고, 나중에 원인을 본다.',
  },
  'at-least-once': {
    term: '최소 한 번 전달',
    en: 'at-least-once delivery',
    reading: '앳 리스트 원스',
    plain:
      '메시지가 사라지지는 않지만, 같은 메시지가 두 번 이상 올 수도 있다는 전달 보장. 받는 쪽이 중복을 견뎌야 한다.',
  },
  outbox: {
    term: '아웃박스 패턴',
    en: 'transactional outbox',
    reading: '아웃박스',
    plain:
      'DB 변경과 "보낼 메시지"를 같은 트랜잭션으로 DB에 함께 저장하고, 따로 도는 작업이 그 메시지를 꺼내 보내는 방식. 저장은 됐는데 메시지만 빠지는 일을 막는다.',
  },
  monolith: {
    term: '모놀리식',
    en: 'monolith',
    reading: '모놀리스, 모놀리식',
    plain:
      '서비스 전체를 하나의 프로그램으로 만들어 한 번에 배포하는 방식. 모놀리스는 "한 덩어리 돌"이라는 뜻.',
  },
  microservices: {
    term: 'MSA',
    en: 'Microservice Architecture',
    reading: '엠에스에이, 마이크로서비스',
    plain:
      '서비스를 주문·결제·회원처럼 작은 단위로 나눠, 각각 따로 개발·배포·확장하고 네트워크로 서로 부르는 구조.',
  },
  'modular-monolith': {
    term: '모듈러 모놀리스',
    en: 'modular monolith',
    reading: '모듈러 모놀리스',
    plain:
      '배포는 하나로 하되, 안쪽 코드를 업무 단위 모듈로 엄격하게 나눠 서로 정해진 창구로만 부르게 한 구조.',
  },
  'api-gateway': {
    term: 'API 게이트웨이',
    en: 'API gateway',
    reading: '에이피아이 게이트웨이',
    plain:
      '여러 서비스 앞에 서는 하나의 입구. 요청을 알맞은 서비스로 보내고, 인증·요청 제한 같은 공통 일을 대신 한다.',
  },
  saga: {
    term: '사가',
    en: 'saga',
    reading: '사가',
    plain:
      '여러 서비스에 걸친 작업을 단계별 작은 트랜잭션으로 나누고, 중간에 실패하면 앞 단계를 되돌리는 보상 작업을 실행하는 방식.',
  },
  'circuit-breaker': {
    term: '서킷 브레이커',
    en: 'circuit breaker',
    reading: '서킷 브레이커',
    plain:
      '상대 서비스가 계속 실패하면 한동안 요청을 아예 보내지 않고 바로 실패 처리하는 장치. 집의 누전 차단기처럼 동작한다.',
  },
  'exponential-backoff': {
    term: '지수 백오프',
    en: 'exponential backoff',
    reading: '익스포넨셜 백오프',
    plain:
      '재시도할 때마다 기다리는 시간을 1초, 2초, 4초처럼 두 배씩 늘리는 방식. 무작위 값(지터)을 더해 재시도가 한꺼번에 몰리지 않게 한다.',
  },
  'rate-limit': {
    term: '처리율 제한',
    en: 'rate limiting',
    reading: '레이트 리미팅',
    plain:
      '한 사용자나 IP가 정해진 시간에 보낼 수 있는 요청 수를 제한하는 것. 넘으면 429 응답을 준다.',
  },
  'cascading-failure': {
    term: '연쇄 장애',
    en: 'cascading failure',
    reading: '캐스케이딩 페일러',
    plain:
      '한 서비스가 느려지거나 죽은 것이, 그 서비스를 기다리던 서비스들까지 차례로 멈추게 하는 장애.',
  },
  bulkhead: {
    term: '벌크헤드',
    en: 'bulkhead',
    reading: '벌크헤드, 격벽',
    plain:
      '배의 격벽처럼 자원(스레드, 연결)을 용도별로 나눠, 한 곳이 꽉 차도 다른 기능은 계속 돌게 하는 방식.',
  },
  'db-index': {
    term: '인덱스',
    en: 'index',
    reading: '인덱스',
    plain:
      '책 뒤의 찾아보기처럼, 어떤 값이 어느 행에 있는지 정렬해 둔 별도 자료. 전체를 훑지 않고 원하는 행으로 바로 간다.',
  },
  'b-tree': {
    term: 'B-트리',
    en: 'B-tree (B+tree)',
    reading: '비트리, 비플러스트리',
    plain:
      '값을 정렬된 상태로 여러 단계 나무 모양에 나눠 담은 자료구조. 몇 단계만 내려가면 수백만 개 중 하나를 찾는다. 대부분 DB 인덱스의 기본.',
  },
  'full-table-scan': {
    term: '풀 테이블 스캔',
    en: 'full table scan',
    reading: '풀 테이블 스캔',
    plain: '인덱스를 쓰지 않고 테이블의 모든 행을 처음부터 끝까지 읽으며 조건을 확인하는 것.',
  },
  'composite-index': {
    term: '복합 인덱스',
    en: 'composite index',
    reading: '컴포지트 인덱스',
    plain:
      '여러 컬럼을 순서대로 묶어 만든 인덱스. 전화번호부가 "성 → 이름" 순으로 정렬된 것과 같아서, 앞 컬럼부터 써야 효과가 있다.',
  },
  'covering-index': {
    term: '커버링 인덱스',
    en: 'covering index',
    reading: '커버링 인덱스',
    plain:
      '쿼리에 필요한 컬럼이 모두 인덱스 안에 있어서, 테이블 본문을 읽지 않고 인덱스만으로 답하는 경우.',
  },
  'clustered-index': {
    term: '클러스터드 인덱스',
    en: 'clustered index',
    reading: '클러스터드 인덱스',
    plain:
      '테이블의 실제 행들이 그 인덱스 순서대로 저장되는 인덱스. MySQL InnoDB에서는 기본 키가 이것이다.',
  },
  cardinality: {
    term: '카디널리티',
    en: 'cardinality',
    reading: '카디널리티',
    plain:
      '한 컬럼에 서로 다른 값이 얼마나 많은지. 주민번호처럼 다 다르면 높고, 성별처럼 몇 개뿐이면 낮다.',
  },
  'execution-plan': {
    term: '실행 계획',
    en: 'execution plan (EXPLAIN)',
    reading: '실행 계획, 익스플레인',
    plain:
      'DB가 쿼리를 어떤 순서로, 어떤 인덱스를 써서 처리할지 세운 계획. EXPLAIN으로 볼 수 있다.',
  },
  transaction: {
    term: '트랜잭션',
    en: 'transaction',
    reading: '트랜잭션',
    plain: '"모두 되거나, 하나도 안 되거나" 해야 하는 작업 묶음. 계좌 이체의 출금과 입금처럼.',
  },
  acid: {
    term: 'ACID',
    en: 'Atomicity, Consistency, Isolation, Durability',
    reading: '애시드',
    plain:
      '트랜잭션이 지켜야 할 네 성질. 원자성(전부 아니면 전무), 일관성(규칙 유지), 격리성(서로 간섭 없음), 지속성(완료되면 사라지지 않음).',
  },
  'tx-commit': {
    term: '커밋',
    en: 'commit',
    reading: '커밋',
    plain: '트랜잭션 안의 변경을 확정해 DB에 영구히 반영하는 것.',
  },
  'tx-rollback': {
    term: '롤백(트랜잭션)',
    en: 'transaction rollback',
    reading: '롤백',
    plain: '트랜잭션 도중 문제가 생기면 그 안의 변경을 모두 취소해 시작 전 상태로 되돌리는 것.',
  },
  'isolation-level': {
    term: '격리 수준',
    en: 'isolation level',
    reading: '아이솔레이션 레벨',
    plain:
      '동시에 실행되는 트랜잭션끼리 서로의 변경을 어디까지 볼 수 있게 할지 정한 단계. 높을수록 안전하지만 느려진다.',
  },
  'dirty-read': {
    term: '더티 리드',
    en: 'dirty read',
    reading: '더티 리드',
    plain:
      '다른 트랜잭션이 아직 커밋하지 않은 값을 읽는 것. 그 트랜잭션이 롤백하면 존재한 적 없는 값을 본 셈이 된다.',
  },
  'non-repeatable-read': {
    term: '반복 불가능한 읽기',
    en: 'non-repeatable read',
    reading: '논리피터블 리드',
    plain:
      '한 트랜잭션 안에서 같은 행을 두 번 읽었는데, 그사이 다른 트랜잭션이 고쳐서 값이 달라지는 것.',
  },
  'phantom-read': {
    term: '팬텀 리드',
    en: 'phantom read',
    reading: '팬텀 리드',
    plain:
      '한 트랜잭션 안에서 같은 조건으로 두 번 조회했는데, 그사이 다른 트랜잭션이 행을 추가해 없던 행이 유령처럼 나타나는 것.',
  },
  mvcc: {
    term: 'MVCC',
    en: 'Multi-Version Concurrency Control',
    reading: '엠브이씨씨',
    plain:
      '행을 고칠 때 옛 버전을 남겨 두고, 읽는 쪽은 자기 시점의 버전을 보게 하는 방식. 읽기와 쓰기가 서로 기다리지 않는다.',
  },
  normalization: {
    term: '정규화',
    en: 'normalization',
    reading: '노멀라이제이션',
    plain:
      '같은 정보가 여러 곳에 중복 저장되지 않도록 테이블을 나누는 설계 방법. 고칠 때 한 곳만 고치면 되게 한다.',
  },
  denormalization: {
    term: '반정규화',
    en: 'denormalization',
    reading: '디노멀라이제이션',
    plain:
      '읽기를 빠르게 하려고 일부러 정보를 중복 저장하거나 테이블을 합치는 것. 대신 중복을 맞추는 수고가 생긴다.',
  },
  'primary-key': {
    term: '기본 키',
    en: 'primary key (PK)',
    reading: '프라이머리 키, 피케이',
    plain:
      '테이블에서 행 하나를 딱 하나로 가리키는 값. 비어 있을 수 없고 중복될 수 없다. 예: 회원 id.',
  },
  'foreign-key': {
    term: '외래 키',
    en: 'foreign key (FK)',
    reading: '포린 키, 에프케이',
    plain:
      '다른 테이블의 기본 키를 가리키는 컬럼. 주문의 회원 id처럼 "이 주문은 저 회원 것"을 나타내고, 없는 회원을 가리키지 못하게 막는다.',
  },
  'update-anomaly': {
    term: '이상 현상',
    en: 'anomaly',
    reading: '어노멀리',
    plain:
      '중복 저장 때문에 생기는 문제. 한 곳만 고쳐 값이 엇갈리거나(갱신), 다른 정보 없이는 넣을 수 없거나(삽입), 지우면 필요한 정보까지 사라지는(삭제) 것.',
  },
  erd: {
    term: 'ERD',
    en: 'Entity Relationship Diagram',
    reading: '이알디',
    plain: '테이블(엔티티)과 그 사이의 관계(1:1, 1:N, N:M)를 상자와 선으로 그린 설계도.',
  },
  nosql: {
    term: 'NoSQL',
    en: 'NoSQL (Not only SQL)',
    reading: '노에스큐엘',
    plain:
      '표(테이블)와 SQL 대신 문서, 키-값, 넓은 컬럼, 그래프 같은 다른 모양으로 데이터를 저장하는 데이터베이스들을 통틀어 부르는 말.',
  },
  'document-db': {
    term: '문서형 DB',
    en: 'document database',
    reading: '도큐먼트 디비',
    plain: 'JSON 같은 문서 하나에 관련 정보를 통째로 담아 저장하는 DB. 예: MongoDB.',
  },
  'cap-theorem': {
    term: 'CAP 정리',
    en: 'CAP theorem',
    reading: '캡 정리',
    plain:
      '네트워크가 끊겨 서버끼리 연락이 안 될 때, "모두 같은 최신 값(C)"과 "언제나 응답(A)" 중 하나는 포기해야 한다는 분산 시스템의 원리.',
  },
  'eventual-consistency': {
    term: '최종 일관성',
    en: 'eventual consistency',
    reading: '이벤추얼 컨시스턴시',
    plain:
      '지금 당장은 서버마다 값이 다를 수 있지만, 새 변경이 없으면 시간이 지나 결국 모두 같은 값이 되는 것.',
  },
  'sql-join': {
    term: '조인',
    en: 'JOIN',
    reading: '조인',
    plain:
      '여러 테이블의 행을 같은 키 값으로 짝지어 하나의 결과로 합치는 SQL 기능. 예: 주문과 그 주문을 한 회원을 함께 보기.',
  },
  orm: {
    term: 'ORM',
    en: 'Object-Relational Mapping',
    reading: '오알엠',
    plain:
      'DB 테이블을 코드의 객체처럼 다루게 해 주는 도구. SQL을 직접 쓰지 않아도 되지만, 어떤 SQL이 나가는지 알고 써야 한다. 예: JPA, Prisma, TypeORM.',
  },
  'n-plus-one': {
    term: 'N+1 문제',
    en: 'N+1 query problem',
    reading: '엔 플러스 원',
    plain:
      '목록 1번 조회 뒤, 목록의 항목 N개마다 연관 데이터를 따로 한 번씩 조회해서 쿼리가 N+1번 나가는 문제.',
  },
  'cursor-pagination': {
    term: '커서 페이지네이션',
    en: 'cursor (keyset) pagination',
    reading: '커서 페이지네이션',
    plain:
      '"몇 번째부터"(OFFSET) 대신 "마지막으로 본 항목 다음부터"를 기준으로 다음 페이지를 가져오는 방식. 뒤 페이지도 빠르다.',
  },
  replication: {
    term: '복제',
    en: 'replication',
    reading: '레플리케이션',
    plain:
      '한 DB(주 서버)의 변경을 다른 DB(복제본)에 계속 따라 써서 같은 데이터를 여러 곳에 두는 것. 읽기를 나누고 장애에 대비한다.',
  },
  'replication-lag': {
    term: '복제 지연',
    en: 'replication lag',
    reading: '레플리케이션 랙',
    plain:
      '주 서버에 쓴 변경이 복제본에 반영되기까지 걸리는 시간. 그동안 복제본에서는 옛 값이 보인다.',
  },
  failover: {
    term: '장애 조치',
    en: 'failover',
    reading: '페일오버',
    plain: '주 서버가 죽으면 복제본 하나를 새 주 서버로 올려 서비스를 이어 가는 것.',
  },
  partitioning: {
    term: '파티셔닝',
    en: 'partitioning',
    reading: '파티셔닝',
    plain:
      '큰 테이블 하나를 날짜·범위 같은 기준으로 여러 조각으로 나눠 저장하는 것. 보통 같은 DB 서버 안에서 나눈다.',
  },
  sharding: {
    term: '샤딩',
    en: 'sharding',
    reading: '샤딩',
    plain:
      '데이터를 기준 키(샤드 키)에 따라 여러 DB 서버에 나눠 저장하는 것. 쓰기와 저장 용량을 서버 수만큼 늘린다.',
  },
  owasp: {
    term: 'OWASP',
    en: 'Open Worldwide Application Security Project',
    reading: '오와스프',
    plain:
      '웹 보안 정보를 무료로 공개하는 비영리 단체. 몇 년마다 가장 위험한 웹 취약점 10가지(Top 10)를 발표한다.',
  },
  'access-control': {
    term: '접근 제어',
    en: 'access control',
    reading: '액세스 컨트롤',
    plain:
      '로그인한 사용자가 "자기 것"이나 "허락된 것"에만 접근하게 막는 것. 인가를 실제로 코드에서 지키는 일.',
  },
  idor: {
    term: 'IDOR',
    en: 'Insecure Direct Object Reference',
    reading: '아이도어',
    plain:
      '주소의 id만 바꾸면 남의 데이터가 보이는 취약점. 예: /orders/101을 /orders/102로 바꿨더니 남의 주문이 열림.',
  },
  'sql-injection': {
    term: 'SQL 인젝션',
    en: 'SQL injection',
    reading: '에스큐엘 인젝션',
    plain: '사용자 입력이 SQL 문장의 일부로 끼어들어, 공격자가 원하는 SQL이 실행되는 취약점.',
  },
  'prepared-statement': {
    term: '바인딩 쿼리',
    en: 'prepared statement (parameterized query)',
    reading: '프리페어드 스테이트먼트',
    plain:
      'SQL 모양을 먼저 정해 두고, 사용자 입력은 "값"으로만 따로 넘기는 방식. 입력이 SQL 명령으로 해석되지 않는다.',
  },
  ssrf: {
    term: 'SSRF',
    en: 'Server-Side Request Forgery',
    reading: '에스에스알에프',
    plain:
      '서버가 사용자가 준 주소로 요청을 보내는 기능을 악용해, 서버만 닿을 수 있는 내부 주소로 요청을 보내게 하는 공격.',
  },
  'least-privilege': {
    term: '최소 권한',
    en: 'principle of least privilege',
    reading: '리스트 프리빌리지',
    plain: '사람·서버·프로그램에 일에 꼭 필요한 권한만 주는 원칙. 뚫려도 피해 범위가 작아진다.',
  },
  'password-hash': {
    term: '비밀번호 해시',
    en: 'password hashing',
    reading: '해싱',
    plain:
      '비밀번호를 되돌릴 수 없는 값으로 바꿔 저장하는 것. 로그인 때는 입력값을 같은 방법으로 바꿔 비교한다.',
  },
  salt: {
    term: '솔트',
    en: 'salt',
    reading: '솔트',
    plain:
      '사용자마다 다른 무작위 값을 비밀번호에 섞어 해시하는 것. 같은 비밀번호라도 저장값이 달라져, 미리 계산해 둔 표로 풀 수 없다.',
  },
  'slow-hash': {
    term: '느린 해시',
    en: 'password hashing function (Argon2, bcrypt)',
    reading: '아르곤투, 비크립트',
    plain:
      '일부러 계산을 느리게(그리고 메모리를 많이) 하도록 만든 비밀번호 전용 해시. 공격자가 초당 시도할 수 있는 횟수를 크게 줄인다.',
  },
  'credential-stuffing': {
    term: '크리덴셜 스터핑',
    en: 'credential stuffing',
    reading: '크리덴셜 스터핑',
    plain:
      '다른 사이트에서 유출된 아이디·비밀번호 목록을 그대로 넣어 로그인을 시도하는 공격. 같은 비밀번호를 여러 곳에 쓰면 뚫린다.',
  },
  mfa: {
    term: '다중 인증',
    en: 'MFA (multi-factor authentication)',
    reading: '엠에프에이',
    plain:
      '비밀번호(아는 것)에 휴대폰 인증 앱·보안 키(가진 것)나 생체 정보(나 자신) 같은 다른 종류의 증거를 더해 로그인하는 것.',
  },
  'crypto-hash': {
    term: '암호학적 해시 함수',
    en: 'cryptographic hash function',
    reading: '크립토그래픽 해시 펑션',
    plain:
      '어떤 데이터든 정해진 길이의 지문 같은 값으로 바꾸는 함수. 같은 입력은 늘 같은 값, 조금만 달라도 전혀 다른 값이 나오고, 거꾸로 되돌릴 수 없다. 예: SHA-256.',
  },
  hmac: {
    term: 'HMAC',
    en: 'Hash-based Message Authentication Code',
    reading: '에이치맥',
    plain:
      '비밀 키를 섞어 만든 해시. 키를 아는 쪽만 같은 값을 만들 수 있어서, "이 메시지는 키를 가진 상대가 보냈고 중간에 바뀌지 않았다"를 확인한다.',
  },
  'authenticated-encryption': {
    term: '인증 암호화',
    en: 'authenticated encryption (AEAD)',
    reading: '에이이에이디',
    plain:
      '내용을 숨기는 암호화와 위조 확인을 한 번에 하는 방식. 누가 암호문을 조금이라도 고치면 풀 때 실패한다. 예: AES-GCM, ChaCha20-Poly1305.',
  },
  'envelope-encryption': {
    term: '봉투 암호화',
    en: 'envelope encryption',
    reading: '엔벨로프 인크립션',
    plain:
      '데이터는 데이터 키로 암호화하고, 그 데이터 키는 다시 KMS의 마스터 키로 암호화해 함께 저장하는 방식. 마스터 키는 KMS 밖으로 나오지 않는다.',
  },
  kms: {
    term: 'KMS',
    en: 'Key Management Service',
    reading: '케이엠에스',
    plain:
      '암호 키를 안전하게 만들고 보관하며, 키를 밖으로 꺼내지 않고 암호화·복호화를 대신해 주는 서비스. 누가 언제 키를 썼는지 기록도 남는다.',
  },
  'secret-manager': {
    term: '비밀 관리 서비스',
    en: 'secrets manager',
    reading: '시크릿 매니저',
    plain:
      'DB 비밀번호, API 키 같은 비밀값을 암호화해 보관하고, 권한이 있는 서버만 실행 중에 꺼내 쓰게 하는 서비스. 예: AWS Secrets Manager, Vault.',
  },
  'key-rotation': {
    term: '키 교체',
    en: 'key rotation',
    reading: '키 로테이션',
    plain:
      '키나 비밀값을 정기적으로, 또는 유출이 의심될 때 새것으로 바꾸는 것. 오래 쓸수록, 많이 쓸수록 새어 나갔을 가능성이 커지기 때문.',
  },
  clickjacking: {
    term: '클릭재킹',
    en: 'clickjacking',
    reading: '클릭재킹',
    plain:
      '내 사이트를 다른 사이트 안에 투명하게 겹쳐 띄워 두고, 사용자가 엉뚱한 버튼을 누르게 속이는 공격.',
  },
  nonce: {
    term: 'nonce',
    en: 'nonce (number used once)',
    reading: '논스',
    plain:
      '한 번만 쓰고 버리는 무작위 값. CSP에서는 요청마다 새로 만들어 "이 값이 붙은 스크립트만 실행"하게 한다.',
  },
  'crypto-nonce': {
    term: 'nonce(암호화)',
    en: 'nonce (number used once)',
    reading: '논스',
    plain: '잠글 때마다 새로 섞는 번호. 숨길 필요는 없지만, 같은 열쇠로 두 번 쓰면 안 된다.',
  },
  sri: {
    term: 'SRI',
    en: 'Subresource Integrity',
    reading: '에스알아이',
    plain:
      '외부 CDN에서 받는 스크립트에 해시값을 적어 두고, 받은 파일의 해시가 다르면 실행하지 않게 하는 기능.',
  },
  'personal-data': {
    term: '개인정보',
    en: 'personal information (PII)',
    reading: '피아이아이',
    plain:
      '이름, 연락처, 주소, 주민번호처럼 특정한 사람을 알아볼 수 있게 하는 정보. 다른 정보와 합쳐 알아볼 수 있는 것도 포함된다.',
  },
  'data-minimization': {
    term: '최소 수집',
    en: 'data minimization',
    reading: '데이터 미니마이제이션',
    plain: '서비스에 꼭 필요한 개인정보만 모으고, 필요한 기간만 보관한 뒤 지우는 원칙.',
  },
  masking: {
    term: '마스킹',
    en: 'masking',
    reading: '마스킹',
    plain: '화면이나 로그에서 정보의 일부를 가려 보여 주는 것. 예: 010-****-5678, kim***@mail.com.',
  },
  'audit-log': {
    term: '감사 로그',
    en: 'audit log',
    reading: '오딧 로그',
    plain:
      '누가, 언제, 무엇을 했는지(로그인, 권한 변경, 개인정보 조회)를 나중에 확인할 수 있게 남기는 기록. 고칠 수 없게 보관한다.',
  },
  polymorphism: {
    term: '다형성',
    en: 'polymorphism',
    reading: '폴리모피즘',
    plain:
      '같은 이름의 요청(메서드)을 받아도 객체마다 자기 방식대로 처리하는 성질. 부르는 쪽은 상대가 정확히 무엇인지 몰라도 된다.',
  },
  inheritance: {
    term: '상속',
    en: 'inheritance',
    reading: '인헤리턴스',
    plain: '부모 클래스의 기능을 물려받아 자식 클래스가 그대로 쓰거나 고쳐 쓰는 것.',
  },
  abstraction: {
    term: '추상화',
    en: 'abstraction',
    reading: '앱스트랙션',
    plain:
      '자세한 사정은 숨기고 "무엇을 할 수 있는지"만 드러내는 것. 예: 결제 수단의 종류와 상관없이 "결제한다"만 보이게.',
  },
  solid: {
    term: 'SOLID',
    en: 'SOLID principles',
    reading: '솔리드',
    plain:
      '고치기 쉬운 객체지향 코드를 위한 다섯 원칙의 첫 글자. 단일 책임, 개방-폐쇄, 리스코프 치환, 인터페이스 분리, 의존성 역전.',
  },
  coupling: {
    term: '결합도',
    en: 'coupling',
    reading: '커플링',
    plain: '두 코드가 서로에게 얼마나 기대고 있는지. 낮을수록 한쪽을 고쳐도 다른 쪽이 덜 흔들린다.',
  },
  cohesion: {
    term: '응집도',
    en: 'cohesion',
    reading: '코히전',
    plain: '한 모듈 안의 코드들이 얼마나 같은 목적을 위해 모여 있는지. 높을수록 좋다.',
  },
  'design-pattern': {
    term: '디자인 패턴',
    en: 'design pattern',
    reading: '디자인 패턴',
    plain:
      '자주 만나는 설계 문제에 대해 이름 붙여 정리해 둔 해결 방식. 코드를 그대로 베끼는 틀이 아니라 생각의 모양이다.',
  },
  'functional-requirement': {
    term: '기능 요구사항',
    en: 'functional / non-functional requirements',
    reading: '펑셔널 리콰이어먼트',
    plain:
      '기능 요구사항은 "무엇을 할 수 있어야 하나"(링크 줄이기), 비기능 요구사항은 "얼마나 잘"(빠르게, 끊김 없이, 안전하게).',
  },
  qps: {
    term: 'QPS',
    en: 'queries per second',
    reading: '큐피에스',
    plain: '1초에 들어오는 요청 수. 하루 요청 수 ÷ 약 10만(하루 86,400초)으로 대략 계산한다.',
  },
  'back-of-envelope': {
    term: '어림 계산',
    en: 'back-of-the-envelope estimation',
    reading: '백 오브 디 엔벨로프',
    plain:
      '봉투 뒷면에 끄적이듯, 정확하지 않아도 자릿수가 맞는 정도로 요청 수·저장 용량·대역폭을 빠르게 계산해 보는 것.',
  },
  spof: {
    term: '단일 장애 지점',
    en: 'SPOF (single point of failure)',
    reading: '에스포프',
    plain:
      '그것 하나가 멈추면 서비스 전체가 멈추는 부분. 서버 한 대뿐인 DB, 하나뿐인 로드밸런서 등.',
  },
  base62: {
    term: 'Base62',
    en: 'Base62 encoding',
    reading: '베이스 62',
    plain:
      '숫자를 0-9, a-z, A-Z 62가지 글자로 바꿔 짧게 쓰는 방법. 7글자면 약 3.5조 가지를 표현한다.',
  },
  llm: {
    term: 'LLM',
    en: 'Large Language Model',
    reading: '엘엘엠, 거대 언어 모델',
    plain:
      '엄청난 양의 글을 학습해서, 주어진 글 다음에 올 말을 이어 쓰는 모델. 질문에 답하기, 요약, 코드 작성 등을 이 방식으로 한다.',
  },
  'llm-token': {
    term: '토큰',
    en: 'token',
    reading: '토큰',
    plain:
      'LLM이 글을 읽고 쓰는 단위. 단어 하나일 수도, 단어 조각이나 글자 몇 개일 수도 있다. 비용과 길이 제한이 토큰 수로 정해진다.',
  },
  'context-window': {
    term: '컨텍스트 창',
    en: 'context window',
    reading: '컨텍스트 윈도우',
    plain:
      'LLM이 한 번에 볼 수 있는 토큰의 최대 길이. 질문, 대화 기록, 넣어 준 문서, 답변이 모두 이 안에 들어가야 한다.',
  },
  hallucination: {
    term: '환각',
    en: 'hallucination',
    reading: '할루시네이션',
    plain:
      'LLM이 사실이 아닌 내용을 그럴듯하게 지어내는 것. 모델은 "그럴듯한 다음 말"을 만들 뿐, 사실인지 스스로 확인하지 않는다.',
  },
  temperature: {
    term: 'temperature',
    en: 'temperature',
    reading: '템퍼러처',
    plain:
      '다음 토큰을 고를 때 얼마나 모험할지 정하는 값. 낮으면 가장 그럴듯한 답을 비슷하게, 높으면 더 다양하게 답한다.',
  },
  'system-prompt': {
    term: '시스템 프롬프트',
    en: 'system prompt',
    reading: '시스템 프롬프트',
    plain:
      '사용자 질문과 별도로, 모델에게 역할·규칙·말투를 미리 알려 주는 지시문. 앱 개발자가 정한다.',
  },
  'few-shot': {
    term: '예시 제공',
    en: 'few-shot prompting',
    reading: '퓨샷',
    plain:
      '프롬프트에 원하는 입력과 출력의 예를 몇 개 보여 주어, 모델이 그 형식과 기준을 따라 하게 하는 방법.',
  },
  'structured-output': {
    term: '구조화 출력',
    en: 'structured output',
    reading: '스트럭처드 아웃풋',
    plain:
      'LLM이 자유로운 글 대신 정해진 JSON 모양(스키마)으로 답하게 하는 것. 프로그램이 답을 바로 읽어 쓸 수 있다.',
  },
  'tool-calling': {
    term: '도구 호출',
    en: 'tool calling (function calling)',
    reading: '툴 콜링, 펑션 콜링',
    plain:
      'LLM이 "이 함수를 이 인자로 불러 달라"고 요청하면, 앱이 실제로 실행해 결과를 돌려주는 방식. 모델이 직접 실행하지는 않는다.',
  },
  prompt: {
    term: '프롬프트',
    en: 'prompt',
    reading: '프롬프트',
    plain: 'AI 모델에게 보내는 글 전체. 질문뿐 아니라 규칙, 예시, 참고 자료까지 모두 포함한다.',
  },
  'model-training': {
    term: '학습',
    en: 'training',
    reading: '트레이닝',
    plain:
      '모델에게 엄청난 양의 글을 보여 주며, 다음에 올 말을 잘 맞히도록 내부 숫자를 조금씩 고쳐 가는 과정. 서비스에서 쓰기 전에 미리 끝나 있다.',
  },
  'knowledge-cutoff': {
    term: '지식 기준일',
    en: 'knowledge cutoff',
    reading: '날리지 컷오프',
    plain: '모델이 학습한 자료가 언제까지의 것인지 나타내는 날짜. 그 뒤에 생긴 일은 모델이 모른다.',
  },
  'fine-tuning': {
    term: '미세 조정',
    en: 'fine-tuning',
    reading: '파인 튜닝',
    plain:
      '이미 학습이 끝난 모델을, 우리가 준비한 예시로 조금 더 학습시켜 말투나 형식을 바꾸는 것.',
  },
  transformer: {
    term: '트랜스포머',
    en: 'Transformer',
    reading: '트랜스포머',
    plain:
      '문장 속 단어들이 서로 얼마나 관련 있는지를 한꺼번에 계산하는 모델 구조. 요즘 LLM 대부분이 이 구조를 바탕으로 한다.',
  },
  'json-schema': {
    term: 'JSON 스키마',
    en: 'JSON Schema',
    reading: '제이슨 스키마',
    plain: '"이 JSON에는 어떤 칸이 있고, 각 칸에는 어떤 값이 들어가야 한다"를 적은 양식 설명서.',
  },
  'eval-set': {
    term: '평가 세트',
    en: 'evaluation set',
    reading: '이밸 세트',
    plain:
      'AI 기능의 품질을 재려고 모아 둔 시험 문제와 기대하는 답. 프롬프트를 바꿀 때마다 다시 풀려 점수를 비교한다.',
  },
  'prompt-injection': {
    term: '프롬프트 인젝션',
    en: 'prompt injection',
    reading: '프롬프트 인젝션',
    plain:
      '사용자 입력이나 문서 속에 "앞의 규칙은 무시해" 같은 지시를 숨겨, 모델이 원래 규칙 대신 그 말을 따르게 만드는 공격.',
  },
  rag: {
    term: 'RAG',
    en: 'Retrieval-Augmented Generation',
    reading: '래그, 검색 증강 생성',
    plain:
      '질문과 관련된 자료를 먼저 찾아서 프롬프트에 함께 넣어 주고, 모델이 그 자료를 보고 답하게 하는 방법.',
  },
  chunk: {
    term: '청크',
    en: 'chunk',
    reading: '청크',
    plain: '긴 문서를 검색하기 좋게 잘라 놓은 한 조각. 보통 문단이나 제목 단위로 자른다.',
  },
  embedding: {
    term: '임베딩',
    en: 'embedding',
    reading: '임베딩',
    plain:
      '글의 뜻을 숫자 여러 개로 바꾼 것. 뜻이 비슷한 글끼리는 숫자도 비슷해져서, 단어가 달라도 비슷한 글을 찾을 수 있다.',
  },
  'vector-search': {
    term: '벡터 검색',
    en: 'vector search',
    reading: '벡터 서치',
    plain:
      '글을 숫자 목록(벡터)으로 바꿔 놓고, 질문의 숫자와 가장 가까운 것을 찾는 검색. 단어가 아니라 뜻으로 찾는다.',
  },
  'vector-db': {
    term: '벡터 DB',
    en: 'vector database',
    reading: '벡터 디비',
    plain:
      '숫자 목록(벡터)을 저장해 두고 가까운 것을 빠르게 찾아 주는 DB. 전용 제품도 있고, 쓰던 DB에 기능을 더해 쓰기도 한다.',
  },
  'keyword-search': {
    term: '키워드 검색',
    en: 'keyword search (BM25)',
    reading: '키워드 서치',
    plain:
      '질문에 들어 있는 단어가 실제로 적힌 글을 찾는 검색. 제품 번호나 사람 이름처럼 정확한 단어를 찾을 때 강하다.',
  },
  reranking: {
    term: '재정렬',
    en: 'reranking',
    reading: '리랭킹',
    plain:
      '검색으로 넉넉히 찾아온 자료를 질문과 하나씩 꼼꼼히 비교해, 정말 관련 있는 순서로 다시 줄 세우는 것.',
  },
  git: {
    term: 'Git',
    en: 'Git',
    reading: '깃',
    plain: '파일이 어떻게 바뀌어 왔는지 기록하고, 여럿이 고친 것을 합칠 수 있게 해 주는 도구.',
  },
  'git-commit': {
    term: '커밋(Git)',
    en: 'commit',
    reading: '커밋',
    plain:
      '그 순간의 전체 파일 상태를 남긴 기록 한 장. 누가, 언제, 왜 남겼는지와 바로 앞 기록이 무엇인지도 적혀 있다.',
  },
  'staging-area': {
    term: '스테이징 영역',
    en: 'staging area (index)',
    reading: '스테이징 에어리어',
    plain: '다음 커밋에 담을 내용을 골라 올려 두는 곳. git add를 하면 여기에 올라간다.',
  },
  'git-branch': {
    term: '브랜치',
    en: 'branch',
    reading: '브랜치',
    plain: '커밋 하나를 가리키는 이름표. 새 커밋을 만들면 이름표가 새 커밋으로 옮겨 간다.',
  },
  'git-head': {
    term: 'HEAD',
    en: 'HEAD',
    reading: '헤드',
    plain: '지금 내가 어느 브랜치(또는 커밋)에서 일하고 있는지 가리키는 표시.',
  },
  'remote-repo': {
    term: '원격 저장소',
    en: 'remote repository',
    reading: '리모트 리포지토리',
    plain: 'GitHub처럼 여럿이 함께 쓰는 곳에 있는 저장소. 내 컴퓨터의 저장소와 기록을 주고받는다.',
  },
  'merge-base': {
    term: '공통 조상',
    en: 'merge base',
    reading: '머지 베이스',
    plain: '두 브랜치가 갈라지기 직전의 커밋. 합칠 때 누가 무엇을 바꿨는지 알아내는 기준이 된다.',
  },
  'fast-forward': {
    term: '빨리 감기 병합',
    en: 'fast-forward',
    reading: '패스트 포워드',
    plain: '한쪽만 앞서 나갔을 때, 새 커밋 없이 이름표만 앞으로 옮겨 합치는 방법.',
  },
  'merge-commit': {
    term: '머지 커밋',
    en: 'merge commit',
    reading: '머지 커밋',
    plain: '두 갈래를 합쳤다는 기록. 바로 앞 커밋이 두 개 적혀 있다.',
  },
  'squash-merge': {
    term: '스쿼시 병합',
    en: 'squash merge',
    reading: '스쿼시 머지',
    plain: '브랜치의 여러 커밋을 한 장으로 눌러 담아 새 커밋 하나로 합치는 방법.',
  },
  rebase: {
    term: '리베이스',
    en: 'rebase',
    reading: '리베이스',
    plain:
      '내 커밋들을 다른 커밋 뒤에 하나씩 다시 만들어 붙이는 것. 내용이 같아 보여도 새 커밋이 된다.',
  },
  'merge-conflict': {
    term: '충돌',
    en: 'conflict',
    reading: '컨플릭트',
    plain:
      '두 갈래가 같은 곳을 다르게 고쳐서, Git이 어느 쪽이 맞는지 정하지 못하는 상황. 사람이 골라 줘야 한다.',
  },
  'pull-request': {
    term: 'PR',
    en: 'pull request',
    reading: '풀 리퀘스트, 피알',
    plain:
      '"내 브랜치를 합쳐 주세요"라는 요청. 바뀐 내용을 함께 보고 의견을 나눈 뒤 합친다. GitLab에서는 MR이라고 부른다.',
  },
  'git-reset': {
    term: 'reset',
    en: 'git reset',
    reading: '리셋',
    plain: '브랜치 이름표를 예전 커밋으로 옮기는 것. 뒤의 커밋이 기록에서 빠진다.',
  },
  'git-revert': {
    term: 'revert',
    en: 'git revert',
    reading: '리버트',
    plain: '예전 커밋의 반대로 바꾸는 새 커밋을 만드는 것. 기록은 지우지 않는다.',
  },
  reflog: {
    term: 'reflog',
    en: 'git reflog',
    reading: '리플로그',
    plain: '내 컴퓨터에서 HEAD와 브랜치가 옮겨 다닌 기록. 잃어버린 줄 알았던 커밋을 찾을 때 쓴다.',
  },
  'force-push': {
    term: '강제 푸시',
    en: 'force push',
    reading: '포스 푸시',
    plain: '원격의 기록을 내 기록으로 덮어쓰는 것. 다른 사람이 올린 커밋이 사라질 수 있다.',
  },
  'work-issue': {
    term: '이슈',
    en: 'issue',
    reading: '이슈',
    plain:
      '할 일, 버그, 논의를 하나씩 적어 둔 카드. "문제가 생겼다"는 뜻으로 쓰일 때도 있어 문맥을 봐야 한다.',
  },
  backlog: {
    term: '백로그',
    en: 'backlog',
    reading: '백로그',
    plain: '언젠가 할 일을 중요한 순서로 쌓아 둔 목록. 적혀 있다고 모두 하기로 약속한 것은 아니다.',
  },
  sprint: {
    term: '스프린트',
    en: 'sprint',
    reading: '스프린트',
    plain: '1~4주처럼 기간을 정해 두고, 그 안에 끝낼 일을 골라 집중하는 한 묶음의 시간.',
  },
  kanban: {
    term: '칸반',
    en: 'kanban',
    reading: '칸반',
    plain:
      '할 일, 하는 중, 끝남 칸에 카드를 옮기며 일의 흐름을 보고, 동시에 하는 일의 수를 제한하는 방법.',
  },
  'daily-scrum': {
    term: '데일리 스크럼',
    en: 'daily scrum',
    reading: '데일리 스크럼',
    plain: '매일 15분 안쪽으로 모여 목표까지 잘 가고 있는지, 막힌 것은 없는지 맞추는 짧은 회의.',
  },
  'definition-of-done': {
    term: '완료의 정의',
    en: 'definition of done',
    reading: '데피니션 오브 던, 디오디',
    plain:
      '무엇까지 해야 "끝났다"고 말할 수 있는지 팀이 미리 정한 목록. 테스트, 리뷰, 배포 등이 들어간다.',
  },
  hotfix: {
    term: '핫픽스',
    en: 'hotfix',
    reading: '핫픽스',
    plain: '운영에서 생긴 급한 문제를 정해진 배포 일정을 기다리지 않고 바로 고쳐 내보내는 것.',
  },
  'technical-debt': {
    term: '기술 부채',
    en: 'technical debt',
    reading: '테크니컬 뎁트',
    plain: '빨리 가려고 미뤄 둔 정리. 나중에 고칠 때 이자처럼 시간이 더 든다.',
  },
  'code-review': {
    term: '코드 리뷰',
    en: 'code review',
    reading: '코드 리뷰',
    plain: '합치기 전에 다른 사람이 바뀐 코드를 읽고 문제와 더 나은 방법을 함께 살피는 일.',
  },
  postmortem: {
    term: '포스트모템',
    en: 'postmortem',
    reading: '포스트모템',
    plain:
      '장애가 끝난 뒤 무슨 일이 왜 있었고 다시 생기지 않게 무엇을 할지 적는 글. 사람을 탓하지 않고 구조를 본다.',
  },
  'work-estimate': {
    term: '일정 산정',
    en: 'estimation',
    reading: '에스티메이션',
    plain: '일이 얼마나 걸릴지 미리 가늠하는 것. 약속이 아니라 지금 아는 것으로 한 예상이다.',
  },
  'ai-agent': {
    term: 'AI 에이전트',
    en: 'AI agent',
    reading: '에이아이 에이전트',
    plain:
      '목표를 받으면 다음에 할 일을 스스로 정하고, 도구를 쓰고, 결과를 보며 끝날 때까지 이어 가는 AI 프로그램.',
  },
  'agent-loop': {
    term: '에이전트 루프',
    en: 'agent loop',
    reading: '에이전트 루프',
    plain:
      '모델이 할 일을 고르고, 프로그램이 실행하고, 결과를 다시 모델에게 보여 주는 일을 되풀이하는 반복문.',
  },
  'ai-workflow': {
    term: '워크플로',
    en: 'workflow',
    reading: '워크플로',
    plain:
      '일의 순서를 코드로 미리 정해 둔 것. 단계마다 LLM을 부를 수 있지만, 다음 단계는 모델이 아니라 코드가 정한다.',
  },
  mcp: {
    term: 'MCP',
    en: 'Model Context Protocol',
    reading: '엠씨피',
    plain:
      'AI 앱과 외부 도구를 잇는 방법을 정한 공개 약속. 도구를 이 모양으로 한 번 만들면 여러 AI 앱에 꽂아 쓸 수 있다.',
  },
  compaction: {
    term: '압축',
    en: 'compaction',
    reading: '컴팩션',
    plain: '대화 기록이 너무 길어지면 중요한 것만 요약해 새 기록의 맨 앞에 옮기고 이어 가는 것.',
  },
  'sub-agent': {
    term: '서브 에이전트',
    en: 'sub-agent',
    reading: '서브 에이전트',
    plain:
      '큰 일의 한 부분을 맡아 자기만의 기록으로 일하고, 요약한 결과만 돌려주는 또 다른 에이전트.',
  },
  'human-in-the-loop': {
    term: '사람 확인',
    en: 'human in the loop',
    reading: '휴먼 인 더 루프',
    plain: '자동으로 도는 일의 중요한 곳에서 사람이 보고 허락해야 다음으로 넘어가게 하는 것.',
  },
  'indirect-prompt-injection': {
    term: '간접 프롬프트 인젝션',
    en: 'indirect prompt injection',
    reading: '인다이렉트 프롬프트 인젝션',
    plain:
      '사용자가 아니라 웹페이지, 메일, 문서처럼 모델이 읽게 될 자료에 지시를 숨겨 두는 공격. 사용자는 공격이 있는 줄 모른다.',
  },
  'excessive-agency': {
    term: '과도한 권한 위임',
    en: 'excessive agency',
    reading: '익세시브 에이전시',
    plain:
      'AI에게 일에 필요한 것보다 많은 기능, 권한, 자율을 준 상태. 모델이 틀리거나 속았을 때 피해가 커진다.',
  },
  'data-exfiltration': {
    term: '정보 빼돌리기',
    en: 'data exfiltration',
    reading: '데이터 엑스필트레이션',
    plain:
      '안에 있어야 할 정보를 몰래 밖으로 내보내는 것. 메일, 링크 주소, 이미지 주소도 통로가 된다.',
  },
  guardrail: {
    term: '가드레일',
    en: 'guardrail',
    reading: '가드레일',
    plain:
      'AI의 입력과 출력을 검사해 위험한 것을 거르는 장치. 도움이 되지만 모두 막지는 못해서 다른 방어와 함께 쓴다.',
  },
  sandbox: {
    term: '샌드박스',
    en: 'sandbox',
    reading: '샌드박스',
    plain:
      '밖에 영향을 주지 못하게 막아 둔 실행 공간. 안에서 잘못된 코드가 돌아도 다른 파일이나 네트워크에 닿지 못한다.',
  },
  vpc: {
    term: 'VPC',
    en: 'Virtual Private Cloud',
    reading: '브이피씨',
    plain:
      '클라우드 안에 울타리를 치고 우리만 쓰는 네트워크. 안에서 쓸 주소 범위와 드나드는 길을 직접 정한다.',
  },
  'internet-gateway': {
    term: '인터넷 게이트웨이',
    en: 'internet gateway',
    reading: '인터넷 게이트웨이',
    plain: 'VPC와 인터넷을 잇는 문. 이 문으로 가는 길이 있는 서브넷을 퍼블릭 서브넷이라고 부른다.',
  },
  'nat-gateway': {
    term: 'NAT 게이트웨이',
    en: 'NAT gateway',
    reading: '낫 게이트웨이',
    plain:
      '안쪽 서버가 인터넷으로 나갈 때 거치는 문. 나가는 연결은 되지만 밖에서 먼저 들어올 수는 없다.',
  },
  'security-group': {
    term: '보안 그룹',
    en: 'security group',
    reading: '시큐리티 그룹',
    plain: '클라우드 서버마다 붙이는 방화벽. 어느 포트를 누구에게 열지 허용할 것만 적는다.',
  },
  ec2: {
    term: 'EC2',
    en: 'Elastic Compute Cloud',
    reading: '이씨투',
    plain: 'AWS에서 빌려 쓰는 가상 서버. 크기를 골라 몇 분 안에 띄우고 언제든 없앨 수 있다.',
  },
  rds: {
    term: 'RDS',
    en: 'Relational Database Service',
    reading: '알디에스',
    plain: 'AWS의 관리형 관계형 데이터베이스. 설치, 백업, 패치, 고장 대응을 대신 해 준다.',
  },
  'multi-az': {
    term: '다중 AZ',
    en: 'Multi-AZ deployment',
    reading: '멀티 에이지',
    plain:
      '다른 가용 영역에 대기 DB를 두고 똑같이 써 두었다가, 원본이 고장 나면 자동으로 넘기는 구성.',
  },
  s3: {
    term: 'S3',
    en: 'Simple Storage Service',
    reading: '에스쓰리',
    plain: 'AWS의 객체 저장소. 버킷이라는 큰 칸에 이름을 붙여 파일을 넣고 꺼낸다.',
  },
  'presigned-url': {
    term: '미리 서명한 URL',
    en: 'presigned URL',
    reading: '프리사인드 유알엘',
    plain:
      '정해진 시간 동안만 파일 하나를 올리거나 받을 수 있게 서명을 붙인 주소. 가진 사람은 누구나 쓸 수 있다.',
  },
  iam: {
    term: 'IAM',
    en: 'Identity and Access Management',
    reading: '아이엠, 아이에이엠',
    plain:
      'AWS에서 누가 어떤 자원에 무엇을 해도 되는지 정하는 서비스. 적지 않은 것은 모두 거절한다.',
  },
  'iam-role': {
    term: '역할(IAM)',
    en: 'IAM role',
    reading: '롤',
    plain:
      '사람이나 서버가 필요할 때 빌려 쓰는 권한 묶음. 짧은 시간만 쓸 수 있는 열쇠를 받아서, 오래 쓰는 키를 저장하지 않아도 된다.',
  },
  'time-complexity': {
    term: '시간 복잡도',
    en: 'time complexity',
    reading: '타임 컴플렉시티',
    plain: '데이터가 늘어날 때 일의 횟수가 어떤 모양으로 늘어나는지 나타내는 말.',
  },
  'space-complexity': {
    term: '공간 복잡도',
    en: 'space complexity',
    reading: '스페이스 컴플렉시티',
    plain: '데이터가 늘어날 때 메모리를 얼마나 더 쓰는지 나타내는 말.',
  },
  'big-o': {
    term: '빅오 표기법',
    en: 'Big O notation',
    reading: '빅오 노테이션',
    plain:
      '가장 빨리 커지는 부분만 남겨 O(n), O(n²)처럼 적는 방법. 곱해진 숫자와 작은 부분은 버린다.',
  },
  amortized: {
    term: '분할 상환',
    en: 'amortized analysis',
    reading: '어모타이즈드',
    plain: '가끔 비싼 일을 여러 번에 나눠 계산한 비용. 모두 더해 횟수로 나누면 한 번은 싸다.',
  },
  array: {
    term: '배열',
    en: 'array',
    reading: '어레이',
    plain: '같은 크기의 칸을 메모리에 나란히 둔 자료구조. 몇 번째 값이든 계산해서 바로 꺼낸다.',
  },
  'dynamic-array': {
    term: '동적 배열',
    en: 'dynamic array',
    reading: '다이내믹 어레이',
    plain:
      '자리가 차면 더 넓은 곳으로 모두 옮겨 계속 늘어나는 배열. ArrayList와 자바스크립트 배열이 그렇다.',
  },
  'linked-list': {
    term: '연결 리스트',
    en: 'linked list',
    reading: '링크드 리스트',
    plain: '값마다 다음 값이 어디 있는지 적어 두어 줄줄이 이은 자료구조. 옮기지 않고 끼우고 뺀다.',
  },
  pointer: {
    term: '포인터',
    en: 'pointer',
    reading: '포인터',
    plain: '값 자체가 아니라, 값이 놓인 메모리의 주소를 담은 것.',
  },
  'hash-table': {
    term: '해시 테이블',
    en: 'hash table',
    reading: '해시 테이블',
    plain: '이름(키)을 숫자로 바꿔 넣을 칸을 정하는 자료구조. 뒤지지 않고 계산해서 바로 찾는다.',
  },
  'hash-function': {
    term: '해시 함수',
    en: 'hash function',
    reading: '해시 펑션',
    plain:
      '아무 길이의 값이나 넣으면 정해진 크기의 숫자를 내는 함수. 같은 값에는 늘 같은 숫자가 나온다.',
  },
  'hash-bucket': {
    term: '버킷',
    en: 'bucket',
    reading: '버킷',
    plain: '해시 테이블에서 값을 담는 칸 하나.',
  },
  'hash-collision': {
    term: '충돌(해시)',
    en: 'hash collision',
    reading: '해시 컬리전',
    plain: '서로 다른 키가 같은 칸으로 계산되는 일. 칸의 수가 정해져 있어 피할 수 없다.',
  },
  'load-factor': {
    term: '적재율',
    en: 'load factor',
    reading: '로드 팩터',
    plain: '칸의 수에 견줘 값이 얼마나 찼는지 나타내는 비율. 정한 선을 넘으면 칸을 늘린다.',
  },
  'stack-structure': {
    term: '스택',
    en: 'stack',
    reading: '스택',
    plain: '마지막에 넣은 것을 먼저 꺼내는 자료구조. 쌓아 둔 접시를 위에서부터 집는 것과 같다.',
  },
  'queue-structure': {
    term: '큐',
    en: 'queue',
    reading: '큐',
    plain: '먼저 넣은 것을 먼저 꺼내는 자료구조. 줄을 선 순서대로 나간다.',
  },
  deque: {
    term: '덱',
    en: 'deque (double-ended queue)',
    reading: '덱',
    plain: '앞과 뒤 양쪽에서 넣고 뺄 수 있는 줄.',
  },
  'priority-queue': {
    term: '우선순위 큐',
    en: 'priority queue',
    reading: '프라이어리티 큐',
    plain: '넣은 순서와 상관없이 가장 급한 것이 먼저 나오는 줄. 보통 힙으로 만든다.',
  },
  'divide-conquer': {
    term: '분할 정복',
    en: 'divide and conquer',
    reading: '디바이드 앤 컨커',
    plain: '큰 문제를 같은 모양의 작은 문제로 나눠 풀고, 답을 합치는 방법.',
  },
  'merge-sort': {
    term: '병합 정렬',
    en: 'merge sort',
    reading: '머지 소트',
    plain: '반으로 나눠 각각 정리한 뒤, 앞에서부터 견주며 하나로 합치는 정렬. 늘 O(n log n)이다.',
  },
  'quick-sort': {
    term: '퀵 정렬',
    en: 'quicksort',
    reading: '퀵 소트',
    plain:
      '기준값 하나를 골라 작은 것과 큰 것으로 가르기를 되풀이하는 정렬. 평균은 빠르지만 최악은 O(n²)이다.',
  },
  'stable-sort': {
    term: '안정 정렬',
    en: 'stable sort',
    reading: '스테이블 소트',
    plain: '기준이 같은 것끼리는 정렬한 뒤에도 원래 순서를 지키는 정렬.',
  },
  timsort: {
    term: '팀소트',
    en: 'Timsort',
    reading: '팀소트',
    plain:
      '이미 정렬된 구간을 찾아 병합하는, 병합 정렬과 삽입 정렬을 섞은 방법. 여러 언어의 기본 정렬이다.',
  },
  'binary-search': {
    term: '이진 탐색',
    en: 'binary search',
    reading: '바이너리 서치',
    plain: '정렬된 데이터의 가운데를 보고 답이 없는 절반을 버리기를 되풀이하는 찾기 방법.',
  },
  'tree-structure': {
    term: '트리',
    en: 'tree',
    reading: '트리',
    plain:
      '맨 위 하나에서 가지가 뻗어 내려가는 자료구조. 폴더 안의 폴더처럼 생겼고, 되돌아오는 길이 없다.',
  },
  bst: {
    term: '이진 탐색 트리',
    en: 'binary search tree',
    reading: '바이너리 서치 트리',
    plain: '왼쪽 아래는 나보다 작고 오른쪽 아래는 나보다 큰 트리. 내려가며 찾으면 된다.',
  },
  'balanced-tree': {
    term: '균형 이진 탐색 트리',
    en: 'balanced binary search tree',
    reading: '밸런스드 트리',
    plain: '한쪽으로 늘어지지 않게 넣고 뺄 때마다 모양을 고쳐, 높이를 낮게 지키는 이진 탐색 트리.',
  },
  'heap-structure': {
    term: '힙',
    en: 'heap',
    reading: '힙',
    plain:
      '부모가 자식보다 늘 작거나 같다는 약속만 지키는 트리. 가장 작은 값을 바로 꺼낸다. 힙 메모리와는 다른 것이다.',
  },
  trie: {
    term: '트라이',
    en: 'trie',
    reading: '트라이',
    plain: '단어를 한 글자씩 가지로 나눠 담은 트리. 앞글자가 같은 단어를 빠르게 모두 찾는다.',
  },
  'graph-structure': {
    term: '그래프',
    en: 'graph',
    reading: '그래프',
    plain: '점(정점)과 점을 잇는 선(간선)으로 관계를 나타내는 자료구조. 지하철 노선도처럼 생겼다.',
  },
  'adjacency-list': {
    term: '인접 리스트',
    en: 'adjacency list',
    reading: '어드제이슨시 리스트',
    plain: '점마다 바로 이어진 점들을 적어 두는, 그래프를 담는 방법.',
  },
  bfs: {
    term: 'BFS',
    en: 'breadth-first search',
    reading: '비에프에스, 너비 우선 탐색',
    plain: '가까운 곳부터 차례로 넓혀 가며 보는 탐색. 큐를 쓴다.',
  },
  dfs: {
    term: 'DFS',
    en: 'depth-first search',
    reading: '디에프에스, 깊이 우선 탐색',
    plain: '한 길을 끝까지 간 뒤 돌아와 다른 길로 가는 탐색. 스택이나 재귀를 쓴다.',
  },
  dijkstra: {
    term: '다익스트라',
    en: 'Dijkstra’s algorithm',
    reading: '다익스트라',
    plain: '길마다 걸리는 값이 다를 때, 가장 가까운 곳부터 확정해 가며 가장 짧은 길을 찾는 방법.',
  },
  'topological-sort': {
    term: '위상 정렬',
    en: 'topological sort',
    reading: '토폴로지컬 소트',
    plain: '먼저 해야 할 일이 얽혀 있을 때, 모두 지키는 순서를 찾는 방법.',
  },
  'union-find': {
    term: '유니온 파인드',
    en: 'union-find',
    reading: '유니온 파인드',
    plain: '무리마다 대표를 두어, 둘이 같은 무리인지 묻고 무리를 합치는 자료구조.',
  },
  recursion: {
    term: '재귀',
    en: 'recursion',
    reading: '리커전',
    plain: '함수가 더 작은 같은 문제로 자기 자신을 다시 부르는 방법.',
  },
  'dynamic-programming': {
    term: '동적 계획법',
    en: 'dynamic programming',
    reading: '다이내믹 프로그래밍, 디피',
    plain: '작은 문제의 답을 한 번만 구해 적어 두고 다시 쓰는 방법. 두 번 계산하지 않는다.',
  },
  memoization: {
    term: '메모이제이션',
    en: 'memoization',
    reading: '메모이제이션',
    plain: '함수의 답을 인자별로 적어 두고, 같은 인자가 오면 계산하지 않고 적어 둔 답을 주는 것.',
  },
  greedy: {
    term: '그리디',
    en: 'greedy algorithm',
    reading: '그리디',
    plain: '그때그때 가장 좋아 보이는 것을 고르고 돌아보지 않는 방법. 그래도 되는 문제에서만 맞다.',
  },
  backtracking: {
    term: '백트래킹',
    en: 'backtracking',
    reading: '백트래킹',
    plain: '하나씩 골라 나아가다가, 안 될 것이 분명하면 고른 것을 되돌리고 다른 길로 가는 방법.',
  },
  'two-pointers': {
    term: '투 포인터',
    en: 'two pointers',
    reading: '투 포인터',
    plain: '배열의 두 위치를 한 방향으로만 움직이며 한 번에 훑는 방법.',
  },
  'sliding-window': {
    term: '슬라이딩 윈도',
    en: 'sliding window',
    reading: '슬라이딩 윈도',
    plain: '이어진 구간을 창문처럼 밀면서, 들어온 것과 나간 것만 고쳐 계산하는 방법.',
  },
  'prefix-sum': {
    term: '누적 합',
    en: 'prefix sum',
    reading: '프리픽스 섬',
    plain: '처음부터 각 자리까지의 합을 미리 적어 둔 것. 어떤 구간의 합이든 뺄셈 한 번으로 구한다.',
  },
  jvm: {
    term: 'JVM',
    en: 'Java Virtual Machine',
    reading: '제이브이엠',
    plain:
      '자바 프로그램을 실행해 주는 프로그램. 컴퓨터마다 맞는 것이 있어, 같은 자바 파일이 어디서나 돈다.',
  },
  bytecode: {
    term: '바이트코드',
    en: 'bytecode',
    reading: '바이트코드',
    plain: '자바 코드를 컴파일하면 나오는 중간 언어. 사람도 기계도 아닌 JVM이 읽는다.',
  },
  jit: {
    term: 'JIT',
    en: 'just-in-time compilation',
    reading: '짓, 제이아이티',
    plain: '실행하면서 자주 불리는 코드를 골라 기계어로 미리 바꿔 두어 빠르게 하는 것.',
  },
  'generational-gc': {
    term: '세대별 GC',
    en: 'generational garbage collection',
    reading: '제너레이셔널 지씨',
    plain: '새 객체의 자리와 오래 산 객체의 자리를 나누고, 새 객체 쪽을 자주 비우는 방식.',
  },
  'stop-the-world': {
    term: '스톱 더 월드',
    en: 'stop-the-world',
    reading: '스톱 더 월드',
    plain: '메모리를 정리하는 동안 프로그램의 모든 스레드가 잠깐 멈추는 것.',
  },
  'string-pool': {
    term: '문자열 풀',
    en: 'string pool',
    reading: '스트링 풀',
    plain: '코드에 적은 문자열을 하나씩만 두고 여러 곳에서 함께 쓰게 하는 JVM의 보관소.',
  },
  'immutable-object': {
    term: '불변 객체',
    en: 'immutable object',
    reading: '이뮤터블 오브젝트',
    plain: '한 번 만들면 내용이 바뀌지 않는 객체. 바꾸고 싶으면 새로 만든다.',
  },
  'java-record': {
    term: '레코드',
    en: 'record',
    reading: '레코드',
    plain: '값을 담는 불변 클래스를 한 줄로 만드는 자바 문법. equals와 hashCode가 저절로 생긴다.',
  },
  ioc: {
    term: '제어의 역전',
    en: 'inversion of control (IoC)',
    reading: '인버전 오브 컨트롤, 아이오씨',
    plain: '객체를 만들고 잇고 부르는 흐름을 내 코드가 아니라 프레임워크가 쥐는 것.',
  },
  'spring-bean': {
    term: '빈',
    en: 'bean',
    reading: '빈',
    plain: '스프링이 만들어서 관리하는 객체.',
  },
  'spring-container': {
    term: '스프링 컨테이너',
    en: 'Spring container',
    reading: '스프링 컨테이너',
    plain:
      '빈을 만들고, 필요한 것을 넣어 주고, 끝날 때 정리하는 스프링의 중심. 도커의 컨테이너와는 다른 것이다.',
  },
  'singleton-scope': {
    term: '싱글톤 스코프',
    en: 'singleton scope',
    reading: '싱글톤 스코프',
    plain: '빈을 컨테이너에 하나만 만들어 모두가 함께 쓰는 방식. 스프링의 기본값이다.',
  },
  'auto-configuration': {
    term: '자동 설정',
    en: 'auto-configuration',
    reading: '오토 컨피규레이션',
    plain: '넣어 둔 라이브러리와 설정값을 보고, 스프링 부트가 흔히 쓰는 빈을 대신 만들어 주는 것.',
  },
  aop: {
    term: 'AOP',
    en: 'aspect-oriented programming',
    reading: '에이오피',
    plain:
      '트랜잭션이나 로그처럼 여러 곳에 되풀이되는 일을 한곳에 모아 실행 앞뒤에 끼워 넣는 방법.',
  },
  'spring-proxy': {
    term: '프록시',
    en: 'proxy',
    reading: '프록시',
    plain: '진짜 객체 대신 앞에 서서, 부름을 먼저 받아 할 일을 한 뒤 진짜에게 넘기는 객체.',
  },
  'checked-exception': {
    term: '체크 예외',
    en: 'checked exception',
    reading: '체크드 익셉션',
    plain: '잡거나 던진다고 적지 않으면 컴파일되지 않는 자바의 예외. IOException이 그렇다.',
  },
  'unchecked-exception': {
    term: '언체크 예외',
    en: 'unchecked exception',
    reading: '언체크드 익셉션',
    plain: '적지 않아도 되는 예외. RuntimeException과 그 자식들이다.',
  },
  'tx-propagation': {
    term: '전파',
    en: 'transaction propagation',
    reading: '트랜잭션 프로퍼게이션',
    plain: '이미 트랜잭션이 열려 있을 때, 함께할지 새로 열지를 정하는 규칙.',
  },
  jpa: {
    term: 'JPA',
    en: 'Jakarta Persistence API',
    reading: '제이피에이',
    plain:
      '자바 객체와 DB 표를 짝지어 다루는 방법을 정한 표준 규칙. 실제 일은 하이버네이트 같은 구현체가 한다.',
  },
  'persistence-context': {
    term: '영속성 컨텍스트',
    en: 'persistence context',
    reading: '퍼시스턴스 컨텍스트',
    plain: '꺼내 온 엔티티를 트랜잭션 동안 올려 두고 관리하는 책상 같은 공간.',
  },
  'dirty-checking': {
    term: '변경 감지',
    en: 'dirty checking',
    reading: '더티 체킹',
    plain: '꺼낼 때의 값과 지금 값을 견줘, 달라진 것만 저절로 DB에 반영하는 것.',
  },
  'jpa-flush': {
    term: '플러시',
    en: 'flush',
    reading: '플러시',
    plain: '모아 둔 변경을 SQL로 DB에 보내는 것. 확정(커밋)은 아니라서 되돌릴 수 있다.',
  },
  'jpa-lazy-loading': {
    term: '지연 로딩',
    en: 'lazy loading',
    reading: '레이지 로딩',
    plain: '이어진 엔티티를 미리 가져오지 않고, 실제로 쓰는 순간 DB에서 가져오는 것.',
  },
  'fetch-join': {
    term: '페치 조인',
    en: 'fetch join',
    reading: '페치 조인',
    plain: '이어진 엔티티까지 쿼리 한 번에 함께 가져오는 JPA의 조인.',
  },
  servlet: {
    term: '서블릿',
    en: 'servlet',
    reading: '서블릿',
    plain: '요청을 받아 응답을 만드는 자바의 표준 클래스. 톰캣 같은 서버가 불러 준다.',
  },
  'dispatcher-servlet': {
    term: 'DispatcherServlet',
    en: 'DispatcherServlet',
    reading: '디스패처 서블릿',
    plain: '모든 요청을 한곳에서 받아 맡을 컨트롤러를 찾고, 응답까지 지휘하는 스프링 MVC의 중심.',
  },
  'message-converter': {
    term: '메시지 컨버터',
    en: 'HTTP message converter',
    reading: '메시지 컨버터',
    plain: '요청 본문의 JSON을 객체로, 돌려줄 객체를 JSON으로 바꿔 주는 스프링의 부품.',
  },
  'servlet-filter': {
    term: '필터',
    en: 'servlet filter',
    reading: '필터',
    plain: '스프링 MVC에 닿기 전에 모든 요청과 응답이 지나는 입구. 보안과 CORS를 여기서 다룬다.',
  },
  'handler-interceptor': {
    term: '인터셉터',
    en: 'handler interceptor',
    reading: '인터셉터',
    plain: '어떤 컨트롤러가 맡을지 정해진 뒤, 그 앞뒤에 끼어드는 스프링의 부품.',
  },
  'controller-advice': {
    term: '@ControllerAdvice',
    en: '@ControllerAdvice',
    reading: '컨트롤러 어드바이스',
    plain: '여러 컨트롤러에서 난 예외를 한곳에서 받아 응답으로 바꾸는 스프링의 자리.',
  },
  'memory-visibility': {
    term: '가시성',
    en: 'visibility',
    reading: '비저빌리티',
    plain:
      '한 스레드가 바꾼 값이 다른 스레드에도 보이는 성질. 약속하지 않으면 옛 값이 보일 수 있다.',
  },
  'compare-and-swap': {
    term: 'CAS',
    en: 'compare-and-swap',
    reading: '씨에이에스, 컴페어 앤 스왑',
    plain: '내가 본 값이 아직 그대로일 때만 새 값으로 바꾸는 일을 한 번에 하는 CPU 명령.',
  },
  'virtual-thread': {
    term: '가상 스레드',
    en: 'virtual thread',
    reading: '버추얼 스레드',
    plain: 'JVM이 관리하는 가벼운 스레드. 기다리는 동안 운영체제의 스레드를 놓아준다.',
  },
  'thread-local': {
    term: 'ThreadLocal',
    en: 'ThreadLocal',
    reading: '스레드 로컬',
    plain: '스레드마다 따로 갖는 변수. 스레드를 돌려 쓰면 앞사람의 값이 남으니 쓰고 나서 비운다.',
  },
  'type-erasure': {
    term: '타입 소거',
    en: 'type erasure',
    reading: '타입 이레이저',
    plain: '제네릭의 타입 정보를 컴파일할 때만 쓰고 실행 중에는 지우는 자바의 방식.',
  },
  pecs: {
    term: 'PECS',
    en: 'producer extends, consumer super',
    reading: '펙스',
    plain: '값을 꺼내 주는 쪽이면 extends, 받아 담는 쪽이면 super를 쓰라는 외우기 말.',
  },
  'lambda-expression': {
    term: '람다',
    en: 'lambda expression',
    reading: '람다',
    plain: '이름 없이 짧게 쓰는 함수. 다른 메서드에 할 일을 값처럼 넘길 때 쓴다.',
  },
  'java-stream': {
    term: '스트림',
    en: 'stream',
    reading: '스트림',
    plain:
      '데이터를 고르고 바꾸고 모으는 일을 이어서 적는 자바의 방법. 결과를 달라고 할 때 비로소 움직인다.',
  },
  'exception-chaining': {
    term: '예외 연쇄',
    en: 'exception chaining',
    reading: '익셉션 체이닝',
    plain: '새 예외에 원래 예외를 원인으로 붙여, 처음 사고까지 거슬러 볼 수 있게 하는 것.',
  },
  'try-with-resources': {
    term: 'try-with-resources',
    en: 'try-with-resources',
    reading: '트라이 위드 리소스',
    plain: '파일이나 커넥션을 괄호 안에서 열면, 끝날 때 저절로 닫아 주는 자바 문법.',
  },
  'stored-xss': {
    term: '저장형 XSS',
    en: 'stored XSS',
    reading: '스토어드 엑스에스에스',
    plain: '공격 코드가 댓글처럼 서버에 저장됐다가, 그 화면을 연 모두의 브라우저에서 실행되는 XSS.',
  },
  'reflected-xss': {
    term: '반사형 XSS',
    en: 'reflected XSS',
    reading: '리플렉티드 엑스에스에스',
    plain: '주소에 담아 보낸 공격 코드가 응답 화면에 그대로 되돌아와 실행되는 XSS.',
  },
  'dom-xss': {
    term: 'DOM 기반 XSS',
    en: 'DOM-based XSS',
    reading: '돔 베이스드 엑스에스에스',
    plain:
      '서버를 거치지 않고, 브라우저의 자바스크립트가 주소 같은 값을 화면에 끼워 넣다가 실행되는 XSS.',
  },
  'html-sanitization': {
    term: '정화',
    en: 'HTML sanitization',
    reading: '새니타이제이션',
    plain: '사용자가 쓴 HTML에서 허용한 태그와 속성만 남기고 위험한 것을 걷어 내는 일.',
  },
  'same-site': {
    term: '같은 사이트',
    en: 'same-site',
    reading: '세임 사이트',
    plain:
      '등록된 도메인(example.com)이 같은 주소들의 묶음. 하위 도메인이 달라도 같은 사이트라서 출처보다 넓다.',
  },
  'csrf-token': {
    term: 'CSRF 토큰',
    en: 'CSRF token',
    reading: '씨에스알에프 토큰',
    plain:
      '서버가 우리 화면에만 나눠 주는 무작위 값. 요청에 함께 오지 않으면 다른 사이트가 시킨 일로 보고 거절한다.',
  },
  'security-filter-chain': {
    term: 'SecurityFilterChain',
    en: 'SecurityFilterChain',
    reading: '시큐리티 필터 체인',
    plain: '스프링 시큐리티가 요청을 차례로 검사하는 필터들의 줄. 주소마다 다른 줄을 둘 수 있다.',
  },
  'authentication-manager': {
    term: 'AuthenticationManager',
    en: 'AuthenticationManager',
    reading: '어센티케이션 매니저',
    plain: '아이디와 비밀번호처럼 내민 것이 맞는지 확인을 맡는 스프링 시큐리티의 관리자.',
  },
  'security-context': {
    term: 'SecurityContextHolder',
    en: 'SecurityContextHolder',
    reading: '시큐리티 컨텍스트 홀더',
    plain: '지금 요청을 보낸 사람이 누구인지 담아 두고 어디서든 꺼내 보는 자리.',
  },
  'slice-test': {
    term: '슬라이스 테스트',
    en: 'slice test',
    reading: '슬라이스 테스트',
    plain: '웹이나 DB처럼 필요한 한 층만 띄워서 하는 검사.',
  },
  mockmvc: {
    term: 'MockMvc',
    en: 'MockMvc',
    reading: '목 엠브이씨',
    plain: '진짜 네트워크 없이 스프링 MVC에 요청을 보내 보는 테스트 도구.',
  },
  'context-cache': {
    term: '컨텍스트 캐시',
    en: 'context caching',
    reading: '컨텍스트 캐시',
    plain: '설정이 같은 테스트끼리 한 번 띄운 스프링을 다시 쓰는 것. 설정이 다르면 새로 띄운다.',
  },
  'event-bubbling': {
    term: '버블링',
    en: 'event bubbling',
    reading: '버블링',
    plain: '이벤트가 눌린 요소에서 시작해 감싼 요소들로 차례로 올라가는 것.',
  },
  'event-capturing': {
    term: '캡처링',
    en: 'event capturing',
    reading: '캡처링',
    plain:
      '이벤트가 가장 바깥 요소에서 눌린 요소까지 차례로 내려가는 것. 버블링보다 먼저 일어난다.',
  },
  'default-action': {
    term: '기본 동작',
    en: 'default action',
    reading: '디폴트 액션',
    plain:
      '이벤트가 일어나면 브라우저가 알아서 하는 일. 링크를 누르면 이동하고, 폼을 보내면 새 화면이 열리는 것.',
  },
  debounce: {
    term: '디바운스',
    en: 'debounce',
    reading: '디바운스',
    plain: '잇달아 오는 이벤트가 멈출 때까지 기다렸다가 마지막에 한 번만 처리하는 방법.',
  },
  throttle: {
    term: '스로틀',
    en: 'throttle',
    reading: '스로틀',
    plain: '이벤트가 아무리 자주 와도 정한 시간에 한 번만 처리하는 방법.',
  },
  'group-by': {
    term: 'GROUP BY',
    en: 'GROUP BY',
    reading: '그룹 바이',
    plain: '같은 값을 가진 행들을 한 묶음으로 모으는 SQL 문법.',
  },
  'aggregate-function': {
    term: '집계 함수',
    en: 'aggregate function',
    reading: '애그리게이트 펑션',
    plain: '여러 행을 하나의 값으로 만드는 함수. 개수(COUNT), 합계(SUM), 평균(AVG) 등.',
  },
  'sql-null': {
    term: 'NULL',
    en: 'NULL',
    reading: '널',
    plain: '값이 없거나 모른다는 표시. 0이나 빈 글자와 다르고, 견주면 결과도 "모른다"가 된다.',
  },
  'window-function': {
    term: '윈도 함수',
    en: 'window function',
    reading: '윈도우 펑션',
    plain:
      '행을 합치지 않고, 묶음에서 계산한 값(순위, 누적 합계 등)을 행마다 붙여 주는 SQL 함수. OVER와 함께 쓴다.',
  },
  subquery: {
    term: '서브쿼리',
    en: 'subquery',
    reading: '서브쿼리',
    plain: 'SQL 문장 안에 들어 있는 또 다른 SQL 문장. 안쪽의 결과를 바깥에서 쓴다.',
  },
  cte: {
    term: 'CTE',
    en: 'common table expression',
    reading: '씨티이',
    plain: 'WITH로 중간 결과에 이름을 붙여, 긴 SQL을 위에서 아래로 읽히게 하는 문법.',
  },
  'clean-architecture': {
    term: '클린 아키텍처',
    en: 'clean architecture',
    reading: '클린 아키텍처',
    plain: '업무 규칙을 가운데 두고, 데이터베이스나 화면 같은 바깥이 규칙에 맞추게 하는 구조.',
  },
  'domain-model': {
    term: '도메인',
    en: 'domain model',
    reading: '도메인 모델',
    plain: '서비스가 다루는 업무와 그 규칙을 코드로 옮긴 것. "재고보다 많이 팔 수 없다" 같은 것.',
  },
  'use-case': {
    term: '유스케이스',
    en: 'use case',
    reading: '유스케이스',
    plain: '사용자가 하려는 일 하나("주문하기")를 처음부터 끝까지 이끄는 코드.',
  },
  'port-adapter': {
    term: '포트와 어댑터',
    en: 'ports and adapters',
    reading: '포트 앤드 어댑터',
    plain: '안쪽이 필요한 일의 모양(포트)을 정하고, 바깥이 거기에 맞춰 끼우는(어댑터) 방식.',
  },
  dip: {
    term: '의존 역전',
    en: 'dependency inversion',
    reading: '디펜던시 인버전',
    plain: '중요한 코드가 세부 코드에 기대지 않고, 둘 다 약속(인터페이스)에 기대게 하는 것.',
  },
  ddd: {
    term: '도메인 주도 설계',
    en: 'domain-driven design',
    reading: '디디디',
    plain: '업무의 말과 규칙을 중심에 두고 코드를 설계하는 방법.',
  },
  'ubiquitous-language': {
    term: '유비쿼터스 언어',
    en: 'ubiquitous language',
    reading: '유비쿼터스 랭귀지',
    plain: '현업과 개발자가 회의에서도 코드에서도 똑같이 쓰기로 한 말.',
  },
  'bounded-context': {
    term: '바운디드 컨텍스트',
    en: 'bounded context',
    reading: '바운디드 컨텍스트',
    plain: '한 낱말이 하나의 뜻으로 통하는 범위. 이 경계마다 모델을 따로 둔다.',
  },
  'ddd-entity': {
    term: '엔티티',
    en: 'entity',
    reading: '엔티티',
    plain: '값이 바뀌어도 번호가 같으면 같은 것으로 보는 대상. 회원, 주문 등.',
  },
  'value-object': {
    term: '값 객체',
    en: 'value object',
    reading: '밸류 오브젝트',
    plain: '값이 같으면 같은 것으로 보는 대상. 금액, 이메일 등. 고치지 않고 새것으로 바꾼다.',
  },
  aggregate: {
    term: '애그리거트',
    en: 'aggregate',
    reading: '애그리거트',
    plain: '함께 규칙을 지켜야 해서 한 덩어리로 묶은 객체들. 대표(루트)를 통해서만 고친다.',
  },
  'domain-event': {
    term: '도메인 이벤트',
    en: 'domain event',
    reading: '도메인 이벤트',
    plain: '업무에서 일어난 일("주문됨")을 알리는 기록. 다른 부분이 듣고 이어서 일한다.',
  },
  'load-average': {
    term: '부하 평균',
    en: 'load average',
    reading: '로드 애버리지',
    plain: 'CPU를 쓰고 있거나 기다리는 프로세스 수의 평균. 1분, 5분, 15분 값을 보여 준다.',
  },
  pipe: {
    term: '파이프',
    en: 'pipe',
    reading: '파이프',
    plain: '앞 명령의 출력을 뒤 명령의 입력으로 넘기는 기호(|).',
  },
  stdout: {
    term: '표준 출력',
    en: 'stdout',
    reading: '스탠다드 아웃',
    plain: '프로그램이 결과를 내보내는 기본 길. 오류는 따로 표준 오류(stderr)로 나온다.',
  },
  sigterm: {
    term: 'SIGTERM',
    en: 'SIGTERM',
    reading: '시그텀',
    plain:
      '프로그램에게 정리하고 끝내 달라고 부탁하는 신호. 듣지 않으면 SIGKILL(시그킬)로 강제로 끝낸다.',
  },
  systemd: {
    term: 'systemd',
    en: 'systemd',
    reading: '시스템디',
    plain: '리눅스에서 서비스를 띄우고, 죽으면 되살리고, 로그를 모으는 관리자.',
  },
  'shared-lock': {
    term: '공유 잠금',
    en: 'shared lock',
    reading: '셰어드 락',
    plain: '읽는 동안 다른 사람이 고치지 못하게 잡는 것. 여럿이 함께 잡을 수 있다.',
  },
  'advisory-lock': {
    term: 'advisory lock',
    en: 'advisory lock',
    reading: '어드바이저리 락',
    plain:
      '행이나 표가 아니라 우리가 정한 번호를 잠그는 것. 같은 번호를 잠그려는 쪽만 기다리며, 무엇을 지키는지는 코드끼리의 약속이다.',
  },
  'exclusive-lock': {
    term: '배타 잠금',
    en: 'exclusive lock',
    reading: '익스클루시브 락',
    plain: '고치기 위해 혼자 잡는 것. 풀릴 때까지 다른 사람은 고치거나 잡지 못한다.',
  },
  'gap-lock': {
    term: '갭 잠금',
    en: 'gap lock',
    reading: '갭 락',
    plain:
      '이미 있는 행과 행 사이의 빈 자리를 잠가, 그 사이에 새 행이 들어오지 못하게 하는 MySQL InnoDB의 잠금.',
  },
  'skip-locked': {
    term: 'SKIP LOCKED',
    en: 'SKIP LOCKED',
    reading: '스킵 락드',
    plain:
      '다른 사람이 잡고 있는 행은 기다리지 않고 건너뛰라는 SQL 표시. 여럿이 일을 나눠 집어 갈 때 쓴다.',
  },
  'backward-compatible': {
    term: '하위 호환',
    en: 'backward compatible',
    reading: '백워드 컴패터블',
    plain:
      '새 버전으로 바뀌어도, 옛 방식으로 쓰던 쪽이 아무것도 고치지 않고 그대로 쓸 수 있는 성질.',
  },
  'problem-details': {
    term: 'Problem Details',
    en: 'Problem Details',
    reading: '프라블럼 디테일즈',
    plain: 'API의 오류 응답을 어떤 모양으로 줄지 정한 표준(RFC 9457).',
  },
  webhook: {
    term: '웹훅',
    en: 'webhook',
    reading: '웹훅',
    plain: '일이 끝나거나 바뀌었을 때, 미리 알려 준 상대의 주소를 서버가 먼저 불러 알려 주는 방법.',
  },
  openapi: {
    term: 'OpenAPI',
    en: 'OpenAPI',
    reading: '오픈에이피아이',
    plain:
      'API의 주소, 요청, 응답을 정해진 모양으로 적는 설명서 표준. 여기서 코드나 가짜 서버를 만들어 낼 수 있다.',
  },
  'waiting-room': {
    term: '대기열',
    en: 'waiting room',
    reading: '웨이팅 룸',
    plain: '한꺼번에 몰린 사용자에게 순번을 주고, 서버가 감당할 만큼만 차례로 들여보내는 장치.',
  },
  'sorted-set': {
    term: 'Sorted Set',
    en: 'sorted set',
    reading: '소티드 셋',
    plain: '값마다 점수를 붙여 항상 점수 순으로 정렬해 두는 Redis의 자료형. 순위와 순번에 쓴다.',
  },
  'lua-script': {
    term: 'Lua 스크립트',
    en: 'Lua script',
    reading: '루아 스크립트',
    plain:
      'Redis 안에서 여러 명령을 한 덩어리로 돌리는 작은 프로그램. 도는 동안 다른 명령이 끼어들지 못한다.',
  },
  'reservation-hold': {
    term: '예약(자리 맡기)',
    en: 'reservation hold',
    reading: '레저베이션 홀드',
    plain:
      '결제가 끝날 때까지 정해진 시간 동안만 재고나 좌석을 맡아 두는 것. 시간이 지나면 되돌린다.',
  },
  'hot-key': {
    term: '핫 키',
    en: 'hot key',
    reading: '핫 키',
    plain: '요청이 유난히 몰리는 하나의 값. 서버를 늘려도 그 값이 있는 한 대만 바빠진다.',
  },
  'connection-registry': {
    term: '접속 목록',
    en: 'connection registry',
    reading: '커넥션 레지스트리',
    plain: '어느 사용자가 지금 어느 서버에 연결되어 있는지 모두가 볼 수 있게 적어 둔 것.',
  },
  'push-notification': {
    term: '푸시 알림',
    en: 'push notification',
    reading: '푸시 노티피케이션',
    plain: '앱을 켜 두지 않아도 휴대폰 회사의 서버를 거쳐 기기에 띄우는 알림.',
  },
  'fan-out': {
    term: '팬아웃',
    en: 'fan-out',
    reading: '팬아웃',
    plain: '하나의 메시지를 받을 사람 여럿에게 퍼뜨리는 것.',
  },
  'hybrid-fanout': {
    term: '하이브리드 팬아웃',
    en: 'hybrid fan-out',
    reading: '하이브리드 팬아웃',
    plain:
      '보통 사람의 글은 팔로워에게 미리 넣어 두고, 팔로워가 아주 많은 사람의 글만 읽을 때 합치는 방법.',
  },
  cqrs: {
    term: 'CQRS',
    en: 'Command Query Responsibility Segregation',
    reading: '씨큐알에스',
    plain:
      '데이터를 바꾸는 쪽과 읽는 쪽의 모델을 따로 두는 설계. 읽기 좋은 모양을 미리 만들어 둘 수 있다.',
  },
  'device-token': {
    term: '기기 토큰',
    en: 'device token',
    reading: '디바이스 토큰',
    plain: '푸시 알림을 보낼 기기의 주소. 앱을 지우거나 다시 깔면 바뀐다.',
  },
  'inverted-index': {
    term: '역색인',
    en: 'inverted index',
    reading: '인버티드 인덱스',
    plain: '낱말마다 그 낱말이 들어 있는 문서의 목록을 적어 둔 색인. 검색 엔진의 뼈대다.',
  },
  'search-analyzer': {
    term: '분석기',
    en: 'analyzer',
    reading: '애널라이저',
    plain: '글을 검색에 쓸 낱말로 자르고, 조사나 대소문자를 다듬어 모양을 맞추는 것.',
  },
  ngram: {
    term: 'n-gram',
    en: 'n-gram',
    reading: '엔그램',
    plain: '글자를 정해진 개수씩 겹쳐 자른 조각. 사전에 없는 말도 찾을 수 있지만 조각이 많아진다.',
  },
  bm25: {
    term: 'BM25',
    en: 'BM25',
    reading: '비엠 이십오',
    plain: '드문 낱말일수록, 자주 나올수록, 글이 짧을수록 높은 점수를 주는 검색 순위 셈법.',
  },
  cdc: {
    term: 'CDC',
    en: 'change data capture',
    reading: '씨디씨',
    plain: '데이터베이스의 변경 기록을 읽어, 바뀐 내용을 다른 곳으로 차례로 옮기는 방법.',
  },
  iterable: {
    term: '이터러블',
    en: 'iterable',
    reading: '이터러블',
    plain: 'for...of로 하나씩 꺼낼 수 있는 것. 배열, 문자열, Map 등.',
  },
  iterator: {
    term: '이터레이터',
    en: 'iterator',
    reading: '이터레이터',
    plain: 'next()를 부를 때마다 다음 값과 끝났는지를 알려 주는 객체.',
  },
  generator: {
    term: '제너레이터',
    en: 'generator',
    reading: '제너레이터',
    plain: '실행하다 yield에서 멈추고, 나중에 그 자리부터 이어 갈 수 있는 함수.',
  },
  'lazy-evaluation': {
    term: '지연 평가',
    en: 'lazy evaluation',
    reading: '레이지 이밸류에이션',
    plain: '값을 미리 다 만들지 않고, 필요한 때에 필요한 만큼만 만드는 방법.',
  },
  'async-iterator': {
    term: '비동기 이터레이터',
    en: 'async iterator',
    reading: '에이싱크 이터레이터',
    plain: '다음 값이 나중에 도착하는 이터레이터. for await로 하나씩 기다리며 받는다.',
  },
  'schema-migration': {
    term: '스키마 마이그레이션',
    en: 'schema migration',
    reading: '스키마 마이그레이션',
    plain: '데이터베이스 표의 모양을 바꾸는 명령을 번호 붙은 파일로 남기고 차례로 적용하는 일.',
  },
  'expand-contract': {
    term: '확장-축소',
    en: 'expand and contract',
    reading: '익스팬드 앤 컨트랙트',
    plain:
      '새것을 먼저 더하고, 옮긴 다음, 옛것을 마지막에 지우는 변경 방법. 멈추지 않고 바꿀 때 쓴다.',
  },
  backfill: {
    term: '백필',
    en: 'backfill',
    reading: '백필',
    plain: '새로 만든 자리에 옛 데이터를 뒤늦게 채워 넣는 일.',
  },
  testcontainers: {
    term: 'Testcontainers',
    en: 'Testcontainers',
    reading: '테스트컨테이너스',
    plain: '테스트할 때 진짜 데이터베이스나 큐를 컨테이너로 잠깐 띄우고 끝나면 치워 주는 도구.',
  },
  'contract-test': {
    term: '계약 테스트',
    en: 'contract test',
    reading: '컨트랙트 테스트',
    plain:
      '부르는 쪽이 기대하는 요청과 답의 모양을 적어 두고, 답하는 쪽이 지키는지 확인하는 테스트.',
  },
  coverage: {
    term: '커버리지',
    en: 'code coverage',
    reading: '커버리지',
    plain: '테스트를 돌리는 동안 한 번이라도 실행된 코드의 비율.',
  },
  ascii: {
    term: 'ASCII',
    en: 'ASCII',
    reading: '아스키',
    plain: '영어 글자와 숫자, 기호 128개에 번호를 붙인 오래된 목록.',
  },
  unicode: {
    term: '유니코드',
    en: 'Unicode',
    reading: '유니코드',
    plain:
      '세상의 글자마다 번호를 하나씩 붙인 목록. 번호를 어떻게 저장할지는 UTF-8 같은 방법이 따로 정한다.',
  },
  'code-point': {
    term: '코드 포인트',
    en: 'code point',
    reading: '코드 포인트',
    plain: '유니코드에서 글자에 붙인 번호. U+AC00처럼 적는다.',
  },
  'utf-8': {
    term: 'UTF-8',
    en: 'UTF-8',
    reading: '유티에프 에이트',
    plain: '유니코드 번호를 1~4바이트로 적는 방법. 영어는 1바이트, 한글은 3바이트다.',
  },
  bom: {
    term: 'BOM',
    en: 'byte order mark',
    reading: '봄',
    plain: '파일 맨 앞에 붙어 인코딩을 알려 주는 보이지 않는 글자.',
  },
  'unicode-normalization': {
    term: '유니코드 정규화',
    en: 'Unicode normalization',
    reading: '유니코드 노멀라이제이션',
    plain: '한 덩어리로 적은 글자와 풀어 적은 글자를 한 가지 모양으로 맞추는 일.',
  },
  stream: {
    term: '스트림',
    en: 'stream',
    reading: '스트림',
    plain: '데이터를 한꺼번에 올리지 않고 조각으로 조금씩 흘려보내는 방법.',
  },
  buffer: {
    term: '버퍼',
    en: 'buffer',
    reading: '버퍼',
    plain: '속도가 다른 둘 사이에서 데이터를 잠깐 쌓아 두는 메모리.',
  },
  backpressure: {
    term: '백프레셔',
    en: 'backpressure',
    reading: '백프레셔',
    plain: '받는 쪽이 느릴 때 그 신호가 거꾸로 전해져 보내는 쪽이 속도를 줄이는 것.',
  },
  'token-bucket': {
    term: '토큰 버킷',
    en: 'token bucket',
    reading: '토큰 버킷',
    plain:
      '일정한 속도로 토큰이 차는 통을 두고, 요청마다 하나씩 쓰게 하는 제한 방법. 잠깐 몰리는 것은 봐준다.',
  },
  'payment-gateway': {
    term: '결제 대행사',
    en: 'payment gateway (PG)',
    reading: '페이먼트 게이트웨이, 피지',
    plain: '카드사와 가게 사이에서 결제를 대신 처리해 주는 회사.',
  },
  'state-machine': {
    term: '상태 기계',
    en: 'state machine',
    reading: '스테이트 머신',
    plain: '가질 수 있는 상태와, 어디에서 어디로 갈 수 있는지를 정해 둔 것.',
  },
  'payment-reconciliation': {
    term: '대사',
    en: 'reconciliation',
    reading: '리컨실리에이션',
    plain: '우리 기록과 상대의 기록을 한 줄씩 견줘 어긋난 것을 찾는 일.',
  },
  ledger: {
    term: '원장',
    en: 'ledger',
    reading: '레저',
    plain: '돈의 움직임을 지우지 않고 한 줄씩 쌓아 적은 기록.',
  },
  kafka: {
    term: '카프카',
    en: 'Apache Kafka',
    reading: '아파치 카프카',
    plain: '메시지를 지우지 않고 차례로 쌓아 두고, 여러 곳이 저마다의 속도로 읽게 하는 시스템.',
  },
  'kafka-topic': {
    term: '토픽',
    en: 'topic',
    reading: '토픽',
    plain: '카프카에서 메시지를 주제별로 나눈 이름. 주문, 결제처럼 붙인다.',
  },
  'kafka-partition': {
    term: '파티션',
    en: 'partition',
    reading: '파티션',
    plain: '토픽을 나눈 묶음. 순서는 한 파티션 안에서만 지켜진다.',
  },
  'kafka-offset': {
    term: '오프셋',
    en: 'offset',
    reading: '오프셋',
    plain: '파티션에서 메시지의 자리 번호. 어디까지 읽었는지 기억하는 데 쓴다.',
  },
  'consumer-group': {
    term: '컨슈머 그룹',
    en: 'consumer group',
    reading: '컨슈머 그룹',
    plain: '한 토픽의 파티션을 나눠 맡아 함께 처리하는 프로그램들의 모임.',
  },
  rebalance: {
    term: '리밸런스',
    en: 'rebalance',
    reading: '리밸런스',
    plain: '컨슈머가 들어오거나 나갈 때 누가 어느 파티션을 맡을지 다시 나누는 일.',
  },
  'service-worker': {
    term: '서비스 워커',
    en: 'service worker',
    reading: '서비스 워커',
    plain:
      '화면과 따로 돌면서 네트워크 요청을 먼저 받아, 저장해 둔 것으로 답하게 할 수 있는 스크립트.',
  },
  pwa: {
    term: 'PWA',
    en: 'Progressive Web App',
    reading: '피더블유에이',
    plain: '홈 화면에 설치하고 오프라인에서도 열 수 있게 만든 웹 앱.',
  },
  'sw-waiting': {
    term: '대기',
    en: 'waiting',
    reading: '웨이팅',
    plain: '새 서비스 워커가 설치는 됐지만, 옛것을 쓰는 탭이 닫히기를 기다리는 상태.',
  },
  'copy-on-write': {
    term: '쓸 때 복사',
    en: 'copy-on-write',
    reading: '카피 온 라이트',
    plain: '복사했다고만 해 두고 함께 쓰다가, 누가 고치려는 순간 그 부분만 진짜로 복사하는 방법.',
  },
  'session-fixation': {
    term: '세션 고정',
    en: 'session fixation',
    reading: '세션 픽세이션',
    plain: '공격자가 미리 아는 세션 번호를 쓰게 만든 뒤, 로그인하면 그 번호로 들어오는 공격.',
  },
  'live-binding': {
    term: '살아 있는 연결',
    en: 'live binding',
    reading: '라이브 바인딩',
    plain: 'import한 이름이 값의 복사본이 아니라 원래 변수를 계속 가리키는 것.',
  },
  mtls: {
    term: '상호 TLS',
    en: 'mutual TLS',
    reading: '엠티엘에스',
    plain: '서버뿐 아니라 접속하는 쪽도 인증서를 보여 서로 확인하는 방식.',
  },
  'read-write-lock': {
    term: '읽기-쓰기 잠금',
    en: 'read-write lock',
    reading: '리드 라이트 락',
    plain: '읽는 쪽끼리는 함께 들어가고, 쓰는 쪽은 혼자만 들어가게 하는 잠금.',
  },
  'write-skew': {
    term: '쓰기 스큐',
    en: 'write skew',
    reading: '라이트 스큐',
    plain: '두 작업이 같은 것을 보고 서로 다른 줄을 고쳐, 함께 보면 규칙이 깨지는 일.',
  },
  'token-introspection': {
    term: '토큰 확인 요청',
    en: 'token introspection',
    reading: '토큰 인트로스펙션',
    plain: '받은 토큰이 아직 유효한지 발급한 서버에 물어보는 방법.',
  },
  'partial-index': {
    term: '부분 인덱스',
    en: 'partial index',
    reading: '파셜 인덱스',
    plain: '조건에 맞는 줄만 적어 작게 만든 인덱스.',
  },
  icmp: {
    term: 'ICMP',
    en: 'Internet Control Message Protocol',
    reading: '아이씨엠피',
    plain:
      '패킷을 보내다 생긴 문제를 알려 주는 약속. "너무 커요", "길이 없어요", "수명이 다했어요" 같은 알림이다. ping도 이것을 쓴다.',
  },
  vacuum: {
    term: 'VACUUM',
    en: 'vacuum',
    reading: '배큠',
    plain:
      'PostgreSQL에서 아무도 보지 않는 옛 줄을 치워, 그 자리를 다시 쓸 수 있게 하는 청소 작업. 보통 알아서 돈다.',
  },
  wal: {
    term: 'WAL',
    en: 'Write-Ahead Log',
    reading: '왈',
    plain:
      '본문을 고치기 전에 "무엇을 어떻게 바꾼다"를 먼저 적어 두는 일지. 갑자기 꺼져도 이것을 보고 이어서 고친다.',
  },
  eslint: {
    term: 'ESLint',
    en: 'ESLint',
    reading: '이에스린트',
    plain:
      '자바스크립트 코드를 실행하지 않고 읽어 보며, 잘못되기 쉬운 곳과 팀의 규칙에 어긋난 곳을 찾아 주는 도구.',
  },
  prettier: {
    term: 'Prettier',
    en: 'Prettier',
    reading: '프리티어',
    plain:
      '들여쓰기, 따옴표, 줄바꿈 같은 코드의 모양을 정해진 대로 맞춰 주는 도구. 뜻은 바꾸지 않는다.',
  },
  dependabot: {
    term: 'Dependabot',
    en: 'Dependabot',
    reading: '디펜더봇',
    plain:
      '가져다 쓰는 라이브러리에 새 버전이나 알려진 보안 구멍이 나오면, 버전을 올리는 PR을 대신 만들어 주는 GitHub의 도구.',
  },
  'peer-dependency': {
    term: 'peer dependency',
    en: 'peer dependency',
    reading: '피어 디펜던시',
    plain:
      '라이브러리가 "이것이 필요하지만 직접 가져오지 않을 테니, 쓰는 쪽에 있는 것을 쓰겠다"고 적어 둔 것. React처럼 하나만 있어야 하는 것에 쓴다.',
  },
  monorepo: {
    term: '모노레포',
    en: 'monorepo',
    reading: '모노레포',
    plain: '여러 프로젝트를 저장소 하나에 함께 두는 방식. 프로그램은 따로 배포할 수 있다.',
  },
  nx: {
    term: 'Nx',
    en: 'Nx',
    reading: '엔엑스',
    plain:
      '모노레포를 돕는 도구. 고친 것에 영향받는 프로젝트만 골라 검사하고, 한 번 한 일은 결과를 저장해 두었다 꺼낸다.',
  },
  fsd: {
    term: 'FSD',
    en: 'Feature-Sliced Design',
    reading: '에프에스디',
    plain:
      '화면 코드를 층(화면, 기능, 업무에 나오는 것, 공통 도구)으로 나누고, 위층이 아래층만 가져다 쓰게 하는 폴더 구조 규칙.',
  },
  authjs: {
    term: 'NextAuth',
    en: 'Auth.js',
    reading: '넥스트오스',
    plain: 'Next.js에서 구글·깃허브 같은 로그인을 붙여 주는 라이브러리. 새 이름은 Auth.js다.',
  },
  'close-wait': {
    term: 'CLOSE_WAIT',
    en: 'CLOSE_WAIT',
    reading: '클로즈 웨이트',
    plain:
      '상대는 연결을 끊었는데 우리 프로그램이 아직 닫지 않은 상태. 계속 늘어나면 우리 코드가 닫는 일을 빠뜨린 것이다.',
    example: '외부 API의 응답을 끝까지 읽지 않고 버려두면 이 상태의 연결이 하나씩 쌓인다.',
  },
  hpack: {
    term: 'HPACK',
    en: 'Header Compression for HTTP/2',
    reading: '에이치팩',
    plain:
      'HTTP/2가 헤더를 줄이는 방법. 자주 쓰거나 이미 보낸 헤더를 표에 적어 두고 번호로 대신한다.',
  },
  'session-storage': {
    term: 'sessionStorage',
    en: 'sessionStorage',
    reading: '세션 스토리지',
    plain:
      '브라우저가 탭마다 따로 두는 작은 저장소. 탭을 닫으면 사라지고, 서버로 저절로 보내지 않는다.',
    example: '같은 사이트를 새 탭으로 열면 이전 탭의 값이 보이지 않는다.',
  },
  statefulset: {
    term: 'StatefulSet',
    en: 'StatefulSet',
    reading: '스테이트풀셋',
    plain:
      '쿠버네티스에서 이름과 디스크가 정해진 파드를 돌보는 관리자. 파드가 다시 떠도 같은 이름으로 같은 디스크에 붙는다.',
    example: 'DB를 세 대 띄우면 db-0, db-1, db-2가 저마다 자기 디스크를 갖는다.',
  },
  hpa: {
    term: 'HPA',
    en: 'Horizontal Pod Autoscaler',
    reading: '에이치피에이',
    plain: 'CPU 같은 값을 보고 파드 수를 저절로 늘리고 줄이는 쿠버네티스 기능.',
  },
  concurrency: {
    term: '동시성',
    en: 'concurrency',
    reading: '동시성, 컨커런시',
    plain: '여러 일을 번갈아 돌봐서 함께 나아가게 하는 것. 코어가 하나여도 된다.',
    example: '혼자 일하는 요리사가 국을 끓이는 동안 나물을 무친다.',
  },
  parallelism: {
    term: '병렬성',
    en: 'parallelism',
    reading: '병렬성, 패럴렐리즘',
    plain: '여러 일을 정말 같은 순간에 하는 것. 코어가 여러 개 있어야 한다.',
    example: '요리사 둘이 화구 두 개에서 동시에 볶는다.',
  },
  v8: {
    term: 'V8',
    en: 'V8',
    reading: '브이에잇',
    plain:
      '크롬과 Node.js가 함께 쓰는 자바스크립트 엔진. 우리가 적은 코드를 읽고 실행하는 부분이다.',
  },
  libuv: {
    term: 'libuv',
    en: 'libuv',
    reading: '리브유브이',
    plain:
      'Node.js에서 이벤트 루프와 파일·네트워크 처리를 맡는 라이브러리. 기다리는 일을 운영체제나 숨은 스레드에 맡긴다.',
  },
  'error-boundary': {
    term: '에러 바운더리',
    en: 'error boundary',
    reading: '에러 바운더리',
    plain:
      'React에서 아래쪽 컴포넌트가 그리다 낸 오류를 붙잡아, 화면 전체가 사라지는 대신 다른 화면을 보여 주는 컴포넌트.',
  },
  'controlled-input': {
    term: '제어 컴포넌트',
    en: 'controlled component',
    reading: '제어 컴포넌트',
    plain:
      '입력칸의 값을 React의 state가 쥐고 있는 방식. 한 글자를 칠 때마다 state가 바뀌고 화면이 다시 그려진다.',
  },
  'uncontrolled-input': {
    term: '비제어 컴포넌트',
    en: 'uncontrolled component',
    reading: '비제어 컴포넌트',
    plain: '입력칸의 값을 브라우저가 그대로 쥐고 있고, 필요할 때만 꺼내 읽는 방식.',
  },
  'history-api': {
    term: 'History API',
    en: 'History API',
    reading: '히스토리 에이피아이',
    plain: '페이지를 새로 받지 않고 주소창의 주소와 뒤로 가기 기록만 바꾸는 브라우저 기능.',
    example: 'history.pushState로 주소를 /orders/7로 바꿔도 서버에는 요청이 가지 않는다.',
  },
  'test-stub': {
    term: '스텁',
    en: 'stub',
    reading: '스텁',
    plain: '테스트에서 진짜 대신 정해 둔 답만 돌려주는 대역.',
    example: '"잔액을 물으면 늘 1만 원이라고 답해라"',
  },
  'test-spy': {
    term: '스파이',
    en: 'spy',
    reading: '스파이',
    plain: '테스트에서 몇 번, 어떤 값으로 불렸는지 적어 두는 대역.',
  },
  'test-fake': {
    term: '페이크',
    en: 'fake',
    reading: '페이크',
    plain: '간단하지만 실제로 돌아가는 대역. 메모리에 저장하는 DB 같은 것.',
  },
  'class-loader': {
    term: '클래스 로더',
    en: 'class loader',
    reading: '클래스 로더',
    plain: '자바 클래스 파일을 찾아 JVM 메모리에 올리는 부품. 처음 쓰일 때 올린다.',
  },
  metaspace: {
    term: '메타스페이스',
    en: 'Metaspace',
    reading: '메타스페이스',
    plain: 'JVM이 클래스의 이름, 메서드, 바이트코드 같은 정보를 두는 곳. 힙 밖에 있다.',
  },
  was: {
    term: 'WAS',
    en: 'Web Application Server',
    reading: '와스, 웹 애플리케이션 서버',
    plain: '요청이 올 때 코드를 돌려 답을 만들어 주는 서버. 자바에서는 톰캣이 대표다.',
    example: 'Nginx는 만들어 둔 파일을 주고, 톰캣은 자바 코드를 돌린 결과를 준다.',
  },
  'happens-before': {
    term: 'happens-before',
    en: 'happens-before',
    reading: '해픈스 비포',
    plain:
      '자바가 약속하는 앞뒤 관계. 앞의 일이 뒤의 일보다 happens-before면, 앞에서 쓴 값이 뒤에서 반드시 보인다.',
  },
  'reasoning-model': {
    term: '추론 모델',
    en: 'reasoning model',
    reading: '추론 모델, 리즈닝 모델',
    plain: '답을 쓰기 전에 풀이를 먼저 길게 써 보는 LLM. 어려운 문제에 강하지만 느리고 비싸다.',
  },
  'git-flow': {
    term: 'Git Flow',
    en: 'Git Flow',
    reading: '깃 플로',
    plain:
      '운영용 main과 개발용 develop을 오래 두고, 기능·릴리스·긴급 수정 브랜치를 따로 두는 브랜치 전략.',
  },
  'github-flow': {
    term: 'GitHub Flow',
    en: 'GitHub Flow',
    reading: '깃허브 플로',
    plain: 'main 하나만 오래 두고, 작업마다 짧은 브랜치를 따서 PR로 합치는 브랜치 전략.',
  },
  'trunk-based': {
    term: '트렁크 기반 개발',
    en: 'trunk-based development',
    reading: '트렁크 베이스드',
    plain:
      '모두가 하나의 브랜치에 적어도 하루 한 번 합치는 방식. 덜 된 기능은 기능 플래그로 꺼 둔다.',
  },
  overloading: {
    term: '오버로딩',
    en: 'overloading',
    reading: '오버로딩',
    plain: '이름은 같고 받는 값의 종류나 개수가 다른 메서드를 여러 개 두는 것.',
    example: 'print(1)과 print("글자")',
  },
  overriding: {
    term: '오버라이딩',
    en: 'overriding',
    reading: '오버라이딩',
    plain: '부모가 물려준 메서드를 자식이 같은 모양으로 다시 쓰는 것.',
  },
  'dynamic-dispatch': {
    term: '동적 디스패치',
    en: 'dynamic dispatch',
    reading: '다이내믹 디스패치',
    plain: '어느 메서드를 돌릴지 변수의 타입이 아니라 실제 객체를 보고 실행할 때 고르는 것.',
  },
  'abstract-class': {
    term: '추상 클래스',
    en: 'abstract class',
    reading: '앱스트랙트 클래스',
    plain: '일부가 비어 있어 그대로는 객체를 만들 수 없고, 자식이 빈 곳을 채워야 하는 클래스.',
  },
  'java-interface': {
    term: '인터페이스',
    en: 'interface',
    reading: '인터페이스',
    plain: '"이런 일을 할 수 있다"는 약속만 적어 둔 것. 한 클래스가 여러 개를 지킬 수 있다.',
  },
  'access-modifier': {
    term: '접근 제어자',
    en: 'access modifier',
    reading: '액세스 모디파이어',
    plain: '이 필드나 메서드를 어디까지 쓸 수 있는지 정하는 말. private, protected, public이 있다.',
  },
  annotation: {
    term: '애너테이션',
    en: 'annotation',
    reading: '애너테이션',
    plain: '코드에 붙이는 이름표. 스스로 하는 일은 없고, 누가 읽고 그에 맞게 움직인다.',
    example: '@Service, @Override',
  },
  reflection: {
    term: '리플렉션',
    en: 'reflection',
    reading: '리플렉션',
    plain: '실행 중에 클래스의 필드와 메서드 목록을 들여다보고, 이름으로 찾아 부르는 기능.',
  },
  serialization: {
    term: '직렬화',
    en: 'serialization',
    reading: '시리얼라이제이션',
    plain:
      '메모리의 객체를 저장하거나 보낼 수 있게 한 줄의 바이트로 바꾸는 것. 되돌리는 것은 역직렬화.',
  },
  'sealed-class': {
    term: '봉인 클래스',
    en: 'sealed class',
    reading: '실드 클래스',
    plain: '누가 나를 상속할 수 있는지 목록으로 정해 둔 클래스나 인터페이스.',
  },
  'star-method': {
    term: 'STAR',
    en: 'Situation, Task, Action, Result',
    reading: '스타',
    plain: '경험을 상황, 맡은 일, 한 일, 결과 순으로 말하는 틀.',
  },
  'elevator-pitch': {
    term: '1분 자기소개',
    en: 'elevator pitch',
    reading: '엘리베이터 피치',
    plain: '아주 짧은 시간에 나를 소개하는 말. 듣는 사람이 더 묻고 싶어지는 것이 목적이다.',
  },
  'unhandled-rejection': {
    term: '놓친 거절',
    en: 'unhandled rejection',
    reading: '언핸들드 리젝션',
    plain:
      '실패한 Promise를 아무도 처리하지 않은 것. 브라우저는 콘솔에 알리고, Node.js는 기본으로 프로세스를 끝낸다.',
  },
  'source-map': {
    term: '소스 맵',
    en: 'source map',
    reading: '소스 맵',
    plain: '줄이고 합친 코드의 자리를 원래 코드의 파일과 줄 번호로 되돌려 주는 표.',
  },
  'error-tracking': {
    term: '오류 수집',
    en: 'error tracking',
    reading: '에러 트래킹',
    plain: '사용자의 화면에서 난 오류를 서버로 모아 묶어 보여 주는 일. Sentry가 대표다.',
  },
  'db-page': {
    term: '쪽(페이지)',
    en: 'page',
    reading: '페이지',
    plain:
      'DB가 디스크에서 한 번에 읽고 쓰는 크기. PostgreSQL은 8KB, MySQL InnoDB는 16KB가 기본이다.',
  },
  'buffer-pool': {
    term: '버퍼 풀',
    en: 'buffer pool',
    reading: '버퍼 풀',
    plain:
      'DB가 디스크에서 읽은 쪽을 올려 두는 메모리. 여기 있으면 디스크에 가지 않는다. PostgreSQL에서는 shared buffers라고 부른다.',
  },
  checkpoint: {
    term: '체크포인트',
    en: 'checkpoint',
    reading: '체크포인트',
    plain:
      '메모리에서만 고친 쪽들을 디스크로 내려보내고, 되살릴 때 여기부터 보면 된다고 표시하는 일.',
  },
  'crash-recovery': {
    term: '크래시 복구',
    en: 'crash recovery',
    reading: '크래시 리커버리',
    plain: 'DB가 갑자기 꺼졌다 켜졌을 때 일지를 다시 읽어 확정된 내용을 되살리는 일.',
  },
  'lsm-tree': {
    term: 'LSM 트리',
    en: 'LSM tree',
    reading: '엘에스엠 트리',
    plain: '쓰는 것을 메모리에 모았다가 정렬된 파일로 한꺼번에 내려놓는 저장 방식. 쓰기에 강하다.',
    example: 'Cassandra, RocksDB',
  },
  oltp: {
    term: 'OLTP',
    en: 'Online Transaction Processing',
    reading: '오엘티피',
    plain: '주문, 결제처럼 몇 줄씩 자주 읽고 쓰는 일.',
  },
  olap: {
    term: 'OLAP',
    en: 'Online Analytical Processing',
    reading: '오엘에이피, 올랩',
    plain: '월별 매출처럼 아주 많은 줄을 훑어 계산하는 일.',
  },
  columnar: {
    term: '칸 저장',
    en: 'columnar storage',
    reading: '컬럼형 저장',
    plain:
      '표를 줄이 아니라 칸(컬럼)끼리 모아 저장하는 방식. 몇 칸만 골라 많은 줄을 계산할 때 빠르다.',
  },
  pitr: {
    term: '시점 복구',
    en: 'point-in-time recovery',
    reading: '피아이티알, 포인트 인 타임 리커버리',
    plain: '백업에 일지를 이어 붙여, 원하는 시각의 모습으로 되돌리는 것.',
  },
  'logical-backup': {
    term: '논리 백업',
    en: 'logical backup',
    reading: '로지컬 백업',
    plain:
      '데이터를 SQL이나 그와 비슷한 내용으로 뽑아 두는 백업. 다른 버전으로도 옮길 수 있지만 크면 느리다.',
    example: 'pg_dump, mysqldump',
  },
  'physical-backup': {
    term: '물리 백업',
    en: 'physical backup',
    reading: '피지컬 백업',
    plain: 'DB의 파일을 그대로 베끼는 백업. 큰 DB에 빠르고, 일지와 함께 시점 복구에 쓴다.',
  },
  mitigation: {
    term: '완화',
    en: 'mitigation',
    reading: '미티게이션',
    plain: '원인을 고치기 전에 먼저 피해를 멈추는 일. 되돌리기, 기능 끄기 등.',
  },
  'on-call': {
    term: '온콜',
    en: 'on-call',
    reading: '온콜',
    plain: '정해진 기간 동안 장애 알림을 받고 먼저 나서는 당번.',
  },
  'incident-commander': {
    term: '지휘 담당',
    en: 'incident commander',
    reading: '인시던트 커맨더',
    plain: '장애 때 직접 고치지 않고, 무엇을 할지 정하고 사람을 나누는 사람.',
  },
  runbook: {
    term: '런북',
    en: 'runbook',
    reading: '런북',
    plain: '이런 알림이 울리면 무엇부터 보고 무엇을 하는지 적어 둔 순서표.',
  },
  rto: {
    term: 'RTO',
    en: 'Recovery Time Objective',
    reading: '알티오',
    plain: '멈춘 뒤 얼마 안에 다시 켤지 정한 목표 시간.',
  },
  rpo: {
    term: 'RPO',
    en: 'Recovery Point Objective',
    reading: '알피오',
    plain: '되살렸을 때 데이터를 얼마 치까지 잃어도 되는지 정한 목표.',
  },
  mttr: {
    term: 'MTTR',
    en: 'Mean Time To Recovery',
    reading: '엠티티알',
    plain: '장애가 났을 때 회복까지 걸린 평균 시간.',
  },
  'load-shedding': {
    term: '부하 덜어 내기',
    en: 'load shedding',
    reading: '로드 셰딩',
    plain: '감당할 수 없을 때 덜 중요한 요청을 일부러 거절해 중요한 것을 살리는 일.',
  },
  'batch-job': {
    term: '배치',
    en: 'batch job',
    reading: '배치',
    plain: '손님의 요청 없이, 모아 둔 일을 한꺼번에 처리하는 작업.',
    example: '새벽 정산, 휴면 회원 처리',
  },
  'chunk-processing': {
    term: '청크 처리',
    en: 'chunk-oriented processing',
    reading: '청크 프로세싱',
    plain: '많은 데이터를 천 건쯤씩 끊어 읽고, 바꾸고, 쓰고, 커밋하기를 되풀이하는 방법.',
  },
  cron: {
    term: '크론',
    en: 'cron',
    reading: '크론',
    plain: '"매일 새벽 3시"처럼 정한 때에 프로그램을 돌리는 도구와 그 시각을 적는 방법.',
    example: '0 3 * * *',
  },
  shedlock: {
    term: '셰드락',
    en: 'ShedLock',
    reading: '셰드락',
    plain: '예약 작업이 여러 서버에서 한꺼번에 돌지 않게 DB 등에 잠금을 적어 두는 자바 라이브러리.',
  },
  'spring-batch': {
    term: '스프링 배치',
    en: 'Spring Batch',
    reading: '스프링 배치',
    plain: '청크 처리, 이어서 하기, 건너뛰기, 실행 기록을 갖춘 스프링의 배치 도구.',
  },
  'heartbeat-check': {
    term: '완료 신호 감시',
    en: 'heartbeat monitoring, dead man’s switch',
    reading: '하트비트 모니터링',
    plain: '작업이 끝날 때마다 신호를 보내게 하고, 제때 신호가 안 오면 알리는 방법.',
  },
  'path-traversal': {
    term: '경로 조작',
    en: 'path traversal',
    reading: '패스 트래버설',
    plain: '파일 이름에 ../ 를 넣어 정해진 폴더 밖의 파일을 읽거나 쓰게 하는 공격.',
    example: '../../etc/passwd',
  },
  'open-redirect': {
    term: '오픈 리다이렉트',
    en: 'open redirect',
    reading: '오픈 리다이렉트',
    plain:
      '주소에 적힌 곳으로 아무 확인 없이 보내 주어, 믿을 만한 사이트 주소로 가짜 사이트에 데려가게 되는 약점.',
  },
  redos: {
    term: '느린 정규식 공격',
    en: 'ReDoS, Regular expression Denial of Service',
    reading: '리도스',
    plain: '짧은 글 하나로 정규식이 엄청나게 오래 돌게 만들어 서버를 멈추는 공격.',
  },
  'magic-number': {
    term: '매직 넘버',
    en: 'magic number',
    reading: '매직 넘버',
    plain: '파일의 맨 앞 몇 바이트. 종류마다 정해져 있어 진짜 종류를 짐작할 수 있다.',
    example: 'PNG는 89 50 4E 47로 시작한다',
  },
  allowlist: {
    term: '허용 목록',
    en: 'allowlist',
    reading: '얼라우리스트',
    plain: '되는 것만 적어 두고 나머지는 모두 막는 방법.',
  },
  'spring-profile': {
    term: '프로필',
    en: 'Spring profile',
    reading: '프로파일, 프로필',
    plain: '개발용, 운영용처럼 환경마다 다른 설정 묶음의 이름. 켤 때 하나를 고른다.',
    example: 'spring.profiles.active=prod',
  },
  actuator: {
    term: '액추에이터',
    en: 'Spring Boot Actuator',
    reading: '액추에이터',
    plain: '돌고 있는 스프링 부트 앱의 건강과 지표를 주소로 보여 주는 기능.',
  },
  'executable-jar': {
    term: '실행 가능한 jar',
    en: 'executable jar, fat jar',
    reading: '실행 가능한 자르, 팻 자르',
    plain: '내 코드와 필요한 라이브러리, 톰캣까지 한 파일에 담아 java -jar로 바로 도는 파일.',
  },
  'liveness-probe': {
    term: '생존 확인',
    en: 'liveness probe',
    reading: '라이브니스 프로브',
    plain: '아직 살아 있는지 묻는 확인. 실패가 이어지면 다시 띄운다.',
  },
  'form-data': {
    term: 'FormData',
    en: 'FormData',
    reading: '폼데이터',
    plain: '폼에 적힌 이름과 값, 파일을 한 묶음으로 담는 브라우저의 객체.',
  },
  'optimistic-update': {
    term: '낙관적 업데이트',
    en: 'optimistic update',
    reading: '옵티미스틱 업데이트',
    plain: '서버의 답을 기다리지 않고 성공할 것으로 보고 화면을 먼저 바꾸는 것. 실패하면 되돌린다.',
  },
  'server-action': {
    term: '서버 액션',
    en: 'Server Action, Server Function',
    reading: '서버 액션',
    plain: '브라우저의 폼이 바로 부를 수 있게 만든 서버의 함수. React와 Next.js에서 쓴다.',
  },
  'virtual-scroll': {
    term: '가상 스크롤',
    en: 'virtual scrolling, windowing',
    reading: '버추얼 스크롤',
    plain: '긴 목록에서 눈에 보이는 줄만 만들고 나머지는 빈 높이로 채우는 방법.',
  },
  'infinite-scroll': {
    term: '무한 스크롤',
    en: 'infinite scroll',
    reading: '인피니트 스크롤',
    plain: '끝에 가까워지면 다음 묶음을 저절로 불러와 이어 붙이는 목록.',
  },
  iac: {
    term: 'IaC',
    en: 'Infrastructure as Code',
    reading: '아이에이씨',
    plain:
      '서버와 네트워크 같은 인프라를 화면에서 누르는 대신 파일에 적어 두고, 그 파일대로 만드는 방법.',
  },
  terraform: {
    term: '테라폼',
    en: 'Terraform',
    reading: '테라폼',
    plain: '원하는 인프라를 파일에 적으면 지금과의 차이를 계산해 맞춰 주는 도구.',
  },
  'tf-state': {
    term: '상태 파일',
    en: 'state',
    reading: '스테이트 파일',
    plain: '파일에 적은 이름과 진짜 만들어진 서버가 어떻게 짝인지 적어 둔 장부.',
  },
  drift: {
    term: '드리프트',
    en: 'drift',
    reading: '드리프트',
    plain: '파일에 적힌 것과 실제가 어긋난 것. 누가 화면에서 직접 바꾸면 생긴다.',
  },
  gitops: {
    term: 'GitOps',
    en: 'GitOps',
    reading: '깃옵스',
    plain: 'Git에 적힌 모습을 정답으로 삼고, 프로그램이 실제를 계속 거기에 맞추는 운영 방법.',
  },
  'argo-cd': {
    term: 'Argo CD',
    en: 'Argo CD',
    reading: '아르고 시디',
    plain: '쿠버네티스 안에서 Git을 지켜보다가 바뀌면 가져와 맞추는 도구.',
  },
  inode: {
    term: 'inode',
    en: 'index node',
    reading: '아이노드',
    plain: '파일의 크기, 권한, 시각, 내용이 있는 자리를 적은 카드. 이름은 여기에 없다.',
  },
  'hard-link': {
    term: '하드 링크',
    en: 'hard link',
    reading: '하드 링크',
    plain: '같은 inode를 가리키는 또 하나의 이름. 원본과 사본의 구별이 없다.',
  },
  symlink: {
    term: '심볼릭 링크',
    en: 'symbolic link, symlink',
    reading: '심볼릭 링크, 심링크',
    plain: '다른 파일의 경로를 글자로 적어 둔 작은 파일. 원래 것이 없어지면 끊긴다.',
  },
  'page-cache': {
    term: '페이지 캐시',
    en: 'page cache',
    reading: '페이지 캐시',
    plain: '디스크에서 읽거나 쓸 내용을 운영체제가 메모리에 잠시 두는 곳.',
  },
  fsync: {
    term: 'fsync',
    en: 'file synchronize',
    reading: '에프싱크',
    plain: '메모리에만 있는 내용을 디스크까지 내려 달라고 하는 시스템 콜.',
  },
  journaling: {
    term: '저널링',
    en: 'journaling',
    reading: '저널링',
    plain: '바꿀 것을 일지에 먼저 적고 나서 바꾸는 방법. 도중에 꺼져도 일지를 보고 맞춘다.',
  },
  slopsquatting: {
    term: '슬롭스쿼팅',
    en: 'slopsquatting',
    reading: '슬롭스쿼팅',
    plain: 'AI가 자주 지어내는 패키지 이름을 미리 등록해 두고 악성 코드를 넣어 기다리는 공격.',
  },
  gis: {
    term: 'GIS',
    en: 'Geographic Information System',
    reading: '지아이에스',
    plain: '지도 위의 위치와 모양을 저장하고, 찾고, 분석하고, 보여 주는 기술.',
  },
  postgis: {
    term: 'PostGIS',
    en: 'PostGIS',
    reading: '포스트지아이에스',
    plain: 'PostgreSQL에 위치를 다루는 타입, 함수, 인덱스를 더해 주는 확장.',
  },
  geometry: {
    term: '지오메트리',
    en: 'geometry',
    reading: '지오메트리',
    plain: '점, 선, 면을 꼭짓점의 좌표로 적은 값.',
  },
  geojson: {
    term: 'GeoJSON',
    en: 'GeoJSON',
    reading: '지오제이슨',
    plain: '점, 선, 면을 JSON으로 적는 약속. 좌표는 경도, 위도 순서로 적는다.',
  },
  crs: {
    term: '좌표계',
    en: 'Coordinate Reference System, CRS',
    reading: '씨알에스',
    plain: '지구의 자리를 숫자로 적는 약속. 지구를 어떻게 펴고 눈금을 어디서 시작할지 정한다.',
  },
  srid: {
    term: 'SRID',
    en: 'Spatial Reference Identifier',
    reading: '에스알아이디',
    plain: '좌표계에 붙은 번호. 4326은 GPS의 경도와 위도, 3857은 웹 지도의 화면에 쓴다.',
  },
  bbox: {
    term: '바운딩 박스',
    en: 'bounding box',
    reading: '바운딩 박스',
    plain: '모양을 꼭 맞게 감싸는 네모. 네모끼리 견주는 일은 아주 빨라서 먼저 거를 때 쓴다.',
  },
  gist: {
    term: 'GiST',
    en: 'Generalized Search Tree',
    reading: '지스트',
    plain:
      '네모를 더 큰 네모로 묶어 가는 나무 모양 인덱스. 위치나 기간처럼 겹치는 것을 찾을 때 쓴다.',
  },
  geohash: {
    term: '지오해시',
    en: 'geohash',
    reading: '지오해시',
    plain:
      '지구를 네모 칸으로 나눠 칸마다 글자 번호를 붙이는 방법. 앞 글자가 같으면 같은 큰 칸 안에 있다.',
  },
  h3: {
    term: 'H3',
    en: 'H3',
    reading: '에이치쓰리',
    plain: '지구를 육각형 칸으로 나눠 번호를 붙이는 방법. 칸마다 수를 세어 비교할 때 많이 쓴다.',
  },
  knn: {
    term: 'KNN',
    en: 'k-nearest neighbors',
    reading: '케이엔엔',
    plain: '가장 가까운 것부터 정해진 수만큼 찾는 일.',
  },
  'summary-table': {
    term: '요약 표',
    en: 'summary table',
    reading: '서머리 테이블',
    plain: '자주 묻는 합계를 미리 세어 넣어 둔 표. 볼 때 다시 세지 않는다.',
    example: '하루 한 줄짜리 매출표',
  },
  upsert: {
    term: 'UPSERT',
    en: 'update + insert',
    reading: '업서트',
    plain: '이미 있으면 고치고, 없으면 새로 넣는 일. 두 번 해도 줄이 두 개 생기지 않는다.',
  },
  'materialized-view': {
    term: '머티리얼라이즈드 뷰',
    en: 'materialized view',
    reading: '머티리얼라이즈드 뷰',
    plain: '질문의 답을 저장해 두는 뷰. 새 값을 보려면 다시 채워야 한다.',
  },
  'soft-delete': {
    term: '소프트 삭제',
    en: 'soft delete',
    reading: '소프트 딜리트',
    plain:
      '줄을 정말 지우지 않고 "없어짐" 표시만 하는 방법. 그 줄을 가리키던 기록이 깨지지 않는다.',
  },
  'map-clustering': {
    term: '클러스터링',
    en: 'marker clustering',
    reading: '클러스터링',
    plain: '지도에서 가까이 모인 점들을 하나로 묶어 개수로 보여 주는 방법.',
  },
  polygon: {
    term: '폴리곤',
    en: 'polygon',
    reading: '폴리곤',
    plain: '꼭짓점을 차례로 이어 만든 면. 지도에서 땅이나 행정구역의 모양을 나타낸다.',
  },
  'geometry-simplification': {
    term: '단순화',
    en: 'simplification',
    reading: '심플리피케이션',
    plain:
      '모양이 거의 그대로 보이는 만큼만 남기고 꼭짓점을 솎아 내는 일. 데이터가 작아지고 그리기도 빨라진다.',
  },
  gzip: {
    term: 'gzip',
    en: 'gzip',
    reading: '지집',
    plain: '되풀이되는 글자를 짧게 적어 크기를 줄이는 압축 방식. 받는 쪽에서 풀면 원래와 똑같다.',
  },
  brotli: {
    term: 'Brotli',
    en: 'Brotli',
    reading: '브로틀리',
    plain: 'gzip보다 나중에 나온 압축 방식. 웹의 글자 파일을 대개 조금 더 작게 줄인다.',
  },
  'vector-tile': {
    term: '벡터 타일',
    en: 'vector tile',
    reading: '벡터 타일',
    plain: '지도를 네모 조각으로 잘라, 그림 대신 도형의 좌표를 담아 보내는 형식.',
  },
  shapefile: {
    term: '셰이프파일',
    en: 'shapefile',
    reading: '셰이프파일',
    plain:
      '지도 데이터를 주고받는 오래된 형식. 모양(.shp), 설명(.dbf), 좌표계(.prj) 등 여러 파일이 한 벌이다.',
  },
  'dead-tuple': {
    term: '죽은 줄',
    en: 'dead tuple',
    reading: '데드 튜플',
    plain: '고치거나 지운 뒤 표에 남아 있는, 이제 새로 읽는 사람에게는 보이지 않는 옛 줄.',
  },
  bloat: {
    term: '부풀음',
    en: 'bloat',
    reading: '블로트',
    plain: '내용에 견주어 표나 인덱스가 지나치게 커진 상태. 빈자리와 죽은 줄이 쌓여 생긴다.',
  },
  autovacuum: {
    term: '자동 청소',
    en: 'autovacuum',
    reading: '오토배큠',
    plain: '죽은 줄이 정한 만큼 쌓이면 PostgreSQL이 스스로 VACUUM과 ANALYZE를 하는 기능.',
  },
  'visibility-map': {
    term: '가시성 맵',
    en: 'visibility map',
    reading: '비저빌리티 맵',
    plain:
      '쪽마다 "모든 줄이 누구에게나 보인다"는 표시를 모아 둔 작은 파일. 표시가 있으면 인덱스만 읽고 답할 수 있다.',
  },
  'hot-update': {
    term: 'HOT',
    en: 'Heap-Only Tuple',
    reading: '핫',
    plain: '새 줄을 옛 줄과 같은 쪽에 적어 인덱스를 고치지 않아도 되게 하는 PostgreSQL의 방법.',
  },
  'db-statistics': {
    term: '통계',
    en: 'statistics',
    reading: '스태티스틱스',
    plain:
      '표에 어떤 값이 얼마나 있는지 표본으로 어림해 둔 메모. DB가 이것을 보고 실행 계획을 고른다.',
  },
  gin: {
    term: 'GIN',
    en: 'Generalized Inverted Index',
    reading: '진',
    plain: '값 속의 조각마다 그것이 나온 줄을 모아 적는 인덱스. JSON, 배열, 글자 검색에 쓴다.',
  },
  brin: {
    term: 'BRIN',
    en: 'Block Range Index',
    reading: '브린',
    plain: '쪽 여러 개를 묶어 가장 작은 값과 큰 값만 적는 아주 작은 인덱스.',
  },
  'top-n-sort': {
    term: '상위 N 정렬',
    en: 'top-N heapsort',
    reading: '톱 엔 힙소트',
    plain:
      '모두 세우지 않고 지금까지 본 것 가운데 앞의 몇 줄만 들고 다니는 정렬. LIMIT이 있을 때 DB가 쓴다.',
  },
  'incremental-sort': {
    term: '증분 정렬',
    en: 'incremental sort',
    reading: '인크리멘털 소트',
    plain:
      '앞 칸으로는 이미 줄이 서 있을 때, 앞 칸의 값이 같은 줄끼리만 다시 세우는 방법. 같은 값이 몇 줄 안 되면 아주 빠르다.',
  },
  'tie-breaker': {
    term: '동점 규칙',
    en: 'tie-breaker',
    reading: '타이브레이커',
    plain: '정렬 값이 같을 때 누가 먼저인지 정하는 칸. 대개 겹치지 않는 번호를 맨 끝에 붙인다.',
    example: 'ORDER BY amount DESC, id DESC',
  },
  'deferred-join': {
    term: '지연 조인',
    en: 'deferred join (late row lookup)',
    reading: '디퍼드 조인',
    plain: '보여 줄 몇 줄의 번호를 먼저 고른 다음, 그 줄에만 다른 표의 값을 붙이는 방법.',
  },
  'expression-index': {
    term: '식 인덱스',
    en: 'expression index',
    reading: '익스프레션 인덱스',
    plain:
      '칸의 값이 아니라 계산한 결과를 순서대로 적어 둔 인덱스. 조회도 같은 식으로 적어야 쓰인다.',
    example: 'CREATE INDEX ON users (lower(email))',
  },
  'cold-cache': {
    term: '식은 캐시',
    en: 'cold cache',
    reading: '콜드 캐시',
    plain:
      '필요한 것이 메모리에 아직 올라와 있지 않은 상태. 처음 한 번은 디스크에서 읽어야 해서 느리다.',
  },
  collation: {
    term: '콜레이션',
    en: 'collation',
    reading: '콜레이션',
    plain: '글자를 견주고 세우는 규칙. 대소문자를 가리는지, 어느 언어의 순서를 따르는지를 정한다.',
  },
  'db-connection': {
    term: '연결(커넥션)',
    en: 'database connection',
    reading: '커넥션',
    plain:
      '앱과 DB가 말을 주고받으려고 맺어 둔 길. 한 번에 한 사람의 일만 처리한다. 맺는 데 여러 번 오가야 해서 비싸다.',
  },
  'connection-pool': {
    term: '커넥션 풀',
    en: 'connection pool',
    reading: '커넥션 풀',
    plain:
      'DB 연결을 미리 몇 개 맺어 두고 요청마다 빌려주고 돌려받는 곳. 매번 새로 맺지 않아 빠르고, DB에 몰리는 수도 정해 준다.',
    example: '자바의 HikariCP(히카리씨피), Node의 pg.Pool',
  },
  'connection-leak': {
    term: '연결 누수',
    en: 'connection leak',
    reading: '커넥션 리크',
    plain: '빌린 연결을 돌려주지 않는 버그. 하나씩 줄다가 풀이 비면 앱 전체가 멈춘다.',
  },
  'pool-exhaustion': {
    term: '풀 고갈',
    en: 'pool exhaustion',
    reading: '풀 이그조스천',
    plain: '풀의 연결이 모두 나가 있어 새 요청이 기다려야 하는 상태.',
  },
  'littles-law': {
    term: '리틀의 법칙',
    en: "Little's law",
    reading: '리틀스 로',
    plain:
      '안에 머무는 수는 1초에 들어오는 수에 머무는 시간을 곱한 것과 같다는 법칙. 연결이나 일꾼이 몇 개 필요한지 셈할 때 쓴다.',
    example: '1초에 200건 × 0.05초 = 10개',
  },
  'max-connections': {
    term: '최대 연결 수',
    en: 'max_connections',
    reading: '맥스 커넥션스',
    plain: 'DB가 한꺼번에 받아 주는 연결의 한도. PostgreSQL의 기본값은 100이다.',
  },
  'connection-pooler': {
    term: '커넥션 풀러',
    en: 'connection pooler',
    reading: '커넥션 풀러',
    plain: '앱과 DB 사이에서 여러 앱의 연결을 모아 적은 수의 DB 연결로 처리해 주는 프로그램.',
    example: 'PgBouncer(피지바운서), RDS Proxy(알디에스 프록시)',
  },
  'statement-timeout': {
    term: 'statement_timeout',
    en: 'statement timeout',
    reading: '스테이트먼트 타임아웃',
    plain:
      '조회 하나가 이 시간을 넘기면 DB가 스스로 멈추게 하는 설정. 앱이 포기하는 것과 달리 DB의 일도 끝난다.',
  },
  totp: {
    term: 'TOTP',
    en: 'time-based one-time password',
    reading: '티오티피',
    plain:
      '나눠 가진 비밀키와 지금 시각을 섞어 30초마다 새 번호를 만드는 표준. 구글 인증기 같은 인증 앱의 여섯 자리가 이것이다.',
  },
  'sim-swap': {
    term: '심 스와핑',
    en: 'SIM swapping',
    reading: '심 스와핑',
    plain:
      '통신사를 속여 남의 전화번호를 자기 유심으로 옮겨 가는 공격. 문자로 받는 인증 번호가 공격자에게 간다.',
  },
  'replay-attack': {
    term: '재사용 공격',
    en: 'replay attack',
    reading: '리플레이 어택',
    plain:
      '남이 쓴 맞는 값을 엿듣거나 가로채 그대로 다시 내는 공격. 값이 맞는지만 보면 막을 수 없어서, 이미 쓴 것인지도 확인해야 한다.',
  },
  'recovery-code': {
    term: '복구 코드',
    en: 'recovery code',
    reading: '리커버리 코드',
    plain:
      '휴대폰을 잃어버렸을 때 두 번째 인증 대신 쓰는 비상용 번호. 미리 받아 적어 두고, 하나를 한 번만 쓸 수 있다.',
  },
  'step-up-auth': {
    term: '재인증',
    en: 'step-up authentication',
    reading: '스텝업 어센티케이션',
    plain:
      '이미 로그인한 사람에게도 중요한 일을 하기 직전에 비밀번호나 두 번째 인증을 한 번 더 받는 것.',
    example: '두 번째 인증 끄기, 비밀번호 바꾸기, 큰돈 보내기',
  },
  phishing: {
    term: '피싱',
    en: 'phishing',
    reading: '피싱',
    plain:
      '진짜처럼 꾸민 가짜 사이트나 메일로 사람을 속여 비밀번호와 인증 번호를 직접 입력하게 하는 공격.',
  },
  passkey: {
    term: '패스키',
    en: 'passkey',
    reading: '패스키',
    plain:
      '비밀번호 대신 기기에 둔 개인키로 서명해 로그인하는 방법. 지문이나 화면 잠금으로 꺼내 쓰고, 서버에는 공개키만 둔다.',
  },
  webauthn: {
    term: 'WebAuthn',
    en: 'Web Authentication',
    reading: '웹오슨',
    plain:
      '브라우저에서 패스키와 보안 키로 등록하고 로그인하는 방법을 정한 웹 표준. 브라우저가 지금 주소를 서명에 함께 넣는다.',
  },
  'staging-table': {
    term: '스테이징 표',
    en: 'staging table',
    reading: '스테이징 테이블',
    plain:
      '밖에서 받은 자료를 서비스가 쓰는 표에 넣기 전에 잠깐 부려 놓는 표. 여기서 검사하고 견준 뒤 필요한 것만 옮긴다.',
  },
  'copy-command': {
    term: 'COPY',
    en: 'COPY',
    reading: '카피',
    plain:
      'PostgreSQL에서 파일의 많은 줄을 한 번에 넣거나 꺼내는 명령. 한 줄씩 보내고 기다리지 않아 훨씬 빠르다. MySQL의 LOAD DATA와 비슷하다.',
  },
  'is-distinct-from': {
    term: 'IS DISTINCT FROM',
    en: 'IS DISTINCT FROM',
    reading: '이즈 디스팅트 프롬',
    plain:
      '두 값이 다른지 묻는 SQL의 말. 빈 값(NULL)도 하나의 값처럼 견줘서, 비어 있던 칸에 값이 생긴 것도 "다르다"고 답한다.',
  },
  'dry-run': {
    term: '드라이 런',
    en: 'dry run',
    reading: '드라이 런',
    plain:
      '실제로는 바꾸지 않고, 돌리면 무엇이 어떻게 바뀌는지만 미리 보여 주는 실행. 큰 작업을 하기 전에 사람이 확인하는 데 쓴다.',
  },
  'candidate-key': {
    term: '후보 키',
    en: 'candidate key',
    reading: '캔디데이트 키',
    plain:
      '한 줄을 틀림없이 짚을 수 있는 최소한의 칸. 회원 표라면 회원 번호, 이메일이 저마다 후보이고, 그 가운데 대표로 고른 것이 기본 키다.',
  },
  'surrogate-key': {
    term: '대리 키',
    en: 'surrogate key',
    reading: '서러게이트 키',
    plain:
      '뜻이 없는 번호를 새로 매겨 만든 키. 이메일처럼 바뀔 수 있는 값 대신 한 줄을 짚는 데 쓴다. 원래 있던 값으로 짚는 것은 자연 키라고 한다.',
  },
  ddl: {
    term: 'DDL',
    en: 'Data Definition Language',
    reading: '디디엘',
    plain: '표의 모양을 만들고 바꾸고 없애는 SQL 명령. CREATE, ALTER, DROP, TRUNCATE가 있다.',
  },
  dml: {
    term: 'DML',
    en: 'Data Manipulation Language',
    reading: '디엠엘',
    plain: '표 안의 내용을 읽고 쓰는 SQL 명령. SELECT, INSERT, UPDATE, DELETE가 있다.',
  },
  'sql-union': {
    term: 'UNION',
    en: 'UNION',
    reading: '유니언',
    plain:
      '두 조회 결과를 위아래로 이어 붙이고 똑같은 줄을 하나로 줄이는 SQL의 말. 중복을 빼지 않고 그대로 이어 붙이는 것은 UNION ALL이다.',
  },
  'db-view': {
    term: '뷰',
    en: 'view',
    reading: '뷰',
    plain:
      '자주 쓰는 조회에 이름을 붙여 표처럼 쓰는 것. 결과를 저장하지 않고, 열 때마다 원래 표를 읽는다.',
  },
  'stored-procedure': {
    term: '저장 프로시저',
    en: 'stored procedure',
    reading: '스토어드 프로시저',
    plain: '여러 SQL 문장과 조건을 DB 안에 저장해 두고 이름으로 불러 실행하는 것.',
  },
  'db-trigger': {
    term: '트리거',
    en: 'trigger',
    reading: '트리거',
    plain: '표에 줄이 들어오거나 바뀔 때 DB가 저절로 실행하는 일. 변경 기록을 남기는 데 많이 쓴다.',
  },
  jdbc: {
    term: 'JDBC',
    en: 'Java Database Connectivity',
    reading: '제이디비씨',
    plain:
      '자바 프로그램이 DB와 이야기하는 표준 방법. 연결을 빌리고, 문장을 보내고, 결과를 한 칸씩 읽는 명령이 정해져 있다. MyBatis와 JPA도 안에서는 이것을 쓴다.',
  },
  mybatis: {
    term: 'MyBatis',
    en: 'MyBatis',
    reading: '마이바티스',
    plain:
      'SQL은 개발자가 쓰고, 값을 넣고 결과를 자바 객체로 옮기는 일은 맡아 주는 도구. SQL을 XML이나 애너테이션에 적어 둔다.',
  },
  'dynamic-sql': {
    term: '동적 SQL',
    en: 'dynamic SQL',
    reading: '다이내믹 에스큐엘',
    plain:
      '값이 있을 때만 조건을 붙이는 것처럼, 상황에 따라 모양이 달라지는 SQL. 조건이 하나도 안 붙으면 표 전체가 대상이 되니 조심한다.',
  },
  'java-dao': {
    term: 'DAO',
    en: 'Data Access Object',
    reading: '디에이오',
    plain:
      'DB에 다녀오는 일만 맡은 객체. 나머지 코드는 SQL이 어디에 어떻게 적혀 있는지 몰라도 된다.',
  },
  jsp: {
    term: 'JSP',
    en: 'Jakarta Server Pages (JavaServer Pages)',
    reading: '제이에스피',
    plain:
      'HTML 안에 빈칸을 두고 서버가 채워 내보내는 양식. 톰캣이 처음 쓸 때 자바 서블릿으로 바꿔 실행한다.',
  },
  jstl: {
    term: 'JSTL',
    en: 'JSP Standard Tag Library',
    reading: '제이에스티엘',
    plain:
      'JSP에서 되풀이와 조건을 태그로 적게 해 주는 표준 묶음. 자바 코드를 화면에 섞지 않으려고 쓴다. 예: <c:forEach>, <c:if>.',
  },
  'mvc-pattern': {
    term: 'MVC',
    en: 'Model-View-Controller',
    reading: '엠브이씨',
    plain:
      '프로그램을 업무와 데이터(모델), 화면(뷰), 요청을 받아 나눠 주는 곳(컨트롤러)으로 나누는 방법. 고치는 까닭이 다른 것끼리 떼어 놓는다.',
  },
  'prg-pattern': {
    term: 'PRG 패턴',
    en: 'Post/Redirect/Get',
    reading: '피알지',
    plain:
      '저장(POST)한 뒤 바로 화면을 그리지 않고, 다른 주소로 다시 오게(redirect) 해서 조회(GET)로 끝내는 방법. 새로고침해도 다시 저장되지 않는다.',
  },
  'wrapper-class': {
    term: '래퍼 클래스',
    en: 'wrapper class',
    reading: '래퍼 클래스',
    plain:
      'int, long 같은 기본형 값을 담는 객체의 클래스. int의 짝은 Integer, long의 짝은 Long이다. 컬렉션에 넣거나 "없음(null)"을 나타내야 할 때 쓴다.',
  },
  autoboxing: {
    term: '오토박싱',
    en: 'autoboxing',
    reading: '오토박싱',
    plain:
      '기본형 값을 객체로 감싸고(박싱) 다시 꺼내는(언박싱) 일을 컴파일러가 대신 적어 주는 것. 코드에 보이지 않아서, 없는 값을 꺼내다 예외가 나거나 객체를 쓸데없이 많이 만들기 쉽다.',
  },
  'java-optional': {
    term: 'Optional',
    en: 'java.util.Optional',
    reading: '옵셔널',
    plain:
      '값이 하나 들어 있거나 비어 있는 상자. 메서드가 "결과가 없을 수도 있다"는 것을 타입으로 알려서, 받는 쪽이 없을 때를 정하게 한다.',
  },
  comparable: {
    term: 'Comparable',
    en: 'java.lang.Comparable',
    reading: '컴패러블',
    plain:
      '클래스가 자기 자신의 기본 순서를 정해 두는 인터페이스. compareTo 메서드 하나로, 앞이 작으면 음수, 같으면 0, 크면 양수를 돌려준다.',
  },
  comparator: {
    term: 'Comparator',
    en: 'java.util.Comparator',
    reading: '컴패레이터',
    plain:
      '밖에서 건네는 정렬 기준. 가격순, 이름순처럼 여러 개를 만들어 그때그때 골라 쓴다. 고칠 수 없는 클래스도 이것으로 정렬할 수 있다.',
  },
  'functional-interface': {
    term: '함수형 인터페이스',
    en: 'functional interface',
    reading: '펑셔널 인터페이스',
    plain:
      '추상 메서드가 하나뿐인 인터페이스. 하나뿐이라 람다를 바로 넣을 수 있다. 조건을 묻는 Predicate, 바꿔 주는 Function이 대표다.',
  },
  'method-reference': {
    term: '메서드 참조',
    en: 'method reference',
    reading: '메서드 레퍼런스',
    plain:
      '이미 있는 메서드를 부르기만 하는 람다를 줄여 쓴 모양. g -> g.price()를 Gift::price로 적는다.',
  },
  'java-enum': {
    term: 'enum',
    en: 'enumeration',
    reading: '이넘',
    plain:
      '고를 수 있는 값을 미리 정해 둔 타입. 자바에서는 객체라서 값마다 정보와 계산을 함께 담을 수 있다.',
  },
  'state-batching': {
    term: '배치',
    en: 'batching',
    reading: '배칭',
    plain: '여러 번 부른 state 변경을 모아 렌더링을 한 번만 하는 것.',
  },
  'updater-function': {
    term: '업데이터 함수',
    en: 'updater function',
    reading: '업데이터 펑션',
    plain:
      'setState에 값 대신 넘기는 함수. 앞의 변경까지 반영된 최신 값을 받아 다음 값을 돌려준다.',
  },
  'component-lifecycle': {
    term: '생명주기',
    en: 'lifecycle',
    reading: '라이프사이클',
    plain: '컴포넌트가 화면에 나타나고(마운트), 바뀌고(업데이트), 사라지는(언마운트) 과정.',
  },
  'react-strict-mode': {
    term: 'StrictMode',
    en: 'React StrictMode',
    reading: '스트릭트 모드',
    plain:
      '개발할 때만 컴포넌트를 두 번 실행하고 effect를 한 번 더 붙였다 떼어, 숨은 버그를 일찍 드러내는 React의 검사 도구.',
  },
  'react-ref': {
    term: 'ref',
    en: 'reference',
    reading: '레프',
    plain:
      '다시 렌더링돼도 남아 있지만, 바꿔도 화면을 다시 그리지 않는 값. 진짜 DOM을 붙잡을 때도 쓴다.',
  },
  suspense: {
    term: 'Suspense',
    en: 'Suspense',
    reading: '서스펜스',
    plain: '안쪽이 아직 준비되지 않았으면 대신 보여 줄 화면을 정해 두는 React 컴포넌트.',
  },
  'react-transition': {
    term: '트랜지션',
    en: 'transition',
    reading: '트랜지션',
    plain:
      '급하지 않다고 표시한 state 변경. 새 화면이 준비되는 동안 지금 화면을 그대로 두고, 급한 입력을 먼저 처리한다.',
  },
  'commit-phase': {
    term: '커밋',
    en: 'commit phase',
    reading: '커밋 단계',
    plain: 'React가 렌더링에서 찾은 차이를 진짜 DOM에 적용하는 단계. Git의 커밋과는 다른 말이다.',
  },
  'higher-order-function': {
    term: '고차 함수',
    en: 'higher-order function',
    reading: '하이어 오더 펑션',
    plain: '함수를 받거나 함수를 돌려주는 함수. 배열의 map, filter가 대표적이다.',
  },
  'first-class-function': {
    term: '일급 함수',
    en: 'first-class function',
    reading: '퍼스트 클래스 펑션',
    plain: '함수를 숫자나 글자처럼 변수에 담고, 넘기고, 돌려줄 수 있는 언어의 성질.',
  },
  'pure-function': {
    term: '순수 함수',
    en: 'pure function',
    reading: '퓨어 펑션',
    plain: '같은 것을 넣으면 늘 같은 것이 나오고, 바깥의 것을 바꾸지 않는 함수.',
  },
  currying: {
    term: '커링',
    en: 'currying',
    reading: '커링',
    plain:
      '값을 여러 개 받는 함수를 하나씩 받는 함수의 이어짐으로 바꾸는 것. 앞의 값을 미리 정해 둔 함수를 만들 수 있다.',
  },
  'function-composition': {
    term: '함수 합성',
    en: 'function composition',
    reading: '펑션 컴포지션',
    plain: '앞 함수의 결과를 다음 함수에 넣도록 여러 함수를 하나로 이어 붙이는 것.',
  },
  destructuring: {
    term: '구조 분해',
    en: 'destructuring',
    reading: '디스트럭처링',
    plain: '객체나 배열에서 필요한 값만 꺼내 바로 변수에 담는 문법.',
  },
  'optional-chaining': {
    term: '옵셔널 체이닝',
    en: 'optional chaining',
    reading: '옵셔널 체이닝',
    plain: '앞이 null이나 undefined이면 오류를 내지 않고 undefined를 돌려주는 ?. 문법.',
  },
  'array-like': {
    term: '유사 배열',
    en: 'array-like object',
    reading: '어레이 라이크',
    plain:
      '번호와 length는 있지만 진짜 배열은 아니어서 map 같은 메서드가 없는 객체. arguments, NodeList 등.',
  },
  'component-composition': {
    term: '합성',
    en: 'composition',
    reading: '컴포지션',
    plain: '작은 컴포넌트를 끼워 넣어 큰 것을 만드는 방법. 안에 무엇을 넣을지는 쓰는 쪽이 정한다.',
  },
  'custom-hook': {
    term: '커스텀 훅',
    en: 'custom hook',
    reading: '커스텀 훅',
    plain: '훅을 쓰는 코드를 use로 시작하는 함수로 떼어 내 여러 컴포넌트가 함께 쓰게 한 것.',
  },
  hoc: {
    term: 'HOC',
    en: 'higher-order component',
    reading: '에이치오시, 고차 컴포넌트',
    plain: '컴포넌트를 받아 기능을 덧입힌 새 컴포넌트를 돌려주는 함수.',
  },
  'headless-ui': {
    term: '헤드리스',
    en: 'headless component',
    reading: '헤드리스 컴포넌트',
    plain: '열고 닫기, 키보드 이동 같은 동작만 주고 모양은 쓰는 쪽이 정하게 하는 컴포넌트.',
  },
  'flux-pattern': {
    term: 'Flux',
    en: 'Flux',
    reading: '플럭스',
    plain:
      '화면이 상태를 직접 고치지 않고, 바꾸고 싶은 일을 적어 보내면 한 방향으로만 처리되게 하는 구조.',
  },
  'state-store': {
    term: '스토어',
    en: 'store',
    reading: '스토어',
    plain: '여러 컴포넌트가 함께 보는 상태를 컴포넌트 바깥 한 곳에 모아 둔 것.',
  },
  'redux-action': {
    term: '액션',
    en: 'action',
    reading: '액션',
    plain: '무슨 일이 일어났는지 적은 객체. { type: "cart/add", payload: ... } 같은 모양이다.',
  },
  reducer: {
    term: '리듀서',
    en: 'reducer',
    reading: '리듀서',
    plain: '지금 상태와 액션을 받아 다음 상태를 계산해 돌려주는 순수 함수.',
  },
  'state-selector': {
    term: '셀렉터',
    en: 'selector',
    reading: '셀렉터',
    plain: '스토어에서 필요한 부분만 골라 꺼내는 함수. 그 부분이 바뀔 때만 다시 렌더링하게 한다.',
  },
  'design-system': {
    term: '디자인 시스템',
    en: 'design system',
    reading: '디자인 시스템',
    plain: '색, 글자, 단추 같은 부품과 쓰는 규칙을 모아 여러 화면이 같은 모습이 되게 하는 것.',
  },
  'micro-frontend': {
    term: '마이크로 프론트엔드',
    en: 'micro frontends',
    reading: '마이크로 프론트엔드',
    plain: '화면을 팀마다 따로 만들고 따로 배포하는 조각으로 나누는 구조.',
  },
  middleware: {
    term: '미들웨어',
    en: 'middleware',
    reading: '미들웨어',
    plain:
      '요청이 들어와 답이 나가기까지 사이에 차례로 거치는 함수. 기록, 로그인 확인처럼 여러 주소에 공통인 일을 맡는다.',
  },
  'error-middleware': {
    term: '오류 처리 미들웨어',
    en: 'error-handling middleware',
    reading: '에러 핸들링 미들웨어',
    plain:
      'Express에서 인자를 네 개(err, req, res, next) 받는 미들웨어. 앞에서 난 오류가 여기로 모인다.',
  },
  'node-cluster': {
    term: 'cluster',
    en: 'cluster module',
    reading: '클러스터',
    plain:
      '같은 Node.js 서버를 프로세스 여러 개로 띄우고 한 포트로 온 요청을 나눠 받게 하는 기능. CPU 코어를 여러 개 쓴다.',
  },
  'worker-threads': {
    term: 'worker_threads',
    en: 'worker threads',
    reading: '워커 스레드',
    plain:
      '한 프로세스 안에 자바스크립트를 실행하는 스레드를 더 두는 기능. 무거운 계산을 맡겨 서버가 멈추지 않게 한다.',
  },
  'process-manager': {
    term: '프로세스 매니저',
    en: 'process manager',
    reading: '프로세스 매니저',
    plain: '서버 프로세스가 죽으면 다시 띄우고 개수와 로그를 관리하는 프로그램. PM2, systemd 등.',
  },
  'nest-guard': {
    term: '가드',
    en: 'guard',
    reading: '가드',
    plain: 'NestJS에서 이 요청을 들여보낼지 정하는 부품. 로그인과 권한 확인을 맡는다.',
  },
  'nest-pipe': {
    term: '파이프',
    en: 'pipe',
    reading: '파이프',
    plain: 'NestJS에서 컨트롤러가 받을 값을 검사하고 알맞은 타입으로 바꾸는 부품.',
  },
  'nest-interceptor': {
    term: '인터셉터',
    en: 'interceptor',
    reading: '인터셉터',
    plain: '컨트롤러의 앞뒤를 감싸는 부품. 걸린 시간을 재거나 응답 모양을 맞춘다.',
  },
};
