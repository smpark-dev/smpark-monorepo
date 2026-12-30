import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const RABBIT = {
  title: 'RabbitMQ — AMQP 0-9-1 개념',
  url: 'https://www.rabbitmq.com/tutorials/amqp-concepts',
};
const KAFKA = {
  title: 'Apache Kafka 문서 — 소개',
  url: 'https://kafka.apache.org/documentation/#introduction',
};
const OUTBOX = {
  title: 'microservices.io — Transactional outbox',
  url: 'https://microservices.io/patterns/data/transactional-outbox.html',
};
const SQS_DLQ = {
  title: 'AWS SQS — Dead-letter 큐',
  url: 'https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html',
};
const SQS_ALO = {
  title: 'AWS SQS — 최소 한 번 전달',
  url: 'https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html',
};
const EIP_IDEM = {
  title: 'Enterprise Integration Patterns — Idempotent Receiver',
  url: 'https://www.enterpriseintegrationpatterns.com/patterns/messaging/IdempotentReceiver.html',
};

export const messageQueue: Chapter = {
  slug: 'message-queue',
  order: 5,
  title: '메시지 큐와 비동기 처리 — 식당의 주문표 꽂이',
  summary:
    '메시지 큐를 쓰는 이유와 대가, 작업 큐와 발행·구독, RabbitMQ와 Kafka, 전달 보장과 멱등한 소비자, DLQ, 아웃박스 패턴',
  importance: 'frequent',
  goals: [
    '메시지 큐를 쓰면 얻는 것과 잃는 것을 말할 수 있습니다.',
    'RabbitMQ와 Kafka의 차이를 설명할 수 있습니다.',
    '최소 한 번 전달에서 중복을 다루는 방법과 아웃박스 패턴을 말할 수 있습니다.',
  ],
  minutes: 15,
  prerequisites: '3장(동시성과 멱등성)',
  Note,
  deep: {
    summary:
      '꽂이에서 주문표를 맡은 요리사를 쓰러뜨려 보고, 두 번 온 메시지와 뒤바뀐 순서를 세어 봤습니다.',
    minutes: 7,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'why-mq',
      level: 'basic',
      frequent: true,
      must: true,
      question: '메시지 큐는 왜 쓰나요?',
      answer: `메시지 큐는 생산자가 처리할 작업을 메시지로 브로커에 넣고, 소비자가 이를 꺼내 처리하게 하는 비동기 통신 방식입니다. 메일 발송이나 이미지 변환처럼 오래 걸리거나 요청 응답에 꼭 포함되지 않아도 되는 일을 큐로 넘기면, 사용자 요청은 바로 응답할 수 있습니다.

또 생산자와 소비자가 직접 연결되지 않아 한쪽이 느리거나 장애가 나도 다른 쪽은 계속 동작하고, 메시지는 큐에 보관되었다가 복구 후 처리됩니다. 갑작스러운 트래픽은 큐에 쌓아 소비자가 감당할 속도로 처리하며, 쌓이면 소비자만 늘려 확장할 수 있습니다. 대신 즉시 결과를 알 수 없고, 브로커 운영과 분산 추적 비용, 메시지 중복과 순서 문제를 다뤄야 합니다.`,
      keywords: [
        '비동기 처리로 빠른 응답',
        '생산자·소비자 결합 감소',
        '장애 격리',
        '트래픽 완충',
        '소비자 수평 확장',
        '즉시 결과 없음·중복·순서·운영 비용',
      ],
      followUps: ['rabbit-vs-kafka', 'at-least-once'],
      sources: [RABBIT],
    },
    {
      id: 'rabbit-vs-kafka',
      level: 'practical',
      frequent: true,
      question: 'RabbitMQ와 Kafka의 차이는?',
      answer: `RabbitMQ는 전통적인 메시지 브로커로, 익스체인지와 바인딩 규칙에 따라 메시지를 큐로 라우팅하고 소비자가 처리 후 확인하면 메시지를 큐에서 삭제합니다. 메시지 단위 확인과 재전달, 유연한 라우팅, 우선순위 등을 지원해 작업을 여러 워커에 나눠 처리하는 작업 큐에 잘 맞습니다.

Kafka는 분산 로그 기반 플랫폼으로, 메시지를 토픽의 파티션에 순서대로 추가하고 처리 여부와 관계없이 설정한 기간 동안 보관합니다. 소비자는 자신이 읽은 위치(오프셋)를 관리하므로 여러 소비자 그룹이 같은 데이터를 독립적으로 읽고, 과거 위치부터 다시 읽어 재처리할 수 있습니다. 순서는 파티션 안에서 보장되며 처리량이 매우 커서 이벤트 스트리밍, 로그 수집, 데이터 파이프라인에 적합합니다.`,
      keywords: [
        'RabbitMQ = 큐·라우팅, 확인 후 삭제',
        '작업 분배에 적합',
        'Kafka = 파티션 로그, 기간 보관',
        '오프셋·소비자 그룹',
        '재처리 가능',
        '파티션 내 순서·대용량',
      ],
      sources: [RABBIT, KAFKA],
    },
    {
      id: 'at-least-once',
      level: 'practical',
      frequent: true,
      question: '같은 메시지가 두 번 처리되는 문제는 왜 생기고 어떻게 막나요?',
      answer: `메시지 유실을 막기 위해 소비자는 처리를 마친 뒤 확인(ack)을 보내는데, 처리 후 확인을 보내기 전에 소비자가 죽거나 네트워크가 끊기면 브로커는 처리되지 않았다고 보고 메시지를 다시 전달합니다. 그래서 대부분의 브로커는 최소 한 번 전달을 보장하며 중복이 생길 수 있습니다.

정확히 한 번 처리를 브로커만으로 보장하기는 어렵기 때문에, 소비자를 멱등하게 만드는 것이 일반적입니다. 메시지마다 고유 id를 두고 처리한 id를 데이터베이스에 유일 제약으로 기록해, 같은 id가 다시 오면 건너뜁니다. 가능하면 처리 결과 저장과 id 기록을 같은 트랜잭션으로 묶고, 연산 자체를 상태 설정처럼 반복해도 결과가 같은 형태로 설계합니다.`,
      keywords: [
        '처리 후 ack 전 장애 → 재전달',
        '최소 한 번 전달',
        '정확히 한 번은 어려움',
        '멱등한 소비자',
        '메시지 id + 유일 제약',
        '같은 트랜잭션으로 기록',
      ],
      followUps: ['outbox'],
      sources: [SQS_ALO, EIP_IDEM],
    },
    {
      id: 'dlq-retry',
      level: 'practical',
      question: '처리에 계속 실패하는 메시지는 어떻게 다루나요?',
      answer: `일시적인 오류라면 간격을 점점 늘리는 지수 백오프로 재시도합니다. 외부 API의 순간 장애나 잠금 충돌은 시간이 지나면 해결되므로 바로 연속 재시도하면 상대 시스템에 부담만 늘립니다.

형식이 잘못되었거나 코드 버그로 몇 번을 해도 실패할 메시지가 계속 재시도되면 뒤의 정상 메시지까지 처리가 막힙니다. 그래서 최대 재시도 횟수를 정해 넘으면 DLQ(Dead Letter Queue)로 옮겨 격리하고, 알림을 받아 원인을 분석해 수정한 뒤 다시 원래 큐로 넣습니다. 함께 큐에 쌓인 메시지 수와 가장 오래된 메시지의 대기 시간을 모니터링해 소비자가 처리 속도를 따라가는지 확인합니다.`,
      keywords: [
        '일시적 오류 = 지수 백오프 재시도',
        '영구 실패가 뒤를 막음',
        '최대 재시도 후 DLQ 격리',
        '알림·분석 후 재투입',
        '적체량·대기 시간 모니터링',
      ],
      sources: [SQS_DLQ],
    },
    {
      id: 'outbox',
      level: 'advanced',
      question:
        '데이터베이스 저장과 메시지 발행을 어떻게 함께 보장하나요? 아웃박스 패턴을 설명해 주세요.',
      answer: `데이터베이스와 메시지 브로커는 별개의 시스템이라 하나의 트랜잭션으로 묶을 수 없습니다. 저장 후 발행 직전에 서버가 죽으면 변경은 있는데 이벤트가 사라지고, 먼저 발행한 뒤 저장이 실패하면 존재하지 않는 변경이 이벤트로 퍼집니다.

아웃박스 패턴은 업무 데이터를 저장하는 같은 데이터베이스 트랜잭션 안에서 보낼 메시지를 outbox 테이블에 함께 기록합니다. 그러면 둘은 함께 커밋되거나 함께 롤백됩니다. 이후 별도의 릴레이 프로세스가 outbox를 주기적으로 읽거나, 데이터베이스 변경 로그를 읽는 CDC 도구가 이를 브로커로 발행하고 발행 완료를 표시합니다. 발행 중 장애가 나면 다시 발행하므로 중복이 생길 수 있어 소비자는 멱등하게 만들고, 이렇게 해서 저장된 변경은 언젠가 반드시 이벤트로 전달된다는 것을 보장합니다.`,
      keywords: [
        'DB와 브로커는 한 트랜잭션 불가',
        '저장 후 발행 실패·발행 후 저장 실패',
        '같은 트랜잭션으로 outbox 기록',
        '릴레이·CDC가 발행',
        '재발행 → 중복 → 멱등 소비자',
        '결국 전달 보장',
      ],
      sources: [OUTBOX],
    },
  ],
};
