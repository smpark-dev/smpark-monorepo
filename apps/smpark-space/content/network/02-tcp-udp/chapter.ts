import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const RFC_9293 = { title: 'RFC 9293 — TCP', url: 'https://www.rfc-editor.org/rfc/rfc9293' };
const RFC_768 = { title: 'RFC 768 — UDP', url: 'https://www.rfc-editor.org/rfc/rfc768' };

export const tcpUdp: Chapter = {
  slug: 'tcp-udp',
  order: 2,
  title: 'TCP와 UDP — 데이터를 나르는 두 가지 방법',
  summary: '빠짐없이 나르는 TCP, 빠르게 뿌리는 UDP. 연결을 맺고 끊는 인사까지',
  importance: 'core',
  goals: [
    'TCP와 UDP의 차이와 각각 어디에 쓰는지 말할 수 있습니다.',
    '3-way 핸드셰이크가 세 번, 연결 종료가 네 번인 이유를 설명할 수 있습니다.',
    'TCP가 빠짐없이 전달하는 방법(순서 번호, ACK, 재전송)을 말할 수 있습니다.',
  ],
  minutes: 19,
  prerequisites: '1장 "웹 요청이 오가는 과정"을 읽으면 더 쉽습니다',
  Note,
  deep: {
    summary:
      '패킷을 일부러 버리고 늦추면서 TCP가 어떻게 빠짐없이 나르는지, 언제 멈추는지 실제로 봅니다.',
    minutes: 22,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'tcp-vs-udp',
      level: 'basic',
      frequent: true,
      must: true,
      question: 'TCP와 UDP는 어떻게 다른가요?',
      answer: `TCP는 연결을 맺은 뒤 데이터를 보내고, 순서 번호와 확인 응답(ACK), 재전송으로 빠짐없이 순서대로 전달하는 것을 보장합니다. 흐름 제어와 혼잡 제어로 속도도 조절합니다. 대신 인사와 확인 때문에 느리고 헤더가 큽니다.

UDP는 연결 없이 바로 보내고 전달을 보장하지 않습니다. 대신 빠르고 헤더가 8바이트로 작습니다.

그래서 웹 페이지, 로그인, 파일처럼 빠지면 안 되는 데이터는 TCP를, 실시간 영상·게임·음성처럼 늦게 오느니 건너뛰는 게 나은 데이터나 DNS처럼 짧은 질문·답에는 UDP를 씁니다.`,
      keywords: [
        '연결형 vs 비연결형',
        '신뢰성(순서 번호·ACK·재전송)',
        '속도·헤더 크기',
        '쓰임새(웹 vs 실시간·DNS)',
      ],
      followUps: ['three-way', 'tcp-reliability', 'udp-uses'],
      sources: [RFC_9293, RFC_768],
    },
    {
      id: 'three-way',
      level: 'basic',
      frequent: true,
      must: true,
      question: '3-way 핸드셰이크는 무엇이고, 왜 세 번인가요?',
      answer: `TCP가 데이터를 보내기 전에 연결을 맺는 과정입니다. 클라이언트가 SYN을 보내고, 서버가 SYN-ACK으로 답하고, 클라이언트가 ACK을 보냅니다.

세 번인 이유는 양쪽 모두 "내가 보낸 것이 상대에게 가고, 상대가 보낸 것을 내가 받는다"를 확인하고, 서로의 시작 순서 번호를 주고받아 확인하기 위해서입니다. 두 번만 하면 서버는 자기가 보낸 SYN-ACK이 클라이언트에 닿았는지 알 수 없습니다.`,
      keywords: [
        'SYN → SYN-ACK → ACK',
        '양방향 송수신 확인',
        '시작 순서 번호 교환',
        '두 번이면 서버가 확인 못 함',
      ],
      followUps: ['four-way'],
      sources: [
        {
          title: 'MDN — TCP 핸드셰이크',
          url: 'https://developer.mozilla.org/ko/docs/Glossary/TCP_handshake',
        },
        RFC_9293,
      ],
    },
    {
      id: 'udp-uses',
      level: 'basic',
      question: 'UDP는 신뢰성이 없는데 왜 쓰나요?',
      answer: `빠르고 가볍기 때문입니다. 연결 인사가 없어 바로 보낼 수 있고, 헤더가 작고, 잃어버린 조각을 기다리지 않습니다.

실시간 영상 통화나 게임은 늦게 도착한 조각이 쓸모없어서 다시 받느니 건너뛰는 편이 낫고, DNS 조회는 질문 하나에 답 하나로 끝나서 연결을 맺는 비용이 아깝습니다.

또 UDP는 신뢰성이 없다기보다 신뢰성을 애플리케이션이 알아서 챙기게 맡기는 방식입니다. HTTP/3가 쓰는 QUIC처럼 UDP 위에 필요한 만큼의 재전송·순서 맞추기를 직접 만들어 TCP의 단점을 피하기도 합니다.`,
      keywords: [
        '빠름·가벼움(인사 없음, 헤더 8바이트)',
        '실시간 영상·게임',
        'DNS',
        'QUIC처럼 신뢰성을 직접 구현',
      ],
      sources: [
        { title: 'MDN — UDP', url: 'https://developer.mozilla.org/ko/docs/Glossary/UDP' },
        RFC_768,
      ],
    },
    {
      id: 'tcp-reliability',
      level: 'practical',
      question: 'TCP는 어떻게 데이터를 빠짐없이 순서대로 전달하나요?',
      answer: `보내는 데이터에 순서 번호를 붙이고, 받는 쪽은 어디까지 받았는지 ACK으로 알려 줍니다. 정해진 시간 안에 ACK이 오지 않으면 그 부분을 다시 보냅니다(재전송). 받는 쪽은 순서 번호로 뒤바뀐 조각의 순서를 맞추고 중복을 버립니다.

조각이 깨졌는지는 체크섬으로 확인하고, 깨진 조각은 버려서 재전송되게 합니다. 여기에 받는 쪽 여유에 맞추는 흐름 제어와 네트워크 혼잡에 맞추는 혼잡 제어로 너무 많이 보내 잃어버리는 일 자체를 줄입니다.`,
      keywords: ['순서 번호', 'ACK', '타임아웃 재전송', '체크섬', '흐름 제어·혼잡 제어'],
      followUps: ['flow-vs-congestion'],
      sources: [RFC_9293],
    },
    {
      id: 'four-way',
      level: 'practical',
      question: '연결을 끊을 때는 왜 4-way 핸드셰이크인가요?',
      answer: `TCP 연결은 양방향이라, 양쪽이 각자 "나는 보낼 게 끝났다"고 알려야 합니다. 먼저 끊는 쪽이 FIN을 보내면 상대는 ACK으로 답하고, 상대도 보낼 데이터를 다 보낸 뒤 자기 FIN을 보내고, 먼저 끊은 쪽이 ACK으로 답합니다.

맺을 때는 SYN과 ACK을 한 번에 합쳐 보낼 수 있었지만, 끊을 때는 상대가 아직 보낼 데이터가 남아 있을 수 있어 ACK과 FIN을 따로 보내서 네 번이 됩니다.

마지막 ACK을 보낸 쪽은 TIME_WAIT 상태로 잠시 기다립니다. 마지막 ACK이 사라졌을 때 다시 응답하고, 늦게 도착한 예전 조각이 새 연결에 섞이지 않게 하기 위해서입니다.`,
      keywords: [
        '양방향이라 각자 FIN',
        'FIN → ACK → FIN → ACK',
        '남은 데이터 때문에 ACK·FIN 분리',
        'TIME_WAIT',
      ],
      sources: [RFC_9293],
    },
    {
      id: 'flow-vs-congestion',
      level: 'advanced',
      question: '흐름 제어와 혼잡 제어는 어떻게 다른가요?',
      answer: `흐름 제어는 받는 쪽 한 명을 배려합니다. 받는 쪽이 처리할 수 있는 양(수신 윈도우)을 알려 주고, 보내는 쪽은 그 이상 보내지 않습니다.

혼잡 제어는 네트워크 전체를 배려합니다. 조각이 사라지거나 늦게 오면 길이 막혔다고 보고 보내는 양(혼잡 윈도우)을 줄입니다. 처음에는 조금 보내다가 잘 가면 빠르게 늘리는 슬로 스타트, 손실이 생기면 크게 줄였다가 천천히 늘리는 방식으로 적당한 속도를 찾아갑니다.

실제로 한 번에 보낼 수 있는 양은 두 윈도우 중 작은 쪽으로 정해집니다.`,
      keywords: [
        '흐름 제어 = 받는 쪽(수신 윈도우)',
        '혼잡 제어 = 네트워크(혼잡 윈도우)',
        '슬로 스타트',
        '둘 중 작은 값만큼 보냄',
      ],
      sources: [
        RFC_9293,
        {
          title: 'RFC 5681 — TCP Congestion Control',
          url: 'https://www.rfc-editor.org/rfc/rfc5681',
        },
      ],
    },
    {
      id: 'time-wait-close-wait',
      level: 'advanced',
      frequent: true,
      question: 'TIME_WAIT과 CLOSE_WAIT은 어떻게 다른가요? 서버에 쌓이면 무엇을 보나요?',
      answer: `TIME_WAIT은 먼저 끊은 쪽이 마지막 ACK을 보낸 뒤 잠깐 기다리는 상태입니다. 정상이고 시간이 지나면 사라집니다. 밖으로 나가는 연결에서 너무 많이 쌓이면 쓸 포트가 모자랄 수 있어 연결을 다시 쓰게 합니다.

CLOSE_WAIT은 끊자는 말을 들은 쪽에 생깁니다. 상대의 FIN은 받았는데 우리 프로그램이 close를 부르지 않은 것이라 저절로 사라지지 않습니다.

그래서 CLOSE_WAIT이 계속 늘면 우리 코드를 봅니다. HTTP 응답을 닫지 않은 곳이 있는지, 스레드가 다른 일에 막혀 닫을 차례가 안 오는지 확인합니다. 리눅스에서는 ss 명령으로 상태별 개수를 셉니다.`,
      keywords: [
        '먼저 끊은 쪽 / 끊긴 쪽',
        'TIME_WAIT은 정상',
        'CLOSE_WAIT은 닫지 않은 버그',
        '응답 본문 닫기',
        'ss -tan',
      ],
      sources: [
        {
          title: 'RFC 9293 — TCP 상태',
          url: 'https://www.rfc-editor.org/rfc/rfc9293#section-3.3.2',
        },
      ],
    },
  ],
};
