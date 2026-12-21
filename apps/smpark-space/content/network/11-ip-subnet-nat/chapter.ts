import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const RFC_1918 = {
  title: 'RFC 1918 — 사설 인터넷 주소',
  url: 'https://www.rfc-editor.org/rfc/rfc1918',
};
const RFC_4632 = { title: 'RFC 4632 — CIDR', url: 'https://www.rfc-editor.org/rfc/rfc4632' };

export const ipSubnetNat: Chapter = {
  slug: 'ip-subnet-nat',
  order: 11,
  title: 'IP 주소·서브넷·NAT·DHCP — 아파트 단지와 경비실',
  summary: '공인 IP와 사설 IP, 공유기가 하는 일(NAT·DHCP), /24가 뜻하는 것',
  importance: 'good',
  goals: [
    '공인 IP와 사설 IP의 차이, 내 IP가 두 가지로 보이는 이유를 설명할 수 있습니다.',
    'NAT가 무엇을 하고 왜 필요한지 말할 수 있습니다.',
    'CIDR 표기(/24, /16)와 서브넷을 나누는 이유를 말할 수 있습니다.',
  ],
  minutes: 14,
  prerequisites: '6장(OSI 계층, MAC과 IP)을 읽으면 더 쉽습니다',
  Note,
  questions: [
    {
      id: 'public-vs-private',
      level: 'basic',
      frequent: true,
      question: '공인 IP와 사설 IP는 어떻게 다른가요?',
      answer: `공인 IP는 인터넷 전체에서 유일한 주소로, 인터넷에서 직접 찾아올 수 있습니다. 사설 IP는 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16처럼 내부 네트워크용으로 떼어 둔 범위의 주소라, 인터넷에서 라우팅되지 않고 다른 네트워크와 겹쳐 써도 됩니다.

IPv4 주소가 부족하기 때문에 집이나 회사 안의 장치는 사설 IP를 쓰고, 인터넷으로 나갈 때는 공유기나 NAT 장비가 공인 IP 하나로 바꿔서 나갑니다. 그래서 내 컴퓨터에서 보는 IP와 외부 사이트가 보는 IP가 다릅니다.`,
      keywords: [
        '공인 = 인터넷에서 유일',
        '사설 = 내부용, 겹쳐도 됨',
        'RFC 1918 범위',
        'NAT로 공인 IP 공유',
      ],
      followUps: ['nat', 'ipv4-shortage'],
      sources: [RFC_1918],
    },
    {
      id: 'nat',
      level: 'basic',
      frequent: true,
      question: 'NAT는 무엇이고, 왜 필요한가요?',
      answer: `NAT는 내부의 사설 IP와 포트를 외부로 나갈 때 공인 IP와 포트로 바꾸고, 그 대응을 표에 기록해 두었다가 돌아오는 응답을 원래 내부 장치로 돌려주는 기능입니다.

공인 IP 하나로 여러 장치가 인터넷을 쓸 수 있어 IPv4 부족을 완화하고, 내부 주소를 바깥에 드러내지 않습니다. 또 외부에서 먼저 시작한 연결은 표에 기록이 없어 기본적으로 들어오지 못하므로 방화벽 같은 효과도 있습니다. 반대로 내부 서버를 외부에 공개하려면 포트 포워딩이나 터널 같은 추가 설정이 필요합니다.`,
      keywords: [
        '사설 IP:포트 ↔ 공인 IP:포트 변환',
        '변환 표',
        '주소 절약',
        '외부 시작 연결 차단 효과',
        '포트 포워딩·터널',
      ],
      sources: [RFC_1918],
    },
    {
      id: 'dhcp',
      level: 'basic',
      question: 'DHCP는 무엇을 하나요?',
      answer: `네트워크에 새로 연결된 장치에 IP 주소, 서브넷 마스크, 기본 게이트웨이, DNS 서버 주소를 자동으로 나눠 주는 프로토콜입니다.

장치가 브로드캐스트로 주소를 요청하면 DHCP 서버가 사용 가능한 주소를 제안하고, 장치가 받아들이면 일정 기간(임대 기간) 빌려 줍니다. 그래서 사람이 장치마다 주소를 직접 설정하지 않아도 되지만, 주소가 바뀔 수 있으므로 서버처럼 고정 주소가 필요한 장치는 고정 IP나 DHCP 예약을 씁니다.`,
      keywords: [
        'IP·게이트웨이·DNS 자동 할당',
        '임대(lease)',
        '수동 설정 불필요',
        '서버는 고정 IP·예약',
      ],
      sources: [{ title: 'RFC 2131 — DHCP', url: 'https://www.rfc-editor.org/rfc/rfc2131' }],
    },
    {
      id: 'cidr-subnet',
      level: 'practical',
      frequent: true,
      question: '서브넷과 CIDR 표기(/24)는 무엇이고, 왜 나누나요?',
      answer: `CIDR 표기에서 / 뒤의 숫자는 IP 주소 앞에서 몇 비트가 네트워크 부분인지 나타냅니다. 192.168.0.0/24는 앞 24비트가 네트워크이고 뒤 8비트로 256개 주소(네트워크·브로드캐스트 주소를 빼면 254대)를 쓸 수 있습니다. 숫자가 클수록 작은 네트워크입니다.

서브넷은 큰 네트워크를 이렇게 잘라 만든 작은 네트워크입니다. 나누는 이유는 브로드캐스트가 퍼지는 범위를 줄여 효율을 높이고, 구역별로 접근을 통제해 보안을 강화하고, 주소를 필요한 만큼만 나눠 쓰기 위해서입니다. 클라우드에서는 VPC를 퍼블릭·프라이빗 서브넷으로 나눠 DB 같은 자원을 외부에서 닿지 않는 곳에 둡니다.`,
      keywords: [
        '/n = 네트워크 비트 수',
        '/24 = 256개 주소',
        '브로드캐스트 범위 축소',
        '보안 구역 분리',
        '퍼블릭·프라이빗 서브넷',
      ],
      sources: [RFC_4632],
    },
    {
      id: 'ipv4-shortage',
      level: 'practical',
      question: 'IPv4 주소 부족은 어떻게 해결하고 있나요?',
      answer: `IPv4는 32비트라 약 43억 개뿐입니다. 단기적으로는 사설 IP와 NAT로 공인 IP 하나를 여러 장치가 나눠 쓰고, 클래스 단위 대신 CIDR로 필요한 만큼만 주소를 나눠 할당해 낭비를 줄였습니다. 통신사 차원에서 NAT를 한 번 더 거는 경우도 있습니다.

근본적으로는 128비트 주소를 쓰는 IPv6로 옮겨 가고 있습니다. IPv6는 주소가 사실상 무한해 모든 장치에 공인 주소를 줄 수 있지만, 아직 IPv4와 함께 쓰는 듀얼 스택 과도기입니다.`,
      keywords: [
        'IPv4 32비트, 약 43억',
        '사설 IP + NAT',
        'CIDR로 효율 할당',
        'IPv6 128비트',
        '듀얼 스택',
      ],
      sources: [
        RFC_1918,
        { title: 'RFC 8200 — IPv6', url: 'https://www.rfc-editor.org/rfc/rfc8200' },
      ],
    },
    {
      id: 'arp',
      level: 'advanced',
      question: '같은 서브넷과 다른 서브넷으로 보낼 때 무엇이 다른가요? (ARP)',
      answer: `보내는 장치는 자기 IP와 서브넷 마스크로 목적지가 같은 서브넷인지 계산합니다.

같은 서브넷이면 ARP로 "이 IP의 MAC 주소는?"을 브로드캐스트해 상대의 MAC을 알아낸 뒤 바로 프레임을 보냅니다.

다른 서브넷이면 목적지 IP는 그대로 두고, 기본 게이트웨이의 MAC을 ARP로 알아내 게이트웨이에게 프레임을 보냅니다. 이후 라우터들이 IP를 보고 경로를 이어 가며, 구간마다 MAC 주소만 바뀝니다. 알아낸 MAC은 ARP 캐시에 잠시 저장해 매번 묻지 않습니다.`,
      keywords: [
        '서브넷 마스크로 같은 네트워크 판단',
        '같으면 상대 MAC을 ARP로',
        '다르면 게이트웨이 MAC으로',
        'IP는 유지, MAC은 구간마다',
        'ARP 캐시',
      ],
      sources: [RFC_4632],
    },
  ],
};
