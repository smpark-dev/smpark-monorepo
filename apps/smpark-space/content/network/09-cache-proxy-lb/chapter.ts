import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const MDN_CACHING = {
  title: 'MDN — HTTP 캐싱',
  url: 'https://developer.mozilla.org/ko/docs/Web/HTTP/Guides/Caching',
};
const RFC_9111 = {
  title: 'RFC 9111 — HTTP Caching',
  url: 'https://www.rfc-editor.org/rfc/rfc9111',
};

export const cacheProxyLb: Chapter = {
  slug: 'cache-proxy-lb',
  order: 9,
  title: '캐시·CDN·프록시·로드밸런서 — 많은 요청을 감당하는 법',
  summary: '응답을 저장해 두고, 가까운 곳에서 내주고, 여러 서버로 나눠 보내기',
  importance: 'frequent',
  goals: [
    'Cache-Control과 ETag로 브라우저 캐시가 어떻게 동작하는지 설명할 수 있습니다.',
    'CDN을 왜 쓰는지, 파일을 바꿀 때 무엇을 조심하는지 말할 수 있습니다.',
    '프록시와 리버스 프록시, 로드밸런싱 방식의 차이를 말할 수 있습니다.',
  ],
  minutes: 15,
  prerequisites: '3장(HTTP, 상태 코드)을 읽으면 더 쉽습니다',
  Note,
  deep: {
    summary:
      'Nginx를 세워 두고, 캐시가 남의 정보를 내주는 순간과 나누는 방법마다 달라지는 대기 시간을 잽니다.',
    minutes: 14,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'browser-cache',
      level: 'basic',
      frequent: true,
      must: true,
      question: '브라우저 캐시는 어떻게 동작하나요?',
      answer: `서버가 응답에 Cache-Control 헤더로 저장 기간과 범위를 알려 주면, 브라우저는 그 응답을 저장해 두고 기간(max-age) 안에는 서버에 묻지 않고 바로 씁니다.

기간이 지나면 바로 다시 받지 않고 검증합니다. 처음 응답의 ETag나 Last-Modified 값을 If-None-Match나 If-Modified-Since 헤더에 담아 보내고, 내용이 그대로면 서버는 본문 없이 304 Not Modified를 돌려줍니다. 브라우저는 저장된 본문을 다시 씁니다.

그래서 버전이 파일 이름에 붙은 정적 파일은 오래(max-age 1년, immutable) 저장하고, 자주 바뀌는 HTML은 no-cache로 매번 검증하는 식으로 나눕니다.`,
      keywords: [
        'Cache-Control max-age',
        '기간 내엔 서버에 안 물음',
        'ETag/If-None-Match 검증',
        '304 Not Modified',
        '정적 파일은 길게, HTML은 검증',
      ],
      followUps: ['no-cache-vs-no-store', 'cdn'],
      sources: [MDN_CACHING, RFC_9111],
    },
    {
      id: 'no-cache-vs-no-store',
      level: 'basic',
      question: 'Cache-Control의 no-cache와 no-store는 어떻게 다른가요?',
      answer: `no-cache는 저장은 해도 되지만, 쓰기 전에 반드시 서버에 검증(ETag 등)하라는 뜻입니다. 내용이 그대로면 304로 저장된 것을 쓰므로 여전히 전송량을 아낄 수 있습니다.

no-store는 브라우저든 중간 서버든 아예 저장하지 말라는 뜻입니다. 개인 정보나 결제 화면처럼 남으면 안 되는 응답에 씁니다.

이름 때문에 no-cache를 "캐시 금지"로 오해하기 쉽지만, 저장 금지는 no-store입니다.`,
      keywords: [
        'no-cache = 저장 OK, 사용 전 검증',
        'no-store = 저장 금지',
        '개인 정보엔 no-store',
        '이름에 속지 않기',
      ],
      sources: [
        {
          title: 'MDN — Cache-Control',
          url: 'https://developer.mozilla.org/ko/docs/Web/HTTP/Reference/Headers/Cache-Control',
        },
      ],
    },
    {
      id: 'cdn',
      level: 'basic',
      frequent: true,
      question: 'CDN은 무엇이고, 왜 쓰나요?',
      answer: `CDN은 여러 지역에 서버(엣지)를 두고, 사용자와 가까운 서버가 이미지·JS·CSS 같은 파일을 캐시해 대신 내주는 네트워크입니다.

물리적 거리가 줄어 응답이 빨라지고, 원본 서버로 가는 요청이 줄어 부하와 비용이 줄며, 트래픽이 여러 지역에 나뉘어 대량 요청이나 DDoS에도 강해집니다.

대신 파일을 바꾸면 엣지마다 옛 복사본이 남을 수 있어, 파일 이름에 내용 해시를 붙여 새 파일로 배포하거나 CDN 캐시를 퍼지(무효화)합니다.`,
      keywords: [
        '엣지 서버에서 캐시 제공',
        '지연 감소',
        '원본 부하·비용 감소',
        'DDoS 분산',
        '파일 이름 해시 / 퍼지',
      ],
      sources: [
        { title: 'MDN — CDN', url: 'https://developer.mozilla.org/ko/docs/Glossary/CDN' },
        MDN_CACHING,
      ],
    },
    {
      id: 'proxy-vs-reverse',
      level: 'practical',
      frequent: true,
      question: '프록시와 리버스 프록시는 어떻게 다른가요?',
      answer: `둘 다 요청을 중간에서 받아 전달하는 서버지만, 누구 편에 서느냐가 다릅니다.

포워드 프록시는 클라이언트 쪽에 있어 클라이언트를 대신해 외부 서버에 요청합니다. 서버는 진짜 클라이언트를 모르게 되고, 회사 네트워크의 접속 통제나 캐시에 씁니다.

리버스 프록시는 서버 쪽 앞에 있어 모든 요청을 먼저 받아 뒤의 서버로 전달합니다. 클라이언트는 뒤에 서버가 몇 대인지 모릅니다. HTTPS 종료(TLS 처리), 로드밸런싱, 정적 파일 캐시, 요청 필터링을 맡기며 Nginx가 대표적입니다.`,
      keywords: [
        '포워드 = 클라이언트 편',
        '리버스 = 서버 편',
        '숨기는 대상이 다름',
        '리버스: TLS 종료·로드밸런싱·캐시',
      ],
      followUps: ['load-balancing'],
      sources: [
        {
          title: 'MDN — 프록시 서버',
          url: 'https://developer.mozilla.org/ko/docs/Glossary/Proxy_server',
        },
      ],
    },
    {
      id: 'load-balancing',
      level: 'practical',
      question: '로드밸런싱 방식에는 어떤 것들이 있나요?',
      answer: `라운드 로빈은 서버에 차례대로 돌아가며 보냅니다. 단순하고 서버 성능과 요청이 고를 때 잘 맞으며, 성능 차이가 있으면 가중치를 줍니다.

최소 연결은 현재 연결이 가장 적은 서버로 보냅니다. 요청마다 처리 시간이 크게 다를 때 유리합니다.

IP 해시는 클라이언트 IP로 서버를 정해 같은 사용자를 같은 서버로 보냅니다. 서버에 세션이 남는 구조에서 쓰지만 서버가 빠지면 그 사용자들의 상태가 흔들립니다.

어떤 방식이든 헬스 체크로 응답 없는 서버를 빼서, 한 대가 죽어도 서비스가 이어지게 합니다.`,
      keywords: ['라운드 로빈(가중치)', '최소 연결', 'IP 해시(세션 고정)', '헬스 체크'],
      followUps: ['l4-vs-l7'],
      sources: [
        { title: 'NGINX — 로드밸런싱', url: 'https://nginx.org/en/docs/http/load_balancing.html' },
      ],
    },
    {
      id: 'l4-vs-l7',
      level: 'advanced',
      question: 'L4 로드밸런서와 L7 로드밸런서는 어떻게 다른가요?',
      answer: `L4는 전송 계층 정보, 즉 IP와 포트(TCP·UDP)만 보고 연결을 나눕니다. 내용을 해석하지 않아 빠르고 단순하며 프로토콜에 상관없이 쓸 수 있습니다.

L7은 애플리케이션 계층, 즉 HTTP의 경로·헤더·쿠키까지 보고 나눕니다. /api는 API 서버로, /static은 다른 서버로 보내거나, 헤더에 따라 A/B 테스트를 하는 식의 세밀한 분배가 가능합니다. 대신 내용을 해석하는 만큼 비용이 들고, HTTPS라면 로드밸런서에서 TLS를 풀어야 합니다.`,
      keywords: [
        'L4 = IP·포트 기준',
        '빠르고 단순',
        'L7 = HTTP 경로·헤더 기준',
        '세밀한 라우팅',
        'TLS 종료 필요',
      ],
      sources: [
        { title: 'NGINX — 로드밸런싱', url: 'https://nginx.org/en/docs/http/load_balancing.html' },
      ],
    },
  ],
};
