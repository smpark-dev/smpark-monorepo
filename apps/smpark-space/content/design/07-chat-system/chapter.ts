import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const WS = {
  title: 'RFC 6455 — The WebSocket Protocol',
  url: 'https://www.rfc-editor.org/rfc/rfc6455.html',
};
const WSAPI = {
  title: 'MDN — WebSockets API',
  url: 'https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API',
};
const PUBSUB = {
  title: 'Redis 문서 — Pub/Sub',
  url: 'https://redis.io/docs/latest/develop/pubsub/',
};
const DISCORD = {
  title: 'Discord — How Discord Stores Trillions of Messages',
  url: 'https://discord.com/blog/how-discord-stores-trillions-of-messages',
};
const CASS = {
  title: 'Apache Cassandra — Data Modeling',
  url: 'https://cassandra.apache.org/doc/latest/cassandra/developing/data-modeling/intro.html',
};
const PUSH = {
  title: 'MDN — Push API',
  url: 'https://developer.mozilla.org/en-US/docs/Web/API/Push_API',
};

export const chatSystem: Chapter = {
  slug: 'chat-system',
  order: 7,
  title: '채팅 시스템 설계 — 호텔의 전화 교환실',
  summary: '연결 서버와 접속 목록, 먼저 저장하고 나눠 주기, 방별 순번, 끊긴 뒤 동기화, 팬아웃',
  importance: 'frequent',
  goals: [
    '메시지 하나가 가는 길을 처음부터 끝까지 그릴 수 있습니다.',
    '메시지를 잃거나 순서가 뒤바뀌지 않게 하는 방법을 설명할 수 있습니다.',
    '방의 크기에 따라 설계가 어떻게 달라지는지 말할 수 있습니다.',
  ],
  minutes: 17,
  prerequisites:
    '3장(시스템 설계 접근법), 네트워크 10장(실시간 통신), 데이터베이스 6장(복제와 샤딩)',
  Note,
  deep: {
    summary:
      '"순번이 있으니 괜찮다"가 깨지는 순간을 찾았습니다. 300개를 보냈는데 176개만 받은 기록입니다.',
    minutes: 6,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'chat-overview',
      level: 'practical',
      frequent: true,
      question: '채팅 시스템을 설계해 보세요.',
      answer: `1:1인지 단체인지, 방의 최대 인원, 기록 보관과 여러 기기 여부를 묻고 메시지 수와 동시 연결 수를 셈합니다. 웹소켓 연결을 쥐는 서버를 따로 두고, 누가 어느 서버에 붙었는지 Redis에 적습니다.

메시지는 방 안의 순번을 매겨 먼저 저장하고 보낸 사람에게 답한 뒤, 받을 사람이 붙은 서버로 넘깁니다. 붙어 있지 않으면 푸시 알림을 보냅니다. 끊겼던 기기는 마지막으로 받은 순번 뒤를 받아 갑니다. 저장은 방 번호로 나누고 순번으로 정렬합니다.`,
      keywords: ['연결 서버', '접속 목록', '먼저 저장', '방별 순번', '순번 뒤를 동기화'],
      followUps: ['message-order', 'message-loss'],
      sources: [WS, PUBSUB, DISCORD, PUSH],
    },
    {
      id: 'message-order',
      level: 'practical',
      frequent: true,
      question: '메시지의 순서는 어떻게 보장하나요?',
      answer: `기기나 서버의 시계는 서로 달라 시각으로 정렬하면 뒤바뀔 수 있습니다. 순서가 중요한 것은 같은 방 안이므로, 방마다 1씩 커지는 순번을 서버가 매깁니다. 순번은 Redis의 증가 명령이나, 방을 맡은 한 처리자가 매깁니다. 저장할 때 방과 순번을 유일 제약으로 둡니다.

받는 쪽은 도착한 순서가 아니라 순번으로 그리고, 번호가 비면 빠진 것을 다시 묻습니다. 온 시스템의 순서를 맞추려 하면 한 곳에 몰려 느려지므로 하지 않습니다.`,
      keywords: ['시계를 믿지 않음', '방별 순번', '빈 번호 감지', '전체 순서는 불필요'],
      sources: [WSAPI, DISCORD],
    },
    {
      id: 'message-loss',
      level: 'practical',
      frequent: true,
      question: '메시지가 사라지거나 두 번 보이는 것은 어떻게 막나요?',
      answer: `사라지는 것은 먼저 저장하고 나서 전해 막습니다. 전하다 실패해도 기기가 마지막 순번을 말하면 그 뒤를 줍니다. 그래서 Redis Pub/Sub처럼 놓칠 수 있는 통로를 써도 됩니다.

두 번 보이는 것은 기기가 만든 메시지 번호로 막습니다. 답을 못 받은 기기가 같은 번호로 다시 보내면 서버는 이미 있는 것을 돌려주고, 받는 기기도 같은 번호는 한 번만 그립니다.`,
      keywords: ['저장 먼저', '순번으로 채우기', '기기가 만든 번호', '받는 쪽도 중복 제거'],
      followUps: ['reconnect-storm'],
      sources: [PUBSUB, WSAPI],
    },
    {
      id: 'multi-server-delivery',
      level: 'basic',
      question: '서버가 여러 대일 때 다른 서버에 붙은 사용자에게는 어떻게 전달하나요?',
      answer: `웹소켓 연결은 한 서버에만 있으므로, 누가 어느 서버에 붙었는지 함께 보는 곳에 적습니다. 보내는 서버가 이것을 보고 상대가 붙은 서버의 통로에 메시지를 넣고, 그 서버가 연결로 전합니다. 통로로는 Redis Pub/Sub이나 메시지 큐를 씁니다.

작은 규모라면 모든 서버가 모든 메시지를 받아 자기에게 붙은 사람에게만 전해도 됩니다. 서버가 늘면 버리는 양이 많아져 골라 보내는 방식으로 바꿉니다. 접속 목록에는 시간 제한을 두어, 갑자기 꺼진 서버의 기록이 남지 않게 합니다.`,
      keywords: ['접속 목록', '서버별 통로', 'Pub/Sub', '시간 제한'],
      sources: [PUBSUB, WS],
    },
    {
      id: 'fan-out-size',
      level: 'advanced',
      question: '참여자가 수십만 명인 방은 무엇이 달라지나요?',
      answer: `메시지 하나를 수십만 번 전해야 해서, 작은 방처럼 받을 사람마다 넣어 주면 감당하지 못합니다. 방에 한 번만 저장하고 볼 때 가져가게 하고, 지금 화면을 보고 있는 사람에게만 실시간으로 보냅니다. 여러 메시지를 짧게 모아 한 번에 보내고, 메시지별 읽은 수는 세지 않습니다.

SNS의 소식 화면도 같습니다. 팔로워가 적은 사람의 글은 쓸 때 퍼뜨리고, 아주 많은 사람의 글은 읽을 때 섞습니다.`,
      keywords: ['쓸 때와 읽을 때', '보는 사람에게만', '모아 보내기', '섞어 쓰기'],
      sources: [DISCORD, CASS],
    },
    {
      id: 'reconnect-storm',
      level: 'advanced',
      question: '채팅 서버 하나가 꺼지면 어떤 일이 생기고 어떻게 대비하나요?',
      answer: `그 서버에 붙어 있던 수만 대가 한꺼번에 다시 붙으면서 로그인 확인과 빠진 메시지 조회가 몰립니다. 남은 서버까지 쓰러지면 연쇄로 번집니다.

기기는 무작위로 흩은 지수 백오프로 다시 붙고, 서버는 새 연결 수에 한도를 둡니다. 배포할 때는 새 연결을 막고 붙어 있는 기기를 조금씩 옮깁니다. 연결을 쥔 서버와 자주 바뀌는 서버를 나눠 두면 끊는 일 자체가 줄어듭니다.`,
      keywords: ['재접속 폭주', '무작위 백오프', '새 연결 한도', '조금씩 비우기', '서버 역할 분리'],
      sources: [WS, WSAPI],
    },
    {
      id: 'read-receipt',
      level: 'advanced',
      question: '단체 방의 안 읽은 사람 수는 어떻게 계산하나요?',
      answer: `메시지마다 읽은 사람을 적으면 500명 방에서 메시지 하나에 500줄이 생깁니다. 대신 사람마다 그 방에서 어디까지 읽었는지 순번 하나만 적습니다. 어떤 메시지의 안 읽은 수는 읽은 위치가 그 순번보다 작은 사람의 수입니다.

읽은 위치는 자주 바뀌므로 메모리에 모았다가 조금씩 저장하고, 앞으로만 움직이게 해 여러 기기의 늦은 신호가 되돌리지 않게 합니다. 아주 큰 방에서는 세지 않는 것이 보통입니다.`,
      keywords: ['사람마다 순번 하나', '작은 사람 세기', '앞으로만', '모아서 저장'],
      sources: [DISCORD],
    },
  ],
};
