import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const PROTO = {
  title: 'MDN — Iteration protocols',
  url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols',
};
const GUIDE = {
  title: 'MDN — Iterators and generators',
  url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Iterators_and_generators',
};
const GEN = {
  title: 'MDN — Generator',
  url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Generator',
};
const AWAIT = {
  title: 'MDN — for await...of',
  url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for-await...of',
};
const ITER = {
  title: 'MDN — Iterator',
  url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator',
};

export const iteratorGenerator: Chapter = {
  slug: 'iterator-generator',
  order: 11,
  title: '이터레이터와 제너레이터 — 이야기를 한 대목씩',
  summary: '이터러블 약속, yield로 멈추고 잇기, 지연 평가, for await, 중간에 그만두기',
  importance: 'good',
  goals: [
    'for...of와 펼치기가 어떤 약속으로 움직이는지 설명할 수 있습니다.',
    '제너레이터로 필요한 만큼만 만드는 코드를 짤 수 있습니다.',
    'async/await와 제너레이터의 관계를 말할 수 있습니다.',
  ],
  minutes: 14,
  prerequisites: '1장(스코프와 클로저), 2장(이벤트 루프와 비동기)',
  Note,
  questions: [
    {
      id: 'iterable-iterator',
      level: 'basic',
      frequent: true,
      question: '이터러블과 이터레이터의 차이는 무엇인가요?',
      answer: `이터러블은 Symbol.iterator 메서드로 이터레이터를 내줄 수 있는 것이고, 이터레이터는 next()를 부를 때마다 value와 done을 주는 것입니다. 배열은 이터러블이고, 배열에서 얻은 이터레이터가 하나씩 꺼내 줍니다. 배열은 돌 때마다 새 이터레이터를 주어 여러 번 돌 수 있습니다.

for...of, 펼치기, 구조 분해, Promise.all이 모두 이 약속을 씁니다. 평범한 객체는 이터러블이 아니어서 Object.entries로 바꿔 돕니다.`,
      keywords: ['Symbol.iterator', 'next()', 'value와 done', 'for...of', '객체는 아님'],
      followUps: ['generator-basic'],
      sources: [PROTO],
    },
    {
      id: 'generator-basic',
      level: 'basic',
      frequent: true,
      question: '제너레이터는 보통 함수와 무엇이 다른가요?',
      answer: `부르면 바로 실행되지 않고 제너레이터 객체를 줍니다. next()를 부를 때 실행되어 yield에서 값을 내보내고 멈추며, 다음 next()에 그 자리부터 이어집니다. 안의 변수도 그대로 남습니다.

next에 넘긴 값은 멈춰 있던 yield의 결과가 되어 서로 주고받을 수 있습니다. 제너레이터 객체는 이터레이터이면서 이터러블이라 for...of로 바로 돌 수 있지만, 한 번 끝나면 다시 돌 수 없습니다.`,
      keywords: ['next()로 실행', 'yield에서 멈춤', '상태 유지', '값 주고받기', '한 번만'],
      followUps: ['lazy-benefit'],
      sources: [GEN, GUIDE],
    },
    {
      id: 'lazy-benefit',
      level: 'practical',
      question: '지연 평가는 언제 도움이 되나요?',
      answer: `데이터가 크거나 끝이 없고, 앞의 몇 개만 필요할 때입니다. 배열의 filter와 map은 단계마다 전체를 돌며 새 배열을 만들지만, 제너레이터나 이터레이터의 메서드는 하나씩 끝까지 흘려보내 필요한 만큼 채우면 멈춥니다. 메모리도 적게 씁니다.

작은 배열에서는 멈췄다 잇는 비용 때문에 오히려 느릴 수 있습니다. 끝없는 이터레이터를 펼치면 멈추지 않으므로 take로 끊습니다.`,
      keywords: ['필요한 만큼', '중간 배열 없음', '작은 배열엔 불리', '무한은 take'],
      sources: [ITER, GUIDE],
    },
    {
      id: 'async-generator-use',
      level: 'practical',
      question: '여러 페이지로 나뉜 API를 끝까지 읽는 코드를 어떻게 짜겠습니까?',
      answer: `비동기 제너레이터로 페이지를 받아 항목을 하나씩 yield하고, 쓰는 쪽은 for await로 돕니다. 페이지를 넘기는 코드와 내용을 쓰는 코드가 나뉘고, 중간에 break하면 남은 페이지는 부르지 않습니다.

for await는 하나씩 기다리므로 서로 상관없는 요청을 이렇게 하면 느립니다. 그런 것은 Promise.all로 함께 보냅니다. 서버가 멈춤 없이 커서를 되풀이해 주는 경우에 대비해 최대 페이지 수도 둡니다.`,
      keywords: ['yield로 항목 내보내기', 'for await', 'break하면 멈춤', 'Promise.all과 구분'],
      sources: [AWAIT, GUIDE],
    },
    {
      id: 'generator-cleanup',
      level: 'advanced',
      question: '제너레이터를 중간까지만 돌고 멈추면 열어 둔 자원은 어떻게 되나요?',
      answer: `for...of는 break나 return, 오류로 빠져나갈 때 이터레이터의 return()을 부릅니다. 제너레이터는 멈춘 yield 자리에서 끝나면서 finally를 실행하므로, 파일이나 연결을 닫는 코드를 finally에 두면 됩니다.

next()만 손으로 부르다 그만두면 return()이 불리지 않아 닫히지 않습니다. 직접 return()을 불러야 합니다. break한 제너레이터는 이미 끝난 것이라 이어서 돌 수도 없습니다.`,
      keywords: ['return() 호출', 'finally 실행', '손으로 부를 때 주의', '이어 쓸 수 없음'],
      sources: [PROTO, GEN],
    },
    {
      id: 'generator-async-await',
      level: 'advanced',
      question: 'async/await와 제너레이터는 어떤 관계인가요?',
      answer: `둘 다 실행을 멈췄다가 그 자리부터 잇는 함수입니다. 제너레이터는 쓰는 쪽이 next()로 깨우고, async 함수는 기다리던 프로미스가 끝나면 이벤트 루프가 마이크로태스크로 깨웁니다.

제너레이터가 프로미스를 yield하고, 바깥의 함수가 끝나기를 기다려 결과를 next로 돌려주면 await처럼 움직입니다. 예전에는 async/await를 이렇게 바꿔 옛 환경에서 돌렸습니다. 멈추는 것은 함수이고 스레드는 그동안 다른 일을 합니다.`,
      keywords: ['멈췄다 잇기', '깨우는 주체', '프로미스 yield', '스레드는 안 멈춤'],
      sources: [GEN, AWAIT],
    },
  ],
};
