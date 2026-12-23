import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const NGINX_PROXY = {
  title: 'NGINX — proxy 모듈',
  url: 'https://nginx.org/en/docs/http/ngx_http_proxy_module.html',
};
const CF_TUNNEL = {
  title: 'Cloudflare — Tunnel 문서',
  url: 'https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/',
};

export const exposeServer: Chapter = {
  slug: 'expose-server',
  order: 5,
  title: '서버를 인터넷에 여는 방법 — 포트 포워딩·리버스 프록시·터널',
  summary: '사설망 안의 서버에 바깥 손님을 들이는 네 가지 방법과 각자의 대가',
  importance: 'frequent',
  goals: [
    '사설망의 서버가 왜 바깥에서 보이지 않는지 설명할 수 있습니다.',
    '포트 포워딩, 공인 IP 서버, 리버스 프록시, 터널의 차이와 장단점을 말할 수 있습니다.',
    '리버스 프록시 뒤에서 진짜 사용자 IP를 얻는 방법과 주의점을 말할 수 있습니다.',
  ],
  minutes: 15,
  prerequisites: '네트워크 9장(프록시)과 11장(NAT)을 읽으면 더 쉽습니다',
  Note,
  deep: {
    summary:
      '안내 데스크를 거치면 안 되는 네 가지를 nginx로 재현하고, 터널을 스무 줄로 만들어 봤습니다.',
    minutes: 6,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'why-not-reachable',
      level: 'basic',
      question: '집 컴퓨터에 띄운 서버에 왜 바깥에서 접속할 수 없나요?',
      answer: `집 컴퓨터는 공유기 뒤의 사설 IP를 쓰고, 공유기는 NAT로 안에서 먼저 나간 연결의 응답만 들여보냅니다. 바깥에서 먼저 들어오는 요청은 어느 내부 장치로 보낼지 정해진 규칙이 없어 버려집니다.

그래서 공유기에 포트 포워딩 규칙을 넣거나, 서버가 먼저 바깥으로 연결을 여는 터널을 쓰거나, 처음부터 공인 IP가 있는 클라우드 서버에서 실행해야 합니다. 통신사가 CGNAT를 쓰면 공유기의 바깥 주소도 사설이라 포트 포워딩도 통하지 않습니다.`,
      keywords: [
        '사설 IP + NAT',
        '외부 시작 연결은 규칙 없음',
        '포트 포워딩·터널·공인 IP 서버',
        'CGNAT면 포워딩 불가',
      ],
      followUps: ['tunnel-how', 'reverse-proxy-role'],
      sources: [
        { title: 'RFC 6598 — CGNAT 공유 주소 공간', url: 'https://www.rfc-editor.org/rfc/rfc6598' },
      ],
    },
    {
      id: 'reverse-proxy-role',
      level: 'basic',
      frequent: true,
      question: '서버 앞에 리버스 프록시(Nginx 등)를 두는 이유는 무엇인가요?',
      answer: `외부에는 80·443 같은 포트 하나만 열고, 도메인이나 경로에 따라 뒤의 여러 애플리케이션으로 요청을 나눠 보낼 수 있습니다.

HTTPS를 프록시에서 처리(TLS 종료)해 인증서를 한곳에서 관리하고 애플리케이션은 HTTP만 다루게 할 수 있으며, 정적 파일 제공·캐시·압축으로 앱 서버 부담을 줄이고, 요청 제한·보안 헤더 같은 공통 보호를 앞단에서 걸 수 있습니다. 여러 서버로 나누는 로드밸런싱도 같은 자리에서 합니다.`,
      keywords: [
        '포트 하나만 공개',
        '도메인·경로별 라우팅',
        'TLS 종료',
        '정적 파일·캐시·압축',
        '요청 제한·보안 헤더·로드밸런싱',
      ],
      followUps: ['x-forwarded-for'],
      sources: [NGINX_PROXY],
    },
    {
      id: 'tunnel-how',
      level: 'basic',
      question: '터널(Cloudflare Tunnel, ngrok 등)은 어떻게 포트를 열지 않고 서버를 공개하나요?',
      answer: `서버에서 실행한 터널 프로그램이 중계 서비스로 나가는 연결을 먼저 맺어 둡니다. NAT와 방화벽은 안에서 나간 연결의 응답은 통과시키므로 이 연결은 유지됩니다.

사용자가 중계 서비스에 연결된 도메인으로 접속하면, 중계 서비스가 그 요청을 열어 둔 연결로 서버에 전달하고 응답을 돌려줍니다. 그래서 들어오는 포트를 열지 않아도 되고 CGNAT에서도 동작하며 서버의 실제 IP도 숨길 수 있습니다. 대신 트래픽이 중계 서비스를 거쳐 의존성이 생기고, 터널 토큰이 유출되면 남이 그 도메인으로 트래픽을 받을 수 있어 비밀로 관리해야 합니다.`,
      keywords: [
        '서버가 먼저 바깥으로 연결',
        'NAT는 나간 연결의 응답 허용',
        '중계 서비스가 요청 전달',
        '포트 개방 불필요·IP 숨김',
        '의존성·토큰 관리',
      ],
      sources: [CF_TUNNEL, { title: 'ngrok — 문서', url: 'https://ngrok.com/docs/' }],
    },
    {
      id: 'expose-compare',
      level: 'practical',
      question: '포트 포워딩, 리버스 프록시, 터널은 각각 언제 쓰나요?',
      answer: `포트 포워딩은 집이나 사무실의 장비를 직접 공개할 때 쓰는 가장 단순한 방법이지만, 공인 IP가 바뀌거나 CGNAT 환경이면 어렵고 내부망이 노출될 위험이 있습니다.

리버스 프록시는 공개 방법이라기보다 이미 외부에서 닿는 서버의 입구에서 여러 앱을 나누고 HTTPS·보안을 한곳에서 처리하는 역할이라, 클라우드 서버나 로드밸런서 앞에 거의 항상 둡니다.

터널은 들어오는 포트를 열 수 없거나 열기 싫을 때, 임시로 로컬 서버를 보여 줘야 할 때, 서버 IP를 숨기고 싶을 때 씁니다. 실제로는 터널이나 로드밸런서 뒤에 리버스 프록시를 함께 두는 조합도 흔합니다.`,
      keywords: [
        '포트 포워딩: 단순, IP 변동·CGNAT·노출 위험',
        '리버스 프록시: 입구에서 라우팅·TLS',
        '터널: 포트 없이 공개, IP 숨김',
        '조합해서 사용',
      ],
      sources: [NGINX_PROXY, CF_TUNNEL],
    },
    {
      id: 'x-forwarded-for',
      level: 'practical',
      question: '리버스 프록시 뒤에서 진짜 사용자 IP는 어떻게 얻나요?',
      answer: `프록시를 거치면 애플리케이션이 보는 연결의 출발지는 프록시 IP가 됩니다. 그래서 프록시가 원래 클라이언트 IP를 X-Forwarded-For(또는 표준 Forwarded) 헤더에 덧붙여 전달하고, 애플리케이션은 이 헤더에서 IP를 읽습니다.

이 헤더는 클라이언트가 임의로 넣어 보낼 수도 있으므로 맨 앞 값을 그대로 믿으면 IP를 위조당합니다. 앞단에 믿을 수 있는 프록시가 몇 단계 있는지 설정해 두고(Express의 trust proxy 등), 그 프록시들이 붙인 값 중 오른쪽부터 계산한 값을 사용자 IP로 씁니다. 요청 제한이나 보안 로그가 이 값에 의존하므로 특히 중요합니다.`,
      keywords: [
        '출발지가 프록시 IP로 보임',
        'X-Forwarded-For·Forwarded',
        '클라이언트가 위조 가능',
        '신뢰할 프록시 수 설정(trust proxy)',
        '요청 제한·로그에 영향',
      ],
      sources: [NGINX_PROXY],
    },
    {
      id: 'tls-termination',
      level: 'advanced',
      question: 'TLS 종료(TLS termination)는 어디서 하는 게 좋나요?',
      answer: `보통 리버스 프록시나 로드밸런서에서 HTTPS를 풀고 뒤의 서버에는 HTTP로 보냅니다. 인증서를 한곳에서 관리하고 자동으로 갱신할 수 있고, 암호화 계산을 앞단이 맡아 앱 서버가 가벼워지며, L7 로드밸런싱처럼 요청 내용을 보고 라우팅할 수 있습니다.

대신 프록시와 앱 서버 사이 구간은 암호화되지 않으므로, 그 구간이 믿을 수 있는 사설망 안에 있어야 합니다. 같은 망이라도 보안 요구가 높으면 앞단에서 풀었다가 다시 암호화해 보내거나(재암호화), 서버까지 그대로 통과시키는(패스스루) 방식을 씁니다.`,
      keywords: [
        '앞단에서 HTTPS 해제',
        '인증서 일괄 관리',
        '앱 서버 부하 감소·L7 라우팅',
        '뒤 구간 평문 → 사설망 필요',
        '재암호화·패스스루',
      ],
      sources: [NGINX_PROXY],
    },
  ],
};
