import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const MDN_HOW_BROWSERS_WORK = {
  title: 'MDN — 브라우저는 어떻게 동작하는가',
  url: 'https://developer.mozilla.org/ko/docs/Web/Performance/Guides/How_browsers_work',
};

export const webRequest: Chapter = {
  slug: 'web-request',
  order: 1,
  title: '웹 요청이 오가는 과정',
  summary: '주소창에 주소를 치고 화면이 뜨기까지, 그 1초 사이에 생기는 일',
  importance: 'core',
  goals: [
    '"주소창에 URL을 치면 무슨 일이 일어나나요?"에 5단계로 답할 수 있습니다.',
    '사이트가 느릴 때 어느 단계가 느린지 나눠서 볼 수 있습니다.',
  ],
  minutes: 16,
  Note,
  deep: {
    summary:
      '1장의 다섯 단계를 실제로 잡은 패킷과 돌려 본 코드로 다시 봅니다. 숫자와 바이트는 모두 실험에서 나온 값입니다.',
    minutes: 25,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'url-flow',
      level: 'basic',
      frequent: true,
      must: true,
      question: '브라우저 주소창에 URL을 입력하면 어떤 일이 일어나나요?',
      answer: `먼저 네트워크를 꼭 써야 하는지 봅니다. HTTP 캐시에 기한이 남은 것이 있으면 그것을 쓰고, 이미 열려 있는 연결이 있으면 DNS와 연결 과정을 건너뜁니다.

없으면 DNS 조회로 도메인 이름을 IP 주소로 바꿉니다. 브라우저·운영체제 캐시와 hosts 파일을 먼저 보고, 없으면 리졸버에 물어봅니다.

그 IP의 서버와 TCP 연결을 맺습니다(3-way handshake). 주소가 HTTPS라면 이어서 TLS 핸드셰이크로 서버 인증서를 확인하고 암호화 키를 정합니다.

연결 위로 HTTP 요청을 보내고, 서버는 상태 코드와 함께 HTML을 응답합니다.

브라우저는 HTML로 DOM, CSS로 CSSOM을 만들고, 레이아웃과 페인트를 거쳐 화면에 그립니다. 그 과정에서 필요한 CSS·JS·이미지를 추가로 요청합니다.`,
      keywords: [
        '캐시와 연결 재사용',
        'DNS',
        'TCP 3-way handshake',
        'TLS',
        'HTTP 요청·응답',
        '렌더링(DOM, CSSOM)',
      ],
      followUps: ['what-dns', 'http-vs-https', 'dns-cache'],
      sources: [MDN_HOW_BROWSERS_WORK],
    },
    {
      id: 'what-dns',
      level: 'basic',
      question: 'DNS는 무엇을 하나요?',
      answer: `사람이 읽는 도메인 이름을 컴퓨터가 찾아갈 수 있는 IP 주소로 바꿔 줍니다. 인터넷의 전화번호부라고 생각하면 됩니다.

한 서버가 모든 이름을 갖고 있지 않고, 루트 → TLD(.com, .dev) → 각 도메인 담당 서버로 나뉜 계층 구조입니다. 그래서 전 세계 이름을 나눠서 관리할 수 있습니다.

조회 결과는 TTL 동안 여러 곳에 캐시되어, 매번 처음부터 묻지 않습니다.`,
      keywords: ['도메인 → IP', '계층 구조(루트, TLD, 권한 있는 네임서버)', '리졸버', '캐시와 TTL'],
      followUps: ['dns-cache', 'dns-recursive-iterative'],
      sources: [
        { title: 'MDN — DNS', url: 'https://developer.mozilla.org/ko/docs/Glossary/DNS' },
        {
          title: 'RFC 1034 — Domain Names: Concepts and Facilities',
          url: 'https://www.rfc-editor.org/rfc/rfc1034',
        },
      ],
    },
    {
      id: 'http-vs-https',
      level: 'basic',
      frequent: true,
      must: true,
      question: 'HTTP와 HTTPS는 무엇이 다른가요?',
      answer: `HTTPS는 HTTP를 TLS로 암호화한 연결 위에서 주고받는 것입니다. 기본 포트는 HTTP가 80, HTTPS가 443입니다.

TLS가 세 가지를 보장합니다. 암호화(중간에서 엿봐도 내용을 모름), 무결성(중간에서 내용을 바꾸면 알아챔), 인증(인증서로 내가 접속한 서버가 진짜인지 확인).

로그인처럼 비밀번호나 토큰이 오가는 요청은 HTTPS가 아니면 그대로 노출됩니다.`,
      keywords: ['TLS', '암호화', '무결성', '인증서로 서버 인증', '80 / 443'],
      followUps: ['why-port', 'url-flow'],
      sources: [
        { title: 'RFC 9110 — HTTP Semantics', url: 'https://www.rfc-editor.org/rfc/rfc9110' },
        { title: 'RFC 8446 — TLS 1.3', url: 'https://www.rfc-editor.org/rfc/rfc8446' },
      ],
    },
    {
      id: 'dns-cache',
      level: 'practical',
      question: 'DNS 조회 결과는 어디에 캐시되고, 캐시 시간은 어떻게 정하나요?',
      answer: `브라우저, 운영체제, 리졸버(통신사·공용 DNS) 여러 단계에 캐시됩니다. 얼마나 들고 있을지는 도메인 주인이 레코드에 적은 TTL(초 단위)로 정합니다.

TTL이 길면 조회가 줄어 빠르지만, 서버 IP를 바꿨을 때 사람들에게 늦게 반영됩니다. 그래서 서버를 옮기기 전에는 TTL을 미리 짧게 줄여 두고, 옮긴 뒤 다시 늘리는 방식을 씁니다.`,
      keywords: [
        '브라우저·OS·리졸버 캐시',
        'TTL',
        '길면 빠름 / 변경 반영 느림',
        '이전 전에 TTL 줄이기',
      ],
      sources: [
        {
          title: 'RFC 1034 — Domain Names: Concepts and Facilities',
          url: 'https://www.rfc-editor.org/rfc/rfc1034',
        },
      ],
    },
    {
      id: 'why-port',
      level: 'practical',
      question: '포트는 왜 필요한가요?',
      answer: `IP 주소는 어느 컴퓨터인지까지만 알려 줍니다. 한 컴퓨터에서 웹 서버, DB, SSH 같은 여러 프로그램이 동시에 돌기 때문에, 그중 어느 프로그램에 전달할지 구분하는 번호가 포트입니다(0~65535).

자주 쓰는 서비스는 번호가 정해져 있습니다(HTTP 80, HTTPS 443, SSH 22). 연결 하나는 양쪽의 IP와 포트 조합으로 구분됩니다.`,
      keywords: [
        'IP는 컴퓨터, 포트는 프로그램',
        '0~65535',
        '잘 알려진 포트(80, 443, 22)',
        'IP + 포트로 연결 구분',
      ],
      sources: [{ title: 'RFC 9293 — TCP', url: 'https://www.rfc-editor.org/rfc/rfc9293' }],
    },
    {
      id: 'dns-recursive-iterative',
      level: 'advanced',
      question: 'DNS의 재귀 질의와 반복 질의는 어떻게 다른가요?',
      answer: `재귀 질의는 "최종 답을 찾아서 달라"는 요청입니다. 내 컴퓨터가 리졸버에 보내는 질의가 보통 재귀 질의라서, 리졸버가 끝까지 찾아 IP를 돌려줍니다.

반복 질의는 "아는 만큼만 알려 달라"는 요청입니다. 리졸버가 루트 서버에 물으면 루트는 "그건 .dev 담당에게 물어봐"라고 다음 서버를 알려 주고, 리졸버가 TLD 서버, 권한 있는 네임서버에 차례로 다시 묻습니다.

이렇게 나누면 루트·TLD 서버는 짧은 안내만 하면 되어 부담이 적고, 무거운 일은 캐시를 가진 리졸버가 맡습니다.`,
      keywords: [
        '재귀: 최종 답 요구(클라이언트 → 리졸버)',
        '반복: 다음 서버 안내(리졸버 → 루트 → TLD → 권한 서버)',
        '리졸버 캐시',
      ],
      sources: [
        {
          title: 'RFC 1034 — Domain Names: Concepts and Facilities',
          url: 'https://www.rfc-editor.org/rfc/rfc1034',
        },
      ],
    },
    {
      id: 'find-slow-step',
      level: 'practical',
      frequent: true,
      question: '사이트가 느리다는 말을 들었습니다. 어느 단계가 느린지 어떻게 찾나요?',
      answer: `브라우저라면 개발자 도구의 Network 탭에서 요청의 Timing을 봅니다. DNS, 연결, TLS, 서버 응답 대기, 내려받기로 나뉘어 나옵니다.

서버에서라면 curl의 -w 옵션으로 단계별 시간을 찍습니다. 숫자가 시작부터의 누적이라 앞 단계의 값을 빼야 그 단계만의 시간이 됩니다.

연결까지가 길면 거리가 멀거나 연결을 매번 새로 맺는 것이고, 첫 바이트까지가 길면 서버 코드나 DB가 느린 것입니다. 내려받기가 길면 파일이 큰 것이니 압축과 크기를 봅니다.`,
      keywords: [
        '개발자 도구 Timing',
        'curl -w',
        '누적 시간',
        '첫 바이트까지 = 서버',
        'CDN, 연결 재사용',
      ],
      followUps: ['url-flow'],
      sources: [{ title: 'curl — 매뉴얼', url: 'https://curl.se/docs/manpage.html' }],
    },
  ],
};
