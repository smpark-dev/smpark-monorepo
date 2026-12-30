import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const MDN_LOOP = {
  title: 'MDN — 이벤트 루프',
  url: 'https://developer.mozilla.org/ko/docs/Web/JavaScript/Event_loop',
};
const MDN_MICRO = {
  title: 'MDN — 마이크로태스크 가이드',
  url: 'https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide',
};
const MDN_PROMISE = {
  title: 'MDN — Promise',
  url: 'https://developer.mozilla.org/ko/docs/Web/JavaScript/Reference/Global_Objects/Promise',
};
const MDN_ASYNC = {
  title: 'MDN — async function',
  url: 'https://developer.mozilla.org/ko/docs/Web/JavaScript/Reference/Statements/async_function',
};
const MDN_ALL = {
  title: 'MDN — Promise.all',
  url: 'https://developer.mozilla.org/ko/docs/Web/JavaScript/Reference/Global_Objects/Promise/all',
};
const HTML_LOOP = {
  title: 'HTML 표준 — 이벤트 루프',
  url: 'https://html.spec.whatwg.org/multipage/webappapis.html#event-loops',
};

export const eventLoopAsync: Chapter = {
  slug: 'event-loop-async',
  order: 2,
  title: '이벤트 루프와 비동기 — 요리사 한 명뿐인 주방',
  summary:
    '단일 스레드 자바스크립트가 기다리는 일을 처리하는 방법, 태스크와 마이크로태스크, Promise와 async/await',
  importance: 'core',
  goals: [
    '콜 스택, 태스크 큐, 마이크로태스크 큐로 이벤트 루프를 설명할 수 있습니다.',
    'setTimeout과 Promise가 섞인 코드의 출력 순서를 맞힐 수 있습니다.',
    'Promise와 async/await의 관계, Promise.all 계열의 차이를 말할 수 있습니다.',
  ],
  minutes: 21,
  prerequisites: '1장(스코프와 클로저), 콜백 함수를 써 본 경험',
  Note,
  deep: {
    summary: '요리사를 일부러 바쁘게 만들고, 다른 일이 얼마나 밀리는지 재 봅니다',
    minutes: 13,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'explain-event-loop',
      level: 'basic',
      frequent: true,
      must: true,
      question: '자바스크립트의 이벤트 루프를 설명해 주세요.',
      answer: `자바스크립트는 콜 스택이 하나인 단일 스레드로 코드를 실행합니다. 타이머, 네트워크 요청, 이벤트 감지처럼 기다려야 하는 작업은 자바스크립트 엔진이 아니라 브라우저의 Web API나 Node.js의 libuv가 처리하고, 작업이 끝나면 실행할 콜백을 큐에 넣습니다.

이벤트 루프는 콜 스택이 비어 있는지 계속 확인하다가, 비면 큐에서 콜백을 꺼내 콜 스택에 올려 실행합니다. 이때 마이크로태스크 큐를 먼저 모두 비우고, 브라우저라면 필요할 때 렌더링을 한 뒤, 태스크 큐에서 하나를 꺼내 실행하는 과정을 반복합니다. 그래서 단일 스레드여도 기다리는 동안 화면이 멈추지 않고 다른 코드를 실행할 수 있습니다.`,
      keywords: [
        '콜 스택 하나',
        'Web API·libuv가 대기 작업 처리',
        '완료 콜백을 큐에',
        '스택이 비면 꺼내 실행',
        '마이크로태스크 → 렌더링 → 태스크',
      ],
      followUps: ['micro-vs-macro', 'await-blocking'],
      sources: [MDN_LOOP, HTML_LOOP],
    },
    {
      id: 'micro-vs-macro',
      level: 'basic',
      frequent: true,
      question:
        '마이크로태스크와 태스크(매크로태스크)의 차이는? setTimeout 0과 Promise.then 중 무엇이 먼저 실행되나요?',
      answer: `Promise의 then·catch·finally 콜백, await 이후의 코드, queueMicrotask는 마이크로태스크 큐에 들어가고, setTimeout, setInterval, 사용자 이벤트, I/O 콜백은 태스크 큐에 들어갑니다.

이벤트 루프는 현재 실행 중인 코드가 끝나면 마이크로태스크 큐를 빌 때까지 모두 실행하고, 그다음 태스크 큐에서 하나만 꺼내 실행합니다. 그래서 같은 시점에 등록했다면 Promise.then이 setTimeout 0보다 먼저 실행됩니다. setTimeout의 지연 시간은 최소 대기 시간일 뿐이라, 0을 줘도 즉시 실행되지 않습니다.`,
      keywords: [
        '마이크로 = then·await·queueMicrotask',
        '태스크 = setTimeout·이벤트·I/O',
        '마이크로는 전부, 태스크는 하나',
        'Promise.then이 먼저',
        '지연 시간은 최소값',
      ],
      sources: [MDN_MICRO, HTML_LOOP],
    },
    {
      id: 'promise-states',
      level: 'basic',
      question: 'Promise란 무엇이고, 콜백보다 나은 점은?',
      answer: `Promise는 비동기 작업의 최종 결과를 나타내는 객체로, 대기(pending), 이행(fulfilled), 거부(rejected) 세 상태를 가지며 한 번 결정되면 바뀌지 않습니다. then으로 성공 결과를, catch로 실패를 처리합니다.

콜백만 쓰면 비동기 작업을 이어서 할 때 중첩이 깊어지는 콜백 지옥이 생기고, 단계마다 오류 처리를 따로 해야 하며, 콜백이 두 번 불리는 등의 실수도 막기 어렵습니다. Promise는 then 체인으로 순서를 평평하게 표현하고, 체인 중 어디서 난 오류든 catch 하나로 처리할 수 있으며, Promise.all 같은 조합 도구를 제공합니다.`,
      keywords: [
        'pending·fulfilled·rejected',
        '한 번만 결정',
        '콜백 지옥 해소',
        'catch 하나로 오류 처리',
        '조합(Promise.all)',
      ],
      sources: [MDN_PROMISE],
    },
    {
      id: 'await-blocking',
      level: 'practical',
      frequent: true,
      must: true,
      question: 'async/await는 어떻게 동작하나요? await는 스레드를 멈추나요?',
      answer: `async 함수는 항상 Promise를 반환하고, 함수 안에서 return한 값이 그 Promise의 결과가 되며 throw한 오류는 거부가 됩니다. await는 Promise가 결정될 때까지 해당 async 함수의 실행을 일시 중단합니다.

중단되는 것은 그 함수뿐이고 스레드가 아닙니다. await를 만나면 함수는 콜 스택에서 빠져 다른 코드가 실행되고, Promise가 결정되면 나머지 코드가 마이크로태스크로 이어서 실행됩니다. 따라서 await는 블로킹이 아니며, 오류는 일반 코드처럼 try/catch로 처리할 수 있습니다.`,
      keywords: [
        'async 함수는 Promise 반환',
        'await = 함수만 일시 중단',
        '스레드 블로킹 아님',
        '재개는 마이크로태스크',
        'try/catch',
      ],
      followUps: ['promise-all'],
      sources: [MDN_ASYNC],
    },
    {
      id: 'promise-all',
      level: 'practical',
      question:
        '여러 비동기 요청을 처리할 때 Promise.all, allSettled, race, any는 어떻게 다른가요?',
      answer: `서로 의존하지 않는 요청을 await로 하나씩 처리하면 시간이 합산되므로, 동시에 시작해 조합 함수로 기다리는 것이 좋습니다.

Promise.all은 모두 성공하면 결과 배열을 주고 하나라도 실패하면 즉시 거부됩니다. allSettled는 성공·실패와 관계없이 모두 끝날 때까지 기다려 각각의 상태와 결과를 줍니다. race는 가장 먼저 결정된 하나의 결과(성공이든 실패든)를 따르고, 타임아웃 구현에 자주 쓰입니다. any는 가장 먼저 성공한 결과를 주고 모두 실패해야 거부됩니다.`,
      keywords: [
        '순차 await = 시간 합산',
        'all = 하나 실패 시 즉시 실패',
        'allSettled = 모두 결과',
        'race = 첫 결정, 타임아웃',
        'any = 첫 성공',
      ],
      sources: [MDN_ALL, MDN_PROMISE],
    },
    {
      id: 'microtask-starvation',
      level: 'advanced',
      question: '마이크로태스크 때문에 화면이 멈출 수 있나요? 무거운 작업은 어떻게 다루나요?',
      answer: `마이크로태스크 큐는 빌 때까지 모두 실행되므로, 마이크로태스크가 계속 새 마이크로태스크를 만들면 큐가 비지 않아 렌더링과 태스크가 실행되지 못하고 화면이 멈춥니다. 반면 태스크는 한 바퀴에 하나씩 실행되어 그 사이에 렌더링과 이벤트 처리가 끼어들 수 있습니다.

무거운 동기 계산도 콜 스택을 오래 점유해 같은 문제를 일으킵니다. 작업을 잘게 나눠 setTimeout 등으로 태스크 단위로 양보하거나, 정말 무거운 계산은 Web Worker나 Node.js의 Worker Threads로 별도 스레드에서 실행합니다.`,
      keywords: [
        '마이크로태스크는 전부 실행',
        '무한 생성 → 렌더링 기아',
        '태스크로 쪼개 양보',
        'Web Worker·Worker Threads',
      ],
      sources: [MDN_MICRO, HTML_LOOP],
    },
    {
      id: 'node-loop-phases',
      level: 'advanced',
      frequent: true,
      question:
        'Node.js의 이벤트 루프는 어떤 단계로 도나요? nextTick, Promise, setTimeout, setImmediate의 순서는요?',
      answer: `크게 timers, poll, check, close 순서로 돕니다. timers에서 시간이 된 setTimeout을, poll에서 끝난 파일과 네트워크 콜백을, check에서 setImmediate를 처리합니다.

콜백 하나가 끝날 때마다 급한 큐를 비웁니다. process.nextTick 큐가 먼저이고, 그다음이 Promise의 마이크로태스크 큐입니다. 그래서 지금 코드, nextTick, Promise, 그다음 단계별 콜백 순서로 실행됩니다.

setTimeout 0과 setImmediate는 맨 바깥에서 부르면 순서가 보장되지 않습니다. 파일 읽기 같은 I/O 콜백 안에서는 poll 다음이 check라 setImmediate가 항상 먼저입니다.`,
      keywords: [
        'timers → poll → check → close',
        'nextTick → Promise',
        '콜백마다 마이크로태스크 비우기',
        'I/O 안에서는 setImmediate 먼저',
      ],
      followUps: ['explain-event-loop', 'microtask-starvation'],
      sources: [
        {
          title: 'Node.js — 이벤트 루프, 타이머, nextTick',
          url: 'https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick',
        },
        { title: 'libuv — 설계', url: 'https://docs.libuv.org/en/v1.x/design.html' },
      ],
    },
    {
      id: 'node-v8-libuv',
      level: 'practical',
      frequent: true,
      question: 'Node.js는 자바스크립트 코드를 어떻게 실행하나요? 정말 싱글 스레드인가요?',
      answer: `V8이 코드를 실행하고 libuv가 비동기 작업과 이벤트 루프를 맡습니다. V8은 코드를 파싱해 바이트코드로 바로 실행하고, 자주 불리는 함수는 JIT 컴파일러가 기계어로 바꿉니다.

자바스크립트를 실행하는 스레드는 하나입니다. 하지만 프로세스 전체가 스레드 하나는 아닙니다. 파일 읽기, dns.lookup, 일부 암호 계산은 libuv의 스레드 풀(기본 4개)이 하고, 네트워크는 epoll 같은 운영체제 기능으로 기다립니다.

그래서 기다림이 많은 일에 강하고, 무거운 계산은 그 한 스레드를 막으므로 Worker Threads나 다른 프로세스로 보냅니다.`,
      keywords: [
        'V8: 파싱 → 바이트코드 → JIT',
        'libuv: 이벤트 루프',
        'JS 실행 스레드는 하나',
        '스레드 풀 기본 4개',
        '네트워크는 epoll',
      ],
      followUps: ['node-loop-phases'],
      sources: [
        {
          title: 'Node.js — 이벤트 루프를 막지 않기',
          url: 'https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop',
        },
        {
          title: 'V8 — Ignition과 TurboFan',
          url: 'https://v8.dev/blog/launching-ignition-and-turbofan',
        },
      ],
    },
  ],
};
