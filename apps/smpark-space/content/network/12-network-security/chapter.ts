import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

export const networkSecurity: Chapter = {
  slug: 'network-security',
  order: 12,
  title: '네트워크 공격과 방어 — DDoS·중간자 공격·방화벽·VPN',
  summary: '길 위와 서버 입구에서 벌어지는 공격, 그리고 여러 겹으로 막는 방법',
  importance: 'good',
  goals: [
    'DDoS의 종류와 막는 방법을 말할 수 있습니다.',
    '중간자 공격을 HTTPS와 HSTS가 어떻게 막는지 설명할 수 있습니다.',
    '방화벽과 WAF, VPN이 각각 무엇을 지키는지 말할 수 있습니다.',
  ],
  minutes: 12,
  prerequisites: '2장(TCP), 4장(HTTPS)을 읽으면 더 쉽습니다',
  Note,
  questions: [
    {
      id: 'ddos-defense',
      level: 'basic',
      frequent: true,
      question: 'DDoS 공격은 무엇이고, 어떻게 대응하나요?',
      answer: `여러 기기(봇넷)에서 대량의 트래픽이나 요청을 보내 서비스가 정상 사용자에게 응답하지 못하게 만드는 공격입니다. 회선을 가득 채우는 대역폭 공격, SYN 플러드처럼 연결 자원을 고갈시키는 공격, 무거운 HTTP 요청을 반복하는 애플리케이션 계층 공격이 있습니다.

한 서버로 다 받아 낼 수 없으므로 CDN이나 DDoS 방어 서비스로 트래픽을 여러 거점에 분산해 받고 공격 패턴을 거릅니다. 애플리케이션 앞에서는 IP·사용자별 요청 제한(429), 캐시, 무거운 요청의 비용 제한으로 버티고, 오토스케일링으로 여유를 확보하기도 합니다.`,
      keywords: [
        '봇넷으로 대량 요청',
        '대역폭·연결·애플리케이션 계층',
        'CDN·방어 서비스로 분산·필터',
        '요청 제한(429)',
        '캐시·비용 제한',
      ],
      sources: [
        {
          title: 'MDN — DDoS',
          url: 'https://developer.mozilla.org/ko/docs/Glossary/Distributed_Denial_of_Service',
        },
        {
          title: 'OWASP — Denial of Service',
          url: 'https://owasp.org/www-community/attacks/Denial_of_Service',
        },
      ],
    },
    {
      id: 'mitm-https',
      level: 'basic',
      question: '중간자 공격이란 무엇이고, HTTPS는 어떻게 막나요?',
      answer: `통신하는 두 쪽 사이에 공격자가 끼어들어 각자에게 상대인 척하면서 내용을 엿보거나 바꾸는 공격입니다. 가짜 와이파이, ARP 스푸핑 등이 통로가 됩니다.

HTTPS는 TLS로 내용을 암호화해 엿볼 수 없게 하고, 무결성 검사로 변조를 감지하며, 인증서 검증으로 가짜 서버를 걸러 냅니다. 공격자는 해당 도메인의 개인키와 신뢰받는 인증서가 없어 진짜 서버인 척할 수 없습니다. 다만 처음 http로 접속하는 순간을 노리는 공격은 HSTS로 브라우저가 항상 HTTPS로만 접속하게 해서 막습니다.`,
      keywords: [
        '양쪽인 척 끼어듦',
        '가짜 와이파이',
        'TLS 암호화·무결성·인증서',
        '첫 http 틈 → HSTS',
      ],
      followUps: ['hsts'],
      sources: [
        {
          title: 'MDN — 중간자 공격',
          url: 'https://developer.mozilla.org/en-US/docs/Glossary/MitM',
        },
      ],
    },
    {
      id: 'firewall-vs-waf',
      level: 'basic',
      question: '방화벽과 WAF는 어떻게 다른가요?',
      answer: `방화벽은 주로 3·4계층에서 출발지·목적지 IP, 포트, 프로토콜을 보고 규칙에 따라 통신을 허용하거나 막습니다. 필요한 포트만 열고 나머지를 닫는 것이 기본입니다.

WAF는 7계층에서 HTTP 요청의 URL, 헤더, 본문을 보고 SQL 인젝션, XSS 같은 공격 패턴을 탐지해 차단합니다. 방화벽이 문을 통제한다면 WAF는 들어오는 짐을 검사하는 셈입니다. 둘 다 애플리케이션의 입력 검증이나 인증을 대신하지 않는 추가 방어선입니다.`,
      keywords: [
        '방화벽 = IP·포트·프로토콜(3·4계층)',
        '최소 개방',
        'WAF = HTTP 내용(7계층)',
        'SQL 인젝션·XSS 탐지',
        '앱 보안을 대신하지 않음',
      ],
      sources: [
        {
          title: 'OWASP — Web Application Firewall',
          url: 'https://owasp.org/www-community/Web_Application_Firewall',
        },
      ],
    },
    {
      id: 'hsts',
      level: 'practical',
      question: 'HSTS는 무엇이고, 왜 필요한가요?',
      answer: `Strict-Transport-Security 응답 헤더로, 브라우저에게 이 도메인은 정해진 기간(max-age) 동안 무조건 HTTPS로만 접속하라고 기억시키는 정책입니다.

사용자가 http로 접속하거나 주소만 입력하면 첫 요청이 암호화되지 않은 http로 나갈 수 있는데, 공격자가 이 순간에 끼어들어 HTTPS로 넘어가지 못하게 하는 SSL 스트리핑 공격을 할 수 있습니다. HSTS를 받은 브라우저는 이후 http 요청을 스스로 https로 바꿔 보내고, 인증서 오류가 있으면 사용자가 무시하고 넘어가지도 못하게 합니다. 처음 방문 전부터 보호하려면 브라우저의 HSTS preload 목록에 등록합니다.`,
      keywords: [
        '항상 HTTPS로만 접속',
        'max-age·includeSubDomains',
        'SSL 스트리핑 방지',
        '인증서 오류 우회 불가',
        'preload 목록',
      ],
      sources: [
        {
          title: 'MDN — Strict-Transport-Security',
          url: 'https://developer.mozilla.org/ko/docs/Web/HTTP/Reference/Headers/Strict-Transport-Security',
        },
        { title: 'RFC 6797 — HSTS', url: 'https://www.rfc-editor.org/rfc/rfc6797' },
      ],
    },
    {
      id: 'rate-limit-design',
      level: 'practical',
      question: '요청 제한(rate limiting)은 어떻게 설계하나요?',
      answer: `무엇을 기준으로 셀지(IP, 사용자, API 키), 얼마의 기간에 몇 번까지 허용할지, 넘으면 어떻게 응답할지를 정합니다. 넘은 요청은 429 Too Many Requests와 Retry-After 헤더로 언제 다시 시도할지 알려 줍니다.

알고리즘은 고정 창(1분마다 카운트 초기화), 이동 창, 토큰 버킷(일정 속도로 토큰이 차고 요청마다 하나씩 사용, 순간적인 몰림을 어느 정도 허용) 등이 있습니다. 서버가 여러 대면 카운트를 Redis 같은 공유 저장소에 둬야 일관되게 셀 수 있고, 로그인처럼 민감한 곳은 더 엄격하게 따로 제한합니다.`,
      keywords: [
        '기준(IP·사용자·키)과 한도',
        '429 + Retry-After',
        '고정 창·이동 창·토큰 버킷',
        '여러 서버면 공유 저장소',
        '로그인은 더 엄격하게',
      ],
      sources: [
        {
          title: 'MDN — 429 Too Many Requests',
          url: 'https://developer.mozilla.org/ko/docs/Web/HTTP/Reference/Status/429',
        },
        {
          title: 'OWASP — DoS 방어 치트 시트',
          url: 'https://cheatsheetseries.owasp.org/cheatsheets/Denial_of_Service_Cheat_Sheet.html',
        },
      ],
    },
    {
      id: 'syn-flood',
      level: 'advanced',
      question: 'SYN 플러드 공격과 SYN 쿠키를 설명해 주세요.',
      answer: `SYN 플러드는 3-way 핸드셰이크에서 서버가 SYN을 받으면 SYN-ACK을 보내고 마지막 ACK을 기다리며 반쯤 열린 연결 정보를 보관하는 점을 노립니다. 공격자가 위조한 출발지로 SYN만 대량으로 보내면 대기 큐가 가득 차 정상 연결을 받지 못합니다.

SYN 쿠키는 서버가 SYN 단계에서 상태를 저장하지 않고, 연결에 필요한 정보를 해시로 계산해 SYN-ACK의 초기 순서 번호에 담아 보내는 방법입니다. 정상 클라이언트가 그 번호를 바탕으로 ACK을 보내면 서버가 정보를 되살려 연결을 만들기 때문에, 위조된 SYN이 많아도 서버 자원이 고갈되지 않습니다.`,
      keywords: [
        '반쯤 열린 연결로 큐 고갈',
        '위조 출발지 SYN 대량 전송',
        'SYN 쿠키 = 상태 저장 없이 순서 번호에 정보',
        'ACK 받을 때 복원',
      ],
      sources: [
        {
          title: 'RFC 4987 — TCP SYN 플러딩 공격과 대응',
          url: 'https://www.rfc-editor.org/rfc/rfc4987',
        },
      ],
    },
  ],
};
