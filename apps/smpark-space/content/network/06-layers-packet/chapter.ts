import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const RFC_1122 = {
  title: 'RFC 1122 — 인터넷 호스트 요구 사항(계층 구조)',
  url: 'https://www.rfc-editor.org/rfc/rfc1122',
};
const RFC_791 = {
  title: 'RFC 791 — Internet Protocol',
  url: 'https://www.rfc-editor.org/rfc/rfc791',
};
const MDN_PACKET = {
  title: 'MDN — 패킷',
  url: 'https://developer.mozilla.org/ko/docs/Glossary/Packet',
};

export const layersPacket: Chapter = {
  slug: 'layers-packet',
  order: 6,
  title: 'OSI 7계층과 패킷 — 택배 포장과 배송',
  summary: '계층을 나누는 이유, OSI 7계층과 TCP/IP 4계층, 캡슐화, MAC과 IP',
  importance: 'core',
  goals: [
    '네트워크를 계층으로 나누는 이유를 설명할 수 있습니다.',
    'OSI 7계층과 TCP/IP 4계층을 예와 함께 말할 수 있습니다.',
    'MAC 주소와 IP 주소가 길을 가는 동안 어떻게 다르게 쓰이는지 말할 수 있습니다.',
  ],
  minutes: 14,
  prerequisites: '1·2장을 읽으면 더 쉽습니다',
  Note,
  deep: {
    summary: '라우터 양쪽에서 잡은 실제 패킷을 견주며, 포장이 어떻게 바뀌는지 봅니다',
    minutes: 13,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'osi-layers',
      level: 'basic',
      frequent: true,
      must: true,
      question: 'OSI 7계층을 설명하고, 계층을 나누는 이유를 말해 주세요.',
      answer: `아래부터 물리(신호 전송), 데이터 링크(같은 네트워크 안 전달, MAC 주소), 네트워크(네트워크 간 길 찾기, IP), 전송(프로세스 간 전달, TCP·UDP와 포트), 세션(연결 관리), 표현(형식·암호화·압축), 응용(HTTP·DNS 같은 사용자 프로토콜)입니다.

계층을 나누는 이유는 각 계층이 자기 역할만 맡고 위아래와는 정해진 방식으로만 주고받게 해서, 한 계층의 기술을 바꿔도 다른 계층을 바꿀 필요가 없게 하기 위해서입니다. 와이파이에서 LTE로 바뀌어도 HTTP는 그대로 동작하는 것이 예입니다. 또 문제가 생겼을 때 계층별로 원인을 좁혀 찾을 수 있습니다.`,
      keywords: [
        '물리·데이터 링크·네트워크·전송·세션·표현·응용',
        '계층마다 독립된 역할',
        '한 계층을 바꿔도 나머지 유지',
        '계층별 문제 해결',
      ],
      followUps: ['tcpip-model', 'encapsulation'],
      sources: [RFC_1122],
    },
    {
      id: 'tcpip-model',
      level: 'basic',
      question: 'OSI 7계층과 TCP/IP 4계층은 어떻게 다른가요?',
      answer: `OSI 7계층은 통신을 개념적으로 나눈 참고 모델이고, TCP/IP 모델은 실제 인터넷 프로토콜이 따르는 실용 모델입니다.

TCP/IP는 OSI의 물리·데이터 링크를 네트워크 접근 계층으로, 네트워크를 인터넷 계층(IP)으로, 전송은 그대로 전송 계층(TCP·UDP)으로, 세션·표현·응용을 애플리케이션 계층으로 묶습니다. 실제로 TLS나 HTTP가 세션·표현 역할까지 함께 하기 때문에 위쪽 세 계층을 나누지 않습니다.`,
      keywords: [
        'OSI = 참고 모델',
        'TCP/IP = 실제 인터넷',
        '4계층 대응',
        '세션·표현·응용을 하나로',
      ],
      sources: [RFC_1122],
    },
    {
      id: 'encapsulation',
      level: 'basic',
      frequent: true,
      question: '캡슐화(encapsulation)란 무엇인가요?',
      answer: `데이터를 보낼 때 위 계층에서 아래 계층으로 내려가며 각 계층이 자기 헤더를 덧붙이는 과정입니다. HTTP 메시지에 TCP 헤더(포트, 순서 번호)가 붙어 세그먼트가 되고, IP 헤더(출발지·목적지 IP)가 붙어 패킷이 되고, 이더넷 헤더(MAC 주소)가 붙어 프레임이 됩니다.

받는 쪽은 아래에서 위로 올라가며 헤더를 하나씩 벗기는 역캡슐화를 해서, 마지막에 애플리케이션이 원래 데이터를 받습니다. 각 계층은 자기 헤더만 보고 판단하므로 계층끼리 독립적으로 동작할 수 있습니다.`,
      keywords: [
        '계층마다 헤더 추가',
        '데이터 → 세그먼트 → 패킷 → 프레임',
        '받는 쪽은 역캡슐화',
        '자기 헤더만 봄',
      ],
      sources: [MDN_PACKET, RFC_1122],
    },
    {
      id: 'mac-vs-ip',
      level: 'practical',
      frequent: true,
      question: 'MAC 주소와 IP 주소는 어떻게 다르고, 왜 둘 다 필요한가요?',
      answer: `MAC 주소는 2계층 주소로 네트워크 장치마다 붙는 고유 번호이고, 같은 네트워크 안에서 바로 다음 장치에 전달할 때 씁니다. IP 주소는 3계층 주소로 네트워크를 건너 최종 목적지를 가리킵니다.

패킷이 여러 라우터를 거치는 동안 목적지 IP는 끝까지 유지되지만(NAT 제외), MAC 주소는 구간마다 "다음 장치"로 바뀝니다. 즉 IP는 최종 목적지, MAC은 다음 한 걸음을 담당합니다. 같은 네트워크 안에서 IP에 해당하는 MAC을 알아내는 데는 ARP를 씁니다.`,
      keywords: [
        'MAC = 2계층, 다음 장치',
        'IP = 3계층, 최종 목적지',
        'IP는 유지, MAC은 구간마다 변경',
        'ARP',
      ],
      followUps: ['router-vs-switch'],
      sources: [RFC_791],
    },
    {
      id: 'router-vs-switch',
      level: 'practical',
      question: '라우터와 스위치는 어떻게 다른가요?',
      answer: `스위치는 2계층 장비로 같은 네트워크 안의 장치들을 연결하고, 프레임의 목적지 MAC 주소를 보고 해당 포트로만 전달합니다.

라우터는 3계층 장비로 서로 다른 네트워크를 연결하고, 패킷의 목적지 IP 주소와 라우팅 테이블을 보고 다음으로 보낼 곳을 정합니다. 집 공유기는 보통 라우터와 스위치, 와이파이, NAT 기능을 한 기계에 합친 것입니다.`,
      keywords: [
        '스위치 = 2계층, MAC, 같은 네트워크',
        '라우터 = 3계층, IP, 네트워크 간',
        '라우팅 테이블',
        '공유기는 둘을 합침',
      ],
      sources: [RFC_1122],
    },
    {
      id: 'mtu',
      level: 'advanced',
      question: 'MTU와 단편화(fragmentation)는 무엇인가요?',
      answer: `MTU는 한 링크가 한 번에 보낼 수 있는 최대 크기로, 흔한 이더넷은 1500바이트입니다. TCP는 연결할 때 MSS(최대 세그먼트 크기)를 정해 처음부터 MTU에 맞게 잘라 보냅니다.

경로 중간의 MTU가 더 작으면 IP 계층에서 패킷을 다시 쪼개는 단편화가 일어날 수 있는데, 조각 하나만 잃어도 전체를 다시 보내야 하고 처리 비용도 커서 피하는 편입니다. 그래서 DF(쪼개지 말 것) 표시를 붙여 보내고, 너무 크다는 ICMP 알림을 받으면 보내는 쪽이 크기를 줄이는 경로 MTU 탐색을 씁니다. IPv6에서는 중간 라우터가 단편화하지 않습니다.`,
      keywords: [
        'MTU 1500바이트',
        'MSS',
        '단편화의 비용',
        'DF + 경로 MTU 탐색',
        'IPv6는 중간 단편화 없음',
      ],
      sources: [
        RFC_791,
        { title: 'RFC 8200 — IPv6', url: 'https://www.rfc-editor.org/rfc/rfc8200' },
      ],
    },
  ],
};
