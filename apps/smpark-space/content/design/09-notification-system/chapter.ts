import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const TOKEN = {
  title: 'Firebase 문서 — FCM 등록 토큰 관리',
  url: 'https://firebase.google.com/docs/cloud-messaging/manage-tokens',
};
const PUSH = {
  title: 'RFC 8030 — Generic Event Delivery Using HTTP Push',
  url: 'https://www.rfc-editor.org/rfc/rfc8030.html',
};
const UNSUB = {
  title: 'RFC 8058 — One-Click Unsubscribe',
  url: 'https://www.rfc-editor.org/rfc/rfc8058.html',
};
const PRIO = {
  title: 'Microsoft — Priority Queue 패턴',
  url: 'https://learn.microsoft.com/en-us/azure/architecture/patterns/priority-queue',
};
const OUTBOX = {
  title: 'microservices.io — Transactional outbox',
  url: 'https://microservices.io/patterns/data/transactional-outbox.html',
};
const RETRY = {
  title: 'AWS Builders Library — Timeouts, retries, and backoff with jitter',
  url: 'https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/',
};

export const notificationSystem: Chapter = {
  slug: 'notification-system',
  order: 9,
  title: '알림 시스템 설계 — 학교 행정실의 알림 담당',
  summary:
    '이벤트로 떼어 내기, 채널과 우선순위별 큐, 두 번 보내지 않기, 실패 처리, 덜 보내기, 대량 발송',
  importance: 'frequent',
  goals: [
    '급한 알림이 광고에 막히지 않는 구조를 그릴 수 있습니다.',
    '중복 발송을 어디까지 막을 수 있는지 정확히 말할 수 있습니다.',
    '천만 명에게 보내는 일을 안전하게 나누는 방법을 설명할 수 있습니다.',
  ],
  minutes: 16,
  prerequisites: '3장(시스템 설계 접근법), 백엔드 5장(메시지 큐), 7장(장애에 버티는 서버)',
  Note,
  deep: {
    summary: '보내다 죽는 일꾼 여덟으로 천 명에게 보내, 못 받은 사람과 두 번 받은 사람을 셌습니다.',
    minutes: 5,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'notification-overview',
      level: 'practical',
      frequent: true,
      question: '알림 시스템을 설계해 보세요.',
      answer: `어떤 방법으로 보내는지, 얼마나 급한지, 잃거나 두 번 가도 되는지를 종류별로 묻습니다. 업무 서비스는 일어난 일만 이벤트로 남기고, 알림 서비스가 받을 사람을 정하고 수신 설정을 보고 글을 만들어 채널별 큐에 넣습니다.

일꾼이 채널마다 바깥 회사를 부르고 결과를 적습니다. 일시적 실패는 간격을 늘려 다시 하고, 죽은 주소는 지우고, 계속 실패하는 것은 따로 모읍니다. 이벤트와 수신자와 채널의 유일 제약으로 중복을 막습니다.`,
      keywords: ['이벤트로 분리', '수신 설정', '채널별 큐', '결과 기록', '중복 방지'],
      followUps: ['priority-queues', 'duplicate-send'],
      sources: [OUTBOX, PRIO, PUSH],
    },
    {
      id: 'priority-queues',
      level: 'practical',
      frequent: true,
      question: '광고 천만 건을 보내는 동안에도 인증 번호가 바로 가게 하려면 어떻게 하나요?',
      answer: `급한 것과 광고를 다른 큐에 넣고 일꾼도 따로 둡니다. 한 큐에서 우선순위만 매기면, 이미 광고를 처리 중인 일꾼이 모두 바빠 급한 것이 기다릴 수 있습니다. 광고 큐에는 초당 발송 한도를 걸어 바깥 회사의 한도를 다 쓰지 않게 합니다.

채널도 나눕니다. 이메일 회사가 멈춰도 문자와 푸시는 계속 가야 합니다. 인증 번호는 문자 회사를 둘 두고, 하나가 실패를 이어 가면 다른 쪽으로 돌립니다.`,
      keywords: ['큐 분리', '일꾼 분리', '광고 속도 제한', '채널 격리', '회사 이중화'],
      sources: [PRIO],
    },
    {
      id: 'duplicate-send',
      level: 'practical',
      frequent: true,
      question: '같은 알림이 두 번 가지 않게 하려면 어떻게 하나요?',
      answer: `큐는 같은 메시지를 두 번 줄 수 있으므로, 이벤트 번호와 수신자와 채널을 묶은 유일 제약을 두고 보내기 전에 "보내는 중"이라고 기록합니다. 다시 받았을 때는 있는지가 아니라 어디까지 했는지를 봅니다. 보냈으면 넘어가고, 실패했거나 "보내는 중"인 채로 몇 분이 지났으면 다시 맡습니다. 있기만 하면 넘어가게 만들면, 적은 뒤 보내기 전에 꺼진 알림이 사라집니다.

그래도 바깥 회사에 보낸 뒤 결과를 적기 전에 꺼지면, 갔는지 알 수 없습니다. 회사가 요청 번호로 중복을 걸러 주면 같은 번호로 다시 보냅니다. 아니라면 종류로 정합니다. 인증 번호는 두 번 가는 편이, 광고는 안 가는 편이 낫습니다. 정확히 한 번을 보장한다고 말하지 않습니다.`,
      keywords: [
        '유일 제약',
        '보내는 중과 보냄 나누기',
        '알 수 없는 결과',
        '요청 번호',
        '종류별 선택',
      ],
      sources: [OUTBOX, RETRY],
    },
    {
      id: 'retry-failure',
      level: 'basic',
      question: '알림 발송이 실패하면 모두 재시도해야 하나요?',
      answer: `아닙니다. 시간 초과나 5xx는 저쪽의 일시적 문제이니 간격을 늘리고 무작위를 섞어 다시 합니다. 429면 알려 준 시간만큼 쉽니다. 없는 번호나 지운 앱처럼 앞으로도 안 될 실패는 다시 하지 않고 주소를 지웁니다.

다시 할 때마다 아직 쓸모 있는지 봅니다. 유효 시간이 지난 인증 번호는 버립니다. 정한 횟수를 넘으면 따로 모아 사람이 봅니다.`,
      keywords: ['일시적과 영구적', '백오프', '주소 삭제', '유효 시간', 'DLQ'],
      sources: [RETRY, TOKEN],
    },
    {
      id: 'device-token-lifecycle',
      level: 'practical',
      question: '푸시 토큰은 어떻게 관리하나요?',
      answer: `앱을 켤 때마다 토큰을 서버에 알려 사용자와 기기를 이어 두고, 마지막으로 확인한 날을 적습니다. 앱을 다시 깔면 토큰이 바뀌므로 발송 결과가 등록되지 않은 토큰이라고 하면 지웁니다. 오래 확인되지 않은 토큰도 정리합니다.

로그아웃할 때는 연결을 반드시 끊습니다. 남겨 두면 다음에 그 기기로 로그인한 사람에게 앞사람의 알림이 갑니다. 한 사람이 기기를 여러 대 쓸 수 있으니 일대다로 둡니다.`,
      keywords: ['켤 때마다 갱신', '무효 토큰 삭제', '로그아웃 때 해제', '일대다'],
      sources: [TOKEN],
    },
    {
      id: 'bulk-send',
      level: 'advanced',
      question: '천만 명에게 보내다가 중간에 서버가 꺼지면 어떻게 하나요?',
      answer: `명단을 천 명씩 조각으로 나눠 범위만 큐에 넣습니다. 끝나지 않은 조각만 다시 하면 되고, 조각이 두 번 처리되어도 유일 제약과 상태가 중복을 막습니다. 끝난 조각을 세면 진행률도 나옵니다.

명단은 읽기용 복제본에서 뽑아 운영 DB를 지키고, 수신 설정은 보내기 직전에 다시 봅니다. 잘못된 문구를 알았을 때 멈출 수 있게 일꾼이 조각마다 멈춤 표시를 확인하게 하고, 먼저 1%에게 보내 봅니다.`,
      keywords: ['조각 나누기', '조각만 재시도', '유일 제약', '복제본', '멈춤 표시'],
      sources: [PRIO, RETRY],
    },
    {
      id: 'notification-fatigue',
      level: 'advanced',
      question: '알림을 너무 많이 받는다는 불만은 시스템에서 어떻게 푸나요?',
      answer: `비슷한 알림을 몇 분 모아 하나로 묶고, 사람마다 하루 한도를 둡니다. 여러 팀이 각자 보내면 각자는 적어도 받는 사람은 많으므로 한도는 가운데 한 곳에서 셉니다. 밤에는 받는 사람의 시간대로 미뤘다가 보내고, 이미 그 화면을 보고 있으면 보내지 않습니다.

종류마다 끌 수 있게 하고 광고는 한 번에 끊을 수 있게 합니다. 모두 꺼 버리면 중요한 것도 못 보내기 때문입니다. 열어 본 비율과 끈 비율을 함께 봅니다.`,
      keywords: ['묶기', '중앙 한도', '받는 사람의 시간대', '종류별 수신 거부', '끈 비율'],
      sources: [UNSUB],
    },
  ],
};
