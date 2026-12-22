import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const RFC_1035 = {
  title: 'RFC 1035 — DNS 구현과 명세',
  url: 'https://www.rfc-editor.org/rfc/rfc1035',
};
const RFC_2181 = {
  title: 'RFC 2181 — DNS 명세 보완(CNAME 규칙)',
  url: 'https://www.rfc-editor.org/rfc/rfc2181',
};

export const domainDns: Chapter = {
  slug: 'domain-dns',
  order: 1,
  title: '도메인과 DNS 레코드 — 가게 이름을 등록하고 안내소에 주소 적기',
  summary: '도메인 구입부터 네임서버, A·CNAME·TXT 레코드, TTL과 "전파"까지',
  importance: 'core',
  goals: [
    '도메인을 사서 서버에 연결하기까지의 과정을 말할 수 있습니다.',
    'A 레코드와 CNAME의 차이, 루트 도메인에 CNAME을 못 쓰는 이유를 설명할 수 있습니다.',
    'DNS 변경이 바로 반영되지 않는 이유와 대처를 말할 수 있습니다.',
  ],
  minutes: 15,
  prerequisites: '네트워크 1장(DNS 조회)을 읽으면 더 쉽습니다',
  Note,
  deep: {
    summary: '실제 도메인의 등록 기록과 장부를 읽고, 주소를 바꾼 뒤 옛 주소가 남는 시간을 잽니다.',
    minutes: 13,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'domain-to-server',
      level: 'basic',
      frequent: true,
      question: '도메인을 사서 내 서버에 연결하기까지 어떤 과정을 거치나요?',
      answer: `먼저 등록 대행자에서 도메인을 등록(임대)합니다. 그다음 이 도메인의 레코드를 관리할 네임서버를 정합니다. 등록처의 네임서버를 쓰거나 Cloudflare·Route 53 같은 DNS 서비스로 바꿉니다.

네임서버에 레코드를 적습니다. 서버 IP를 직접 가리키면 A(IPv6는 AAAA), 호스팅·로드밸런서가 알려 준 이름을 가리키면 CNAME을 씁니다. 서비스가 요구하면 TXT로 소유권을 확인하고, HTTPS 인증서를 발급받습니다.

마지막으로 기존 캐시가 TTL만큼 지나 새 레코드가 퍼지면 사용자가 그 이름으로 접속할 수 있습니다.`,
      keywords: [
        '등록 대행자에서 등록',
        '네임서버 지정',
        'A/AAAA 또는 CNAME',
        'TXT 소유권 확인·인증서',
        'TTL만큼 반영 대기',
      ],
      followUps: ['a-vs-cname', 'dns-propagation'],
      sources: [RFC_1035],
    },
    {
      id: 'a-vs-cname',
      level: 'basic',
      frequent: true,
      question: 'A 레코드와 CNAME은 어떻게 다른가요?',
      answer: `A 레코드는 도메인 이름을 IPv4 주소에 직접 연결합니다. CNAME은 도메인 이름을 다른 도메인 이름에 연결하는 별칭이라, 조회하면 대상 이름을 다시 조회해 최종 IP를 얻습니다.

CNAME은 대상의 IP가 바뀌거나 여러 개여도 내 레코드를 고칠 필요가 없어서, IP가 바뀔 수 있는 클라우드 로드밸런서나 CDN, 호스팅에 연결할 때 씁니다. 대신 한 번 더 조회하는 비용이 있고, CNAME이 있는 이름에는 다른 레코드를 함께 둘 수 없습니다.`,
      keywords: [
        'A = 이름 → IPv4',
        'CNAME = 이름 → 다른 이름',
        '대상 IP 변경을 따라감',
        '클라우드·CDN 연결',
        '다른 레코드와 공존 불가',
      ],
      followUps: ['cname-apex'],
      sources: [RFC_1035, RFC_2181],
    },
    {
      id: 'dns-record-types',
      level: 'basic',
      question: '자주 쓰는 DNS 레코드 종류를 말해 주세요.',
      answer: `A는 이름을 IPv4 주소에, AAAA는 IPv6 주소에 연결합니다. CNAME은 다른 이름을 가리키는 별칭입니다. MX는 그 도메인의 메일을 받을 서버를, NS는 그 도메인이나 하위 도메인을 맡는 네임서버를 지정합니다.

TXT는 자유 텍스트로, 서비스의 도메인 소유권 확인이나 메일 발신 허용 서버를 적는 SPF 등에 씁니다. CAA는 이 도메인의 인증서를 발급할 수 있는 인증 기관을 제한합니다.`,
      keywords: [
        'A·AAAA',
        'CNAME',
        'MX(메일)',
        'NS(네임서버)',
        'TXT(소유권·SPF)',
        'CAA(인증 기관 제한)',
      ],
      sources: [
        RFC_1035,
        { title: 'RFC 8659 — CAA 레코드', url: 'https://www.rfc-editor.org/rfc/rfc8659' },
      ],
    },
    {
      id: 'cname-apex',
      level: 'practical',
      question: '루트 도메인(example.com)에는 왜 CNAME을 쓸 수 없나요?',
      answer: `CNAME은 "이 이름은 통째로 다른 이름과 같다"는 뜻이라, CNAME이 있는 이름에는 다른 레코드를 둘 수 없다는 규칙이 있습니다. 그런데 루트 도메인에는 SOA와 NS 레코드가 반드시 있어야 하므로 CNAME과 함께 둘 수 없습니다.

그래서 루트 도메인은 호스팅이 알려 준 고정 IP로 A 레코드를 적거나, DNS 서비스가 제공하는 ALIAS(ANAME, CNAME 평탄화) 기능을 씁니다. ALIAS는 DNS 서버가 대상 이름을 대신 조회해 A 레코드처럼 응답하므로, 규칙을 지키면서 대상 IP 변경도 따라갑니다. www처럼 서브도메인에는 CNAME을 그대로 쓸 수 있습니다.`,
      keywords: [
        'CNAME은 다른 레코드와 공존 불가',
        '루트엔 SOA·NS 필수',
        '고정 IP A 레코드',
        'ALIAS·ANAME·CNAME 평탄화',
        '서브도메인은 CNAME 가능',
      ],
      sources: [RFC_2181],
    },
    {
      id: 'dns-propagation',
      level: 'practical',
      question: 'DNS 레코드를 바꿨는데 왜 바로 반영되지 않나요?',
      answer: `조회 결과를 브라우저, 운영체제, 리졸버 등이 레코드의 TTL 동안 캐시하기 때문입니다. 레코드를 바꿔도 이미 옛 답을 가진 곳은 TTL이 끝날 때까지 옛 IP를 씁니다. 네임서버 자체를 바꾼 경우에는 상위(TLD)의 NS 정보 캐시도 만료돼야 해서 더 오래 걸릴 수 있습니다.

그래서 서버 이전처럼 레코드를 바꿀 계획이 있으면 미리 TTL을 짧게 줄여 두고, 그 기존 TTL만큼 기다린 뒤 레코드를 바꿉니다. 이전 기간 동안은 옛 서버와 새 서버를 함께 살려 두고, 안정되면 TTL을 다시 늘립니다.`,
      keywords: [
        'TTL 동안 캐시',
        '"전파" = 캐시 만료',
        '네임서버 변경은 더 오래',
        '미리 TTL 줄이기',
        '이전 기간 양쪽 서버 유지',
      ],
      sources: [RFC_1035],
    },
    {
      id: 'dns-txt-verify',
      level: 'advanced',
      question: 'TXT 레코드로 도메인 소유권을 증명하는 방식은 어떻게 동작하나요? (ACME DNS-01)',
      answer: `서비스가 무작위 값을 주고, 사용자가 정해진 이름(예: _acme-challenge.example.com)의 TXT 레코드에 그 값을 적습니다. 서비스는 공개 DNS로 그 TXT를 조회해 값이 맞으면, 이 사람이 도메인의 DNS를 통제한다고 보고 소유권을 인정합니다.

Let's Encrypt의 DNS-01 확인이 대표적입니다. 웹 서버를 열지 않아도 되고 *.example.com 같은 와일드카드 인증서도 받을 수 있다는 장점이 있습니다. 대신 자동화하려면 DNS 서비스 API 키가 필요하고, 그 키가 털리면 도메인 레코드를 마음대로 바꿀 수 있으므로 권한을 최소로 둬야 합니다.`,
      keywords: [
        '무작위 값을 TXT에 기록',
        '공개 DNS로 조회해 확인',
        "Let's Encrypt DNS-01",
        '와일드카드 인증서 가능',
        'DNS API 키 권한 최소화',
      ],
      sources: [
        {
          title: "Let's Encrypt — 확인 방식",
          url: 'https://letsencrypt.org/ko/docs/challenge-types/',
        },
      ],
    },
  ],
};
