import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const INTRO = {
  title: 'Apache Kafka — Introduction',
  url: 'https://kafka.apache.org/intro',
};
const DOC = {
  title: 'Apache Kafka 문서',
  url: 'https://kafka.apache.org/documentation/',
};
const SEM = {
  title: 'Confluent 문서 — Delivery Semantics',
  url: 'https://docs.confluent.io/kafka/design/delivery-semantics.html',
};
const CONS = {
  title: 'Confluent 문서 — Consumer Design',
  url: 'https://docs.confluent.io/kafka/design/consumer-design.html',
};
const REPL = {
  title: 'Confluent 문서 — Replication',
  url: 'https://docs.confluent.io/kafka/design/replication.html',
};

export const kafka: Chapter = {
  slug: 'kafka',
  order: 10,
  title: '카프카 — 도서관의 신문철',
  summary: '남기는 로그, 파티션과 순서, 컨슈머 그룹, 오프셋 커밋, 복제와 acks, 랙',
  importance: 'frequent',
  goals: [
    '카프카와 보통의 메시지 큐를 구분해 고를 수 있습니다.',
    '순서와 동시 처리가 파티션에 어떻게 달렸는지 설명할 수 있습니다.',
    '메시지를 잃거나 두 번 처리하는 자리를 짚을 수 있습니다.',
  ],
  minutes: 17,
  prerequisites: '5장(메시지 큐), 3장(동시성과 멱등성)',
  Note,
  deep: {
    summary:
      '카프카 서버 셋을 띄워 책갈피를 잘못 옮기고, 서버를 하나씩 꺼 가며 무엇이 멈추는지 봤습니다.',
    minutes: 8,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'kafka-vs-queue',
      level: 'basic',
      frequent: true,
      question: '카프카와 RabbitMQ 같은 메시지 큐는 무엇이 다른가요?',
      answer: `보통의 메시지 큐는 처리한 메시지를 지웁니다. 카프카는 보존 기간 동안 남겨 두고, 읽는 쪽이 오프셋으로 자기 자리를 기억합니다. 그래서 여러 그룹이 같은 메시지를 따로 읽고, 지난 것을 다시 읽을 수 있습니다.

할 일을 하나씩 나눠 주고, 따로 재시도하거나 우선순위를 두는 일은 보통의 큐가 쉽습니다. 많은 양의 일어난 일을 기록하고 여러 곳이 읽는다면 카프카가 맞습니다.`,
      keywords: ['남기는 로그', '오프셋', '다시 읽기', '할 일은 큐'],
      followUps: ['kafka-order'],
      sources: [INTRO, DOC],
    },
    {
      id: 'kafka-order',
      level: 'practical',
      frequent: true,
      question: '카프카는 메시지의 순서를 보장하나요?',
      answer: `파티션 하나 안에서만 보장합니다. 토픽 전체의 순서는 보장하지 않습니다. 같은 주문의 일처럼 순서가 필요한 것끼리 같은 키를 주면 같은 파티션으로 가서 차례를 지킵니다.

키가 한쪽으로 몰리면 그 파티션만 밀리므로 고르게 나뉘는 키를 고릅니다. 파티션 수를 늘리면 키가 다른 파티션으로 갈 수 있어 그때 순서가 어긋납니다. 실패한 것을 다른 토픽으로 빼도 순서는 깨집니다.`,
      keywords: ['파티션 안에서만', '키', '쏠림', '파티션 추가 주의'],
      followUps: ['consumer-scale'],
      sources: [INTRO, DOC],
    },
    {
      id: 'consumer-scale',
      level: 'practical',
      frequent: true,
      question: '컨슈머를 늘렸는데 처리량이 늘지 않습니다. 왜 그런가요?',
      answer: `한 그룹에서 파티션 하나는 한 컨슈머만 맡습니다. 파티션이 여섯이면 일곱 번째 컨슈머부터는 놉니다. 먼저 파티션 수와 컨슈머 수를 봅니다.

수가 충분하다면 한 파티션에 키가 몰렸는지, 처리하는 쪽의 데이터베이스가 병목인지, 리밸런스가 되풀이되는지 봅니다. 파티션을 늘리면 키의 순서가 어긋날 수 있으니, 한 번에 여러 건을 모아 처리하는 것부터 해 봅니다.`,
      keywords: ['파티션 수가 상한', '노는 컨슈머', '키 쏠림', '뒤쪽 병목', '묶음 처리'],
      sources: [CONS, DOC],
    },
    {
      id: 'offset-commit',
      level: 'practical',
      frequent: true,
      question: '오프셋은 언제 커밋해야 하나요?',
      answer: `처리를 마친 다음에 합니다. 처리하고 커밋하기 전에 꺼지면 다시 읽어 두 번 처리할 수 있지만 잃지는 않습니다. 먼저 커밋하면 처리하지 못한 메시지를 건너뜁니다.

그래서 최소 한 번을 고르고, 이벤트 번호를 유일하게 저장하는 식으로 두 번 와도 괜찮게 만듭니다. 받은 것을 다른 스레드로 넘기는 코드에서 자동 커밋을 쓰면 끝나지 않은 것까지 커밋될 수 있어 주의합니다.`,
      keywords: ['처리 뒤 커밋', '최소 한 번', '멱등한 처리', '자동 커밋 주의'],
      followUps: ['exactly-once'],
      sources: [SEM, CONS],
    },
    {
      id: 'exactly-once',
      level: 'advanced',
      question: '카프카의 정확히 한 번 처리는 어디까지 보장되나요?',
      answer: `카프카에서 읽고 처리해 카프카에 쓰는 범위입니다. 쓴 메시지와 읽은 자리를 한 트랜잭션으로 묶어, 실패하면 함께 없던 일이 됩니다. 읽는 쪽도 확정된 것만 읽도록 설정해야 합니다.

그 사이에 이메일을 보내거나 다른 데이터베이스에 쓰는 것은 포함되지 않습니다. 이런 곳은 이벤트 번호로 중복을 막거나, 결과와 오프셋을 같은 데이터베이스 트랜잭션에 함께 저장합니다.`,
      keywords: ['카프카 안에서', '트랜잭션', '확정된 것만 읽기', '바깥은 멱등성'],
      sources: [SEM],
    },
    {
      id: 'kafka-durability',
      level: 'advanced',
      question: '메시지를 잃지 않으려면 어떻게 설정하나요?',
      answer: `사본을 셋 두고, 보내는 쪽은 acks를 all로, 토픽은 min.insync.replicas를 2로 둡니다. 따라잡고 있는 사본이 둘보다 적으면 쓰기를 거절하므로, 성공이라고 답한 메시지는 서버 하나가 죽어도 남습니다. acks만 all이면 리더 혼자 남았을 때 한 곳에만 적고 성공할 수 있습니다.

보내는 쪽의 재시도와 중복 방지를 켜고, 읽는 쪽은 처리 뒤에 커밋합니다. 멈춘 컨슈머가 보존 기간을 넘기면 읽지 못하고 사라지므로 랙도 감시합니다.`,
      keywords: ['사본 셋', 'acks=all', 'min.insync.replicas', '재시도', '보존 기간'],
      sources: [REPL, DOC],
    },
    {
      id: 'consumer-lag',
      level: 'practical',
      question: '컨슈머 랙이 계속 늘고 있습니다. 어떻게 하겠습니까?',
      answer: `모든 파티션이 느는지 하나만 느는지 봅니다. 하나만 늘면 키가 몰렸거나 깨진 메시지 하나를 되풀이하는 것입니다. 깨진 것은 몇 번 해 본 뒤 DLQ로 빼고 넘어갑니다.

모두 늘면 들어오는 양이 늘었거나 처리가 느려진 것입니다. 최근 배포와 데이터베이스, 바깥 호출을 확인하고, 묶음으로 처리하거나 컨슈머를 파티션 수까지 늘립니다. 보존 기간까지 남은 시간을 셈하고, 모자라면 먼저 보존 기간을 늘립니다.`,
      keywords: ['전체와 하나 구분', '깨진 메시지', '느린 처리', '보존 기간 여유'],
      sources: [CONS, DOC],
    },
  ],
};
