import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const NODE_BLOCKING = {
  title: 'Node.js — 블로킹과 논블로킹',
  url: 'https://nodejs.org/en/learn/asynchronous-work/overview-of-blocking-vs-non-blocking',
};
const NODE_LOOP = {
  title: 'Node.js — 이벤트 루프',
  url: 'https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick',
};
const EPOLL = {
  title: 'Linux man — epoll(7)',
  url: 'https://man7.org/linux/man-pages/man7/epoll.7.html',
};
const LIBUV = { title: 'libuv — 설계 개요', url: 'https://docs.libuv.org/en/v1.x/design.html' };

export const asyncIo: Chapter = {
  slug: 'async-io',
  order: 5,
  title: '동기·비동기와 I/O — 심부름꾼과 진동벨',
  summary: '블로킹과 비동기의 차이, 스레드 하나로 많은 연결을 다루는 I/O 멀티플렉싱과 이벤트 루프',
  importance: 'core',
  goals: [
    '동기·비동기와 블로킹·논블로킹의 차이를 표로 설명할 수 있습니다.',
    'I/O 멀티플렉싱(epoll)이 무엇이고 왜 빠른지 말할 수 있습니다.',
    'Node.js가 단일 스레드로 많은 요청을 처리하는 방법과 약점을 말할 수 있습니다.',
  ],
  minutes: 18,
  prerequisites: '1장(스레드)을 읽으면 더 쉽습니다',
  Note,
  deep: {
    summary:
      '기다리는 방법마다 쓰는 CPU와 메모리를 재고, Node.js가 운영체제에 실제로 하는 부탁을 엿봅니다.',
    minutes: 12,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'sync-async-blocking',
      level: 'basic',
      frequent: true,
      must: true,
      question: '동기·비동기와 블로킹·논블로킹은 어떻게 다른가요?',
      answer: `블로킹과 논블로킹은 호출된 함수가 작업이 끝날 때까지 제어권을 돌려주지 않느냐(블로킹), 끝나지 않았어도 바로 돌려주느냐(논블로킹)의 차이입니다.

동기와 비동기는 작업의 완료를 누가 챙기느냐의 차이입니다. 동기는 호출한 쪽이 결과를 직접 기다리거나 확인하고, 비동기는 작업을 맡긴 뒤 결과를 콜백·이벤트·Promise 같은 알림으로 나중에 받습니다.

그래서 두 기준은 조합될 수 있습니다. 동기 블로킹은 일반적인 함수 호출, 동기 논블로킹은 완료됐는지 반복해서 확인하는 폴링, 비동기 논블로킹은 맡기고 다른 일을 하다 알림을 받는 방식으로, 서버에서 많은 동시 요청을 처리할 때 주로 씁니다.`,
      keywords: [
        '블로킹 = 끝날 때까지 반환 안 함',
        '논블로킹 = 즉시 반환',
        '동기 = 호출자가 결과 확인',
        '비동기 = 알림으로 결과',
        '네 가지 조합',
      ],
      followUps: ['io-multiplexing', 'node-single-thread'],
      sources: [NODE_BLOCKING],
    },
    {
      id: 'node-single-thread',
      level: 'basic',
      frequent: true,
      question: 'Node.js는 스레드 하나로 어떻게 많은 요청을 처리하나요?',
      answer: `자바스크립트를 실행하는 메인 스레드는 하나지만, 네트워크나 파일 같은 I/O는 기다리지 않고 맡겨 둡니다. 네트워크 I/O는 epoll·kqueue 같은 운영체제의 I/O 멀티플렉싱으로, 운영체제가 비동기로 처리하지 못하는 파일 I/O나 일부 작업은 libuv의 내부 스레드 풀에서 처리합니다.

작업이 끝나면 이벤트 루프가 해당 콜백(await 이후 코드)을 큐에서 꺼내 메인 스레드에서 실행합니다. 대부분의 웹 요청은 DB·외부 API를 기다리는 시간이 길어서, 기다리는 동안 다른 요청을 처리할 수 있어 적은 자원으로 많은 연결을 다룹니다. 다만 CPU를 오래 쓰는 코드는 이벤트 루프를 막아 모든 요청을 지연시키므로 Worker Threads 등으로 분리해야 합니다.`,
      keywords: [
        'JS 실행 스레드는 하나',
        'I/O는 OS 멀티플렉싱·libuv 스레드 풀',
        '이벤트 루프가 콜백 실행',
        'I/O 위주 서버에 강함',
        'CPU 작업은 루프 차단 → 분리',
      ],
      sources: [NODE_LOOP, LIBUV],
    },
    {
      id: 'thread-per-request',
      level: 'basic',
      question: '요청마다 스레드를 할당하는 방식의 장단점은?',
      answer: `코드가 위에서 아래로 순서대로 실행되는 블로킹 방식이라 이해하고 디버깅하기 쉽고, CPU 작업도 여러 스레드가 나눠 처리할 수 있습니다.

하지만 스레드마다 스택 메모리가 필요하고, 대부분의 스레드가 I/O를 기다리며 놀고 있는데도 수가 늘수록 컨텍스트 스위칭 비용이 커져, 수만 개의 동시 연결을 다루기 어렵습니다. 그래서 스레드 풀로 개수를 제한해 초과 요청은 대기시키고, 최근에는 자바의 가상 스레드처럼 운영체제 스레드보다 훨씬 가벼운 스레드로 이 한계를 줄이기도 합니다.`,
      keywords: [
        '단순한 순차 코드',
        '스레드당 메모리·전환 비용',
        '많은 동시 연결에 한계',
        '스레드 풀로 제한',
        '가상 스레드',
      ],
      sources: [NODE_BLOCKING],
    },
    {
      id: 'io-multiplexing',
      level: 'practical',
      frequent: true,
      question: 'I/O 멀티플렉싱(select, epoll)이란 무엇인가요?',
      answer: `하나의 스레드가 여러 파일 디스크립터(소켓 등)를 운영체제에 등록해 두고, 그중 읽거나 쓸 준비가 된 것만 알려 달라고 기다린 뒤 준비된 것들만 처리하는 방식입니다. 기다리는 일을 운영체제가 대신 하므로 스레드 하나로 많은 연결을 다룰 수 있습니다.

select와 poll은 호출할 때마다 감시 대상 전체를 커널에 넘기고 전체를 훑어봐야 해서 연결 수에 비례해 느려집니다. epoll은 감시 대상을 커널에 한 번 등록해 두고 준비된 것만 돌려주므로, 연결이 많아도 준비된 수에 비례한 비용만 들어 대규모 연결에 적합합니다. Nginx, Redis, Node.js 등이 이 방식을 씁니다.`,
      keywords: [
        '한 스레드가 여러 fd 감시',
        '준비된 것만 처리',
        'select·poll = 매번 전체 순회',
        'epoll = 등록 후 준비된 것만',
        'Nginx·Redis·Node',
      ],
      sources: [EPOLL],
    },
    {
      id: 'event-loop-block',
      level: 'practical',
      question: 'Node.js에서 이벤트 루프가 막히는 경우와 해결 방법은?',
      answer: `메인 스레드에서 오래 걸리는 동기 작업을 하면 이벤트 루프가 다음 콜백을 처리하지 못해 모든 요청의 응답이 늦어집니다. 큰 반복 계산, 무거운 JSON 파싱, 동기 암호화·압축, readFileSync 같은 동기 I/O, 비효율적인 정규식이 흔한 원인입니다.

CPU 작업은 Worker Threads나 별도 작업 서버(큐)로 옮기고, 큰 작업은 잘게 나눠 중간에 이벤트 루프에 양보하며, 동기 API 대신 비동기 API를 씁니다. 운영 중에는 이벤트 루프 지연 지표를 모니터링해 막힘을 조기에 발견합니다.`,
      keywords: [
        '동기 CPU 작업이 루프 차단',
        '반복·JSON·암호화·동기 I/O·정규식',
        'Worker Threads·작업 큐',
        '작업 분할·비동기 API',
        '루프 지연 모니터링',
      ],
      sources: [NODE_LOOP, NODE_BLOCKING],
    },
    {
      id: 'readiness-vs-completion',
      level: 'advanced',
      question: 'epoll과 io_uring(IOCP)은 어떻게 다른가요?',
      answer: `epoll은 준비 통지 방식입니다. 운영체제는 소켓이 읽거나 쓸 준비가 됐다고만 알려 주고, 실제 읽기·쓰기는 프로그램이 별도의 시스템 콜로 직접 합니다. 일반 파일은 항상 준비된 것으로 취급되어 epoll로는 파일 I/O를 진짜 비동기로 처리하기 어렵습니다.

io_uring(리눅스)이나 IOCP(윈도우)는 완료 통지 방식입니다. 프로그램이 "이 작업을 해 달라"는 요청을 공유 큐에 넣으면 커널이 작업을 끝낸 뒤 완료 큐로 결과를 알려 줍니다. 파일 I/O도 비동기로 할 수 있고, 요청을 모아 넣어 시스템 콜 횟수와 데이터 복사를 줄일 수 있어 고성능 서버와 DB에서 점점 쓰임이 늘고 있습니다.`,
      keywords: [
        'epoll = 준비 통지, 읽기는 직접',
        '파일 I/O 비동기 어려움',
        'io_uring·IOCP = 완료 통지',
        '공유 제출·완료 큐',
        '시스템 콜 감소',
      ],
      sources: [EPOLL],
    },
  ],
};
