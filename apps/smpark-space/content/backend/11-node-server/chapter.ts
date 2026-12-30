import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const MIDDLEWARE = {
  title: 'Express 공식 문서 — 미들웨어 사용하기',
  url: 'https://expressjs.com/en/guide/using-middleware/',
};
const ERROR_HANDLING = {
  title: 'Express 공식 문서 — 오류 처리',
  url: 'https://expressjs.com/en/guide/error-handling/',
};
const MIGRATING = {
  title: 'Express 공식 문서 — Express 5로 옮기기',
  url: 'https://expressjs.com/en/guide/migrating-5/',
};
const PERFORMANCE = {
  title: 'Express 공식 문서 — 운영 환경의 성능과 안정성',
  url: 'https://expressjs.com/en/advanced/best-practice-performance/',
};
const EVENT_LOOP = {
  title: 'Node.js 공식 문서 — 이벤트 루프를 막지 마세요',
  url: 'https://nodejs.org/learn/asynchronous-work/dont-block-the-event-loop',
};
const CLUSTER = {
  title: 'Node.js 공식 문서 — cluster',
  url: 'https://nodejs.org/api/cluster.html',
};
const WORKER = {
  title: 'Node.js 공식 문서 — worker_threads',
  url: 'https://nodejs.org/api/worker_threads.html',
};
const PROCESS = {
  title: 'Node.js 공식 문서 — process',
  url: 'https://nodejs.org/api/process.html',
};
const LIFECYCLE = {
  title: 'NestJS 공식 문서 — 요청의 생명주기',
  url: 'https://docs.nestjs.com/faq/request-lifecycle',
};
const GUARDS = {
  title: 'NestJS 공식 문서 — Guards',
  url: 'https://docs.nestjs.com/guards',
};
const INTERCEPTORS = {
  title: 'NestJS 공식 문서 — Interceptors',
  url: 'https://docs.nestjs.com/interceptors',
};
const PM2 = {
  title: 'PM2 공식 문서 — Cluster Mode',
  url: 'https://pm2.keymetrics.io/docs/usage/cluster-mode/',
};

export const nodeServer: Chapter = {
  slug: 'node-server',
  order: 11,
  title: 'Node.js 서버 — 자동 세차장의 자리들',
  summary:
    'Express 미들웨어와 오류 처리, NestJS의 가드·인터셉터·파이프, cluster와 worker_threads, PM2',
  importance: 'frequent',
  goals: [
    '미들웨어가 도는 순서와 next()를 빠뜨렸을 때 생기는 일을 설명할 수 있습니다.',
    'Express와 NestJS의 차이를 말하고, 상황에 맞게 고를 수 있습니다.',
    '스레드가 하나인 Node.js로 코어를 모두 쓰는 방법과 조심할 점을 말할 수 있습니다.',
  ],
  minutes: 15,
  prerequisites: '1장(계층형 아키텍처), 운영체제 5장(비동기 I/O)',
  Note,
  deep: {
    summary:
      'return을 빼 보고, async 오류로 서버를 꺼뜨려 보고, 무거운 계산이 다른 요청을 얼마나 늦추는지 잽니다.',
    minutes: 10,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'middleware',
      level: 'basic',
      frequent: true,
      must: true,
      question: 'Express의 미들웨어란 무엇인가요?',
      answer: `요청이 들어와 응답이 나가기까지 적은 순서대로 실행되는 함수입니다. req, res, next를 받아 요청을 읽거나 꾸미고, 응답을 보내 끝내거나 next()를 불러 다음 함수로 넘깁니다. 로깅, 본문 파싱, 로그인 확인처럼 여러 주소에 공통인 일을 한곳에 모을 때 씁니다.

순서가 중요합니다. 본문을 읽는 미들웨어보다 앞에서는 req.body가 비어 있고, 로그인 확인을 라우트 뒤에 두면 확인 없이 핸들러가 실행됩니다. 오류 처리 미들웨어는 맨 뒤에 둡니다.`,
      keywords: [
        '요청과 응답 사이의 함수',
        '적은 순서대로 실행',
        '응답하거나 next()',
        '공통 처리 모으기',
      ],
      followUps: ['next-missing', 'error-middleware', 'write-middleware'],
      sources: [MIDDLEWARE],
    },
    {
      id: 'next-missing',
      level: 'basic',
      frequent: true,
      question: '미들웨어에서 next()를 부르지 않으면 어떻게 되나요? 응답을 보낸 뒤에 부르면요?',
      answer: `응답도 보내지 않고 next()도 부르지 않으면 요청이 그 자리에서 멈춥니다. 오류도 나지 않아서 손님은 시간이 다 될 때까지 기다리고, 서버 기록에는 아무것도 남지 않을 수 있습니다.

반대로 401을 보낸 뒤 return하지 않고 next()까지 부르면 다음 핸들러가 실행됩니다. 손님은 거절당한 것으로 보지만 데이터는 바뀌었을 수 있어 더 위험합니다. "Cannot set headers after they are sent"라는 기록이 보이면 이런 길이 있는지 확인하고, 거절할 때는 return으로 함수를 끝냅니다.`,
      keywords: ['요청이 멈춤', '오류 없이 대기', '거절 뒤에는 return', '뒤의 핸들러 실행 위험'],
      followUps: ['middleware', 'error-middleware'],
      sources: [MIDDLEWARE],
    },
    {
      id: 'express-vs-nest',
      level: 'basic',
      frequent: true,
      must: true,
      question: 'Express와 NestJS의 차이는 무엇이고, 어떤 기준으로 고르나요?',
      answer: `Express는 라우팅과 미들웨어만 주는 작은 도구라 구조를 만드는 사람이 정합니다. NestJS는 그 위에서 도는 프레임워크로 모듈, 컨트롤러, 서비스라는 구조와 의존성 주입, 가드나 파이프 같은 자리를 정해 줍니다. 안에서는 Express나 Fastify를 씁니다.

주소가 적은 서버나 빠른 시제품은 배울 것이 적은 Express가 낫습니다. 여러 명이 오래 고칠 서버라면 누가 짜도 구조가 비슷하고 테스트할 때 의존성을 바꾸기 쉬운 NestJS를 고르겠습니다. 대신 데코레이터와 모듈을 익히는 시간이 들고, 작은 서버에는 코드가 많아집니다.`,
      keywords: [
        '작은 도구 vs 구조를 정한 프레임워크',
        '의존성 주입·모듈',
        '안에서는 Express·Fastify',
        '팀 크기와 수명으로 선택',
      ],
      followUps: ['nest-layers', 'middleware'],
      sources: [LIFECYCLE, MIDDLEWARE],
    },
    {
      id: 'error-middleware',
      level: 'practical',
      frequent: true,
      question: 'Express에서 오류 처리는 어떻게 하나요?',
      answer: `인자가 네 개인 오류 처리 미들웨어를 라우트보다 뒤에 하나 두고 모읍니다. Express가 인자의 개수로 알아보므로 쓰지 않더라도 next를 지우면 안 됩니다. 원인은 서버 기록에 남기고, 사용자에게는 상태 코드와 안전한 문구만 보냅니다.

이미 응답을 보내기 시작했다면 res.headersSent를 확인해 next(err)로 넘깁니다. 깨진 JSON처럼 사용자가 잘못 보낸 요청은 err.status에 400이 들어 있으므로, 모든 오류를 500으로 답하지 않고 이 값을 씁니다.`,
      keywords: [
        '인자 네 개',
        '맨 뒤에 하나',
        '자세한 내용은 기록에만',
        'headersSent 확인',
        '400과 500 구분',
      ],
      followUps: ['async-error', 'uncaught'],
      sources: [ERROR_HANDLING],
    },
    {
      id: 'async-error',
      level: 'practical',
      frequent: true,
      question: 'async 핸들러에서 난 오류는 Express가 알아서 처리하나요?',
      answer: `버전에 따라 다릅니다. Express 5는 핸들러가 돌려준 Promise가 거부되면 오류 처리 미들웨어로 넘깁니다. Express 4는 넘기지 않아 사용자는 응답을 받지 못하고, 처리되지 않은 거부가 됩니다. Node.js는 15부터 이런 거부가 나면 기본으로 프로세스를 끄므로 요청 하나가 서버 전체를 내릴 수 있습니다.

Express 4라면 try로 잡아 next(err)를 부르거나, 핸들러를 감싸 catch(next)를 붙여 주는 함수를 만들어 모든 라우트에 씁니다. setTimeout처럼 기다리지 않고 따로 돌린 일의 오류는 5에서도 넘어가지 않습니다.`,
      keywords: [
        'Express 5는 자동 전달',
        'Express 4는 next(err) 필요',
        '처리되지 않은 거부 → 종료',
        '감싸는 함수',
      ],
      followUps: ['uncaught', 'error-middleware'],
      sources: [MIGRATING, ERROR_HANDLING, PROCESS],
    },
    {
      id: 'nest-layers',
      level: 'practical',
      frequent: true,
      question: 'NestJS의 미들웨어, 가드, 인터셉터, 파이프는 어떻게 다르고 어떤 순서로 도나요?',
      answer: `미들웨어, 가드, 인터셉터의 앞부분, 파이프, 컨트롤러, 인터셉터의 뒷부분 순서입니다. 도중에 난 예외는 예외 필터가 응답으로 바꿉니다.

가드는 들어와도 되는지 정하고, 파이프는 값을 검사하고 변환하며, 인터셉터는 실행의 앞뒤를 감싸 시간을 재거나 응답 모양을 바꿉니다. 미들웨어는 어느 메서드가 실행될지 모르지만 가드는 알기 때문에, 메서드에 적어 둔 역할을 읽는 권한 확인은 가드에 둡니다. 가드가 막으면 인터셉터는 시작하지 않으므로, 거절된 요청까지 기록하려면 미들웨어에서 합니다.`,
      keywords: [
        '가드 → 인터셉터 → 파이프 → 컨트롤러',
        '가드는 실행될 메서드를 안다',
        '파이프는 검사·변환',
        '예외 필터',
      ],
      followUps: ['express-vs-nest'],
      sources: [LIFECYCLE, GUARDS, INTERCEPTORS],
    },
    {
      id: 'single-thread-cpu',
      level: 'practical',
      frequent: true,
      must: true,
      question: 'Node.js는 싱글 스레드인데, 멀티 코어 CPU를 어떻게 활용하나요?',
      answer: `자바스크립트를 실행하는 스레드가 하나라서 프로세스를 하나만 띄우면 자바스크립트는 코어 하나만 씁니다. 요청이 많은 것이 문제라면 cluster나 PM2, 또는 컨테이너 여러 개로 프로세스를 늘려 나눠 받습니다. 계산 하나가 무거운 것이 문제라면 worker_threads로 다른 스레드에 맡겨 이벤트 루프를 비워 둡니다.

프로세스끼리는 메모리를 나누지 않으므로 세션, 요청 횟수, 캐시는 Redis 같은 바깥에 둡니다. DB를 기다리는 일이 대부분이라면 코어보다 DB가 먼저 한계에 닿을 수 있으니, 이벤트 루프 지연과 코어별 사용률을 재고 늘립니다.`,
      keywords: [
        '요청이 많다 → 프로세스 늘리기',
        '계산이 무겁다 → worker_threads',
        '메모리를 나누지 않음',
        '먼저 재기',
      ],
      followUps: ['cluster-session', 'pm2-container', 'node-fit'],
      sources: [CLUSTER, WORKER, EVENT_LOOP],
    },
    {
      id: 'cluster-session',
      level: 'practical',
      question: '서버를 cluster로 늘렸더니 로그인이 가끔 풀립니다. 왜 그런가요?',
      answer: `세션을 프로세스의 메모리에 두었기 때문입니다. 1번 프로세스에서 로그인했는데 다음 요청이 3번으로 가면 그 메모리에는 세션이 없습니다. 어느 프로세스로 가느냐에 따라 달라지므로 가끔만 풀리고, 프로세스가 하나인 개발 환경에서는 다시 나타나지 않습니다.

세션을 Redis나 DB처럼 모두가 보는 곳에 둡니다. 같은 사용자를 늘 같은 프로세스로 보내는 방법도 있지만, 그 프로세스가 꺼지면 세션도 사라집니다. 요청 횟수 제한과 메모리 캐시, 실시간 연결 목록도 같은 문제가 있는지 함께 봅니다.`,
      keywords: ['프로세스마다 다른 메모리', '세션은 Redis·DB', '개발에서는 재현 안 됨'],
      followUps: ['single-thread-cpu'],
      sources: [CLUSTER, PERFORMANCE],
    },
    {
      id: 'pm2-container',
      level: 'practical',
      question: 'PM2는 무엇이고, Docker나 쿠버네티스에서도 써야 하나요?',
      answer: `Node.js에서 많이 쓰는 프로세스 매니저입니다. 죽은 프로세스를 다시 띄우고, 코어 수만큼 늘리고, 하나씩 바꿔 가며 멈추지 않고 새 버전으로 옮깁니다. 서버 한 대에 직접 올릴 때 유용합니다.

쿠버네티스는 재시작과 개수 조절, 순차 배포를 이미 하므로 컨테이너 하나에 프로세스 하나를 두는 구성이 흔합니다. 안에서 PM2가 계속 되살리면 바깥에서는 앱이 되풀이해 죽는 것을 알아채기 어렵습니다. 쿠버네티스 없이 Docker만 쓴다면 재시작 정책으로 되살리고, 한 대의 코어를 다 쓰려는 뜻이 있을 때 PM2나 cluster를 고려합니다.`,
      keywords: [
        '재시작·개수·무중단 교체',
        '컨테이너당 프로세스 하나',
        '역할이 겹침',
        '한 대라면 유용',
      ],
      followUps: ['uncaught', 'single-thread-cpu'],
      sources: [PM2, PERFORMANCE],
    },
    {
      id: 'uncaught',
      level: 'advanced',
      question: 'uncaughtException을 받아서 서버를 계속 돌리면 안 되나요?',
      answer: `권하지 않습니다. 어디까지 실행되다 멈췄는지 알 수 없어서, 빌린 DB 연결이 돌아오지 않았거나 메모리의 값이 반쯤 바뀐 채일 수 있습니다. Node.js 문서도 자원을 정리한 뒤 끄는 용도로 쓰라고 안내합니다.

기록을 남기고, 새 요청을 받지 않게 한 뒤 하던 일을 짧은 제한 시간 안에 마치고 끕니다. 그러면 PM2나 쿠버네티스가 새 프로세스를 띄웁니다. 예상할 수 있는 실패는 여기까지 오기 전에 각 자리에서 처리하고, 프로세스를 둘 이상 두어 하나가 꺼져도 서비스가 이어지게 합니다.`,
      keywords: ['상태를 믿을 수 없음', '기록 → 정리 → 종료', '바깥에서 재시작', '둘 이상 띄우기'],
      followUps: ['pm2-container', 'async-error'],
      sources: [PROCESS],
    },
    {
      id: 'write-middleware',
      level: 'advanced',
      question: '미들웨어를 차례로 실행하는 함수를 직접 만든다면 어떻게 하겠습니까?',
      answer: `함수 목록과 지금 몇 번째인지를 기억하는 변수를 두고, 다음 함수를 꺼내 부르는 next를 만듭니다. 각 함수에 req, res, next를 넘기면 그 함수가 next를 부를 때만 다음으로 갑니다. 번호는 클로저가 기억합니다.

next에 오류가 들어오면 인자가 네 개인 함수를 만날 때까지 보통 함수를 건너뜁니다. 함수의 인자 개수는 length로 압니다. 실제로 쓰려면 함수 안에서 던진 오류와 거부된 Promise를 잡아 next로 넘기고, 목록이 끝났을 때 404로 답하고, 한 함수가 next를 두 번 부르는 경우도 막습니다.`,
      keywords: [
        '클로저로 순서 기억',
        'next = 다음 함수 호출',
        'fn.length로 구분',
        '던진 오류도 next로',
      ],
      followUps: ['middleware', 'error-middleware'],
      sources: [MIDDLEWARE, ERROR_HANDLING],
    },
    {
      id: 'node-fit',
      level: 'advanced',
      frequent: true,
      question: 'Node.js가 잘 맞는 서버와 맞지 않는 서버는 어떤 것인가요?',
      answer: `DB나 다른 서버의 답을 기다리는 일이 많은 서버에 잘 맞습니다. 기다리는 동안 다른 요청을 받을 수 있어 적은 스레드로 많은 연결을 다룹니다. API 서버, 실시간 채팅, 화면 앞단의 중간 서버가 그렇고, 프론트엔드와 언어와 타입을 함께 쓸 수도 있습니다.

영상 변환이나 큰 계산처럼 CPU를 오래 쓰는 일이 중심이면 맞지 않습니다. 계산하는 동안 이벤트 루프가 막혀 상관없는 요청까지 기다립니다. 일부라면 worker_threads나 작업 큐로 떼어 내고, 대부분이라면 Go나 Java 같은 다른 언어를 고르겠습니다.`,
      keywords: [
        '기다림이 많은 일에 적합',
        '적은 스레드로 많은 연결',
        'CPU 작업은 루프를 막음',
        '워커·큐로 분리',
      ],
      followUps: ['single-thread-cpu'],
      sources: [EVENT_LOOP, WORKER],
    },
  ],
};
