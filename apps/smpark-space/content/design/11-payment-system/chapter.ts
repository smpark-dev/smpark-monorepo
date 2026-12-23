import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const IDEM = {
  title: 'Stripe — Designing robust and predictable APIs with idempotency',
  url: 'https://stripe.com/blog/idempotency',
};
const IDEMAPI = {
  title: 'Stripe 문서 — Idempotent requests',
  url: 'https://docs.stripe.com/api/idempotent_requests',
};
const HOOK = {
  title: 'Stripe 문서 — Webhooks',
  url: 'https://docs.stripe.com/webhooks',
};
const TOSS = {
  title: '토스페이먼츠 개발자센터 — 시작하기',
  url: 'https://docs.tosspayments.com/guides/v2/get-started',
};
const SAGA = {
  title: 'microservices.io — Saga',
  url: 'https://microservices.io/patterns/data/saga.html',
};
const COMP = {
  title: 'Microsoft — Compensating Transaction 패턴',
  url: 'https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction',
};
const LEDGER = {
  title: 'Martin Fowler — Accounting Patterns',
  url: 'https://martinfowler.com/eaaDev/AccountingNarrative.html',
};
const PCI = {
  title: 'PCI Security Standards Council',
  url: 'https://www.pcisecuritystandards.org/',
};

export const paymentSystem: Chapter = {
  slug: 'payment-system',
  order: 11,
  title: '결제 시스템 설계 — 멀리 돈을 부치는 가게',
  summary: '먼저 적고 부르기, 금액 확인, 상태 기계, 결과를 모를 때, 웹훅, 대사, 원장',
  importance: 'frequent',
  goals: [
    '결제 한 건이 거치는 단계를 순서대로 설명할 수 있습니다.',
    '답이 안 올 때 두 번 결제하지 않고 확정하는 방법을 말할 수 있습니다.',
    '코드가 틀렸을 때도 알아채는 장치를 설계할 수 있습니다.',
  ],
  minutes: 17,
  prerequisites: '백엔드 3장(동시성과 멱등성), 6장(모놀리식과 MSA), 7장(장애에 버티는 서버)',
  Note,
  deep: {
    summary:
      '5만 원짜리에서 10만 원이 환불되게 해 보고, 어디서 죽어야 돈의 흔적이 남는지 천 번 시험했습니다.',
    minutes: 6,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'payment-overview',
      level: 'practical',
      frequent: true,
      question: '쇼핑몰의 결제 시스템을 설계해 보세요.',
      answer: `카드 정보는 결제 대행사의 결제창에서 받게 하고 우리는 결제 번호만 다룹니다. 서버가 금액을 셈해 주문을 먼저 저장하고, 손님이 인증하고 돌아오면 금액을 다시 견준 뒤, 상태를 승인 중으로 적고 승인을 요청합니다.

답을 못 받으면 실패가 아니라 확인 필요로 두고 조회로 확정합니다. 웹훅으로도 결과를 받고, 날마다 대행사 기록과 맞춰 봅니다. 상태는 정해진 길로만 바꾸고 멱등성 키로 중복을 막습니다.`,
      keywords: ['카드 정보는 맡기기', '서버가 금액 결정', '먼저 저장', '모름을 확정', '대사'],
      followUps: ['amount-tampering', 'payment-timeout'],
      sources: [TOSS, PCI, IDEM],
    },
    {
      id: 'amount-tampering',
      level: 'basic',
      frequent: true,
      question: '결제 금액은 왜 서버에서 다시 확인해야 하나요?',
      answer: `브라우저를 거친 값은 손님이 고칠 수 있기 때문입니다. 화면에서 보낸 금액을 그대로 믿으면 5만 원짜리를 100원에 살 수 있습니다.

주문을 만들 때 서버가 상품 가격과 할인으로 금액을 셈해 저장합니다. 승인을 요청하기 전에 결제창에서 돌아온 금액, 통화, 주문 번호가 저장한 것과 같은지 견주고, 다르면 승인하지 않고 기록을 남깁니다.`,
      keywords: ['브라우저 값은 못 믿음', '서버가 계산', '승인 전 비교', '주문 번호까지'],
      sources: [TOSS],
    },
    {
      id: 'payment-timeout',
      level: 'practical',
      frequent: true,
      question: '승인 요청을 보냈는데 시간 초과가 났습니다. 어떻게 하나요?',
      answer: `실패로 적지 않습니다. 돈이 이미 나갔을 수 있기 때문입니다. 확인 필요 상태로 두고 결제 대행사에 주문 번호로 조회해 확정합니다. 없다고 나와도 처리되는 중일 수 있어 간격을 두고 다시 묻습니다.

다시 승인을 요청할 때는 같은 멱등성 키를 써서 두 번 나가지 않게 합니다. 손님에게는 확인하고 있다고 보여 줘 다시 결제하지 않게 하고, 정한 시간이 지나도 모르면 사람에게 알립니다.`,
      keywords: ['모름으로 저장', '조회', '같은 키로 재요청', '손님 안내', '알림'],
      followUps: ['webhook-handling'],
      sources: [IDEM, IDEMAPI],
    },
    {
      id: 'webhook-handling',
      level: 'practical',
      frequent: true,
      question: '결제 웹훅을 받을 때 무엇을 조심해야 하나요?',
      answer: `주소를 아는 누구나 보낼 수 있으므로 서명을 확인하거나, 내용을 믿지 않고 대행사에 조회합니다. 같은 알림이 여러 번 올 수 있으니 알림 번호를 유일하게 저장해 본 것은 넘깁니다. 순서도 바뀔 수 있어 지금 상태에서 갈 수 있는 변화만 받아들입니다.

처리가 길면 저장만 하고 바로 200을 돌려준 뒤 뒤에서 처리합니다. 늦게 답하면 상대가 실패로 보고 다시 보냅니다. 웹훅을 못 받은 것은 조회와 대사로 채웁니다.`,
      keywords: ['서명 확인', '중복', '순서', '빠른 200', '빠진 것 보충'],
      sources: [HOOK],
    },
    {
      id: 'payment-state',
      level: 'basic',
      question: '결제 상태는 어떻게 관리하나요?',
      answer: `결제 대기, 승인 중, 확인 필요, 결제 완료, 실패, 취소처럼 상태를 정하고 갈 수 있는 길을 표로 정합니다. 바꿀 때는 지금 상태를 조건으로 붙인 UPDATE를 쓰고, 바뀐 행이 없으면 다른 요청이 먼저 처리한 것으로 봅니다.

이렇게 하면 단추를 두 번 눌러도 한 번만 승인 단계로 갑니다. 상태가 바뀐 기록은 언제, 무엇 때문에 바뀌었는지와 함께 따로 쌓아 문의와 사고 때 되짚습니다.`,
      keywords: ['상태와 전이', '조건부 UPDATE', '중복 클릭', '변경 이력'],
      sources: [IDEM, TOSS],
    },
    {
      id: 'reconciliation-why',
      level: 'advanced',
      question: '대사는 왜 하고, 어떻게 처리하나요?',
      answer: `멱등성과 재시도를 갖춰도 버그나 놓친 알림으로 어긋날 수 있어, 우리 기록과 대행사의 기록을 날마다 한 줄씩 견줍니다. 저쪽에만 있으면 손님 돈만 나간 것이라 가장 급하고, 우리에게만 있으면 배송을 멈추고 확인합니다. 금액이 다르면 부분 취소가 빠졌는지 봅니다.

자정 무렵의 건은 날짜가 어긋날 수 있어 앞뒤 날을 함께 봅니다. 바로잡을 때는 옛 기록을 고치지 않고 바로잡은 기록을 더하고, 어긋난 수가 늘면 알림을 보냅니다.`,
      keywords: ['마지막 그물', '양쪽에만 있는 건', '날짜 경계', '기록 더하기'],
      followUps: ['ledger-why'],
      sources: [LEDGER, HOOK],
    },
    {
      id: 'payment-stock-mismatch',
      level: 'advanced',
      question: '결제는 성공했는데 재고가 없다면 어떻게 하나요?',
      answer: `바깥 결제와 우리 재고는 한 트랜잭션으로 묶을 수 없습니다. 먼저 재고를 잠깐 떼어 두고 결제를 받아 이런 일을 줄입니다. 그래도 생기면 결제를 취소하는 보상을 합니다.

취소도 실패할 수 있으므로 취소해야 한다는 사실을 먼저 저장하고 될 때까지 다시 합니다. 취소에도 멱등성 키를 붙입니다. 승인과 매입을 나눌 수 있으면 재고를 확정한 뒤 매입해 되돌릴 일을 줄입니다.`,
      keywords: ['재고 먼저 확보', '보상 취소', '취소 재시도', '승인과 매입 분리'],
      sources: [SAGA, COMP],
    },
    {
      id: 'ledger-why',
      level: 'advanced',
      question: '포인트 잔액을 숫자 하나로 관리하면 무엇이 문제인가요?',
      answer: `지금 값만 있고 어떻게 그 값이 됐는지 알 수 없습니다. 어긋났을 때 까닭을 찾지 못하고, 동시에 바꾸면 하나가 사라질 수도 있습니다.

움직임을 한 줄씩 쌓는 원장을 둡니다. 한 거래에서 나간 곳과 들어온 곳을 함께 적어 합이 0이 되게 하면 틀린 것이 바로 드러납니다. 줄은 고치지 않고 거꾸로 된 줄로 바로잡습니다. 빨리 읽기 위한 잔액은 따로 두되 원장에서 다시 만들 수 있게 합니다.`,
      keywords: ['이력이 없음', '원장', '합이 0', '반대 줄로 정정', '잔액은 파생값'],
      sources: [LEDGER],
    },
  ],
};
