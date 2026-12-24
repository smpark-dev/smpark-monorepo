import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

export const jsErrorHandling: Chapter = {
  slug: 'error-handling',
  order: 9,
  title: '오류 다루기 — 곡예단의 그물',
  summary: 'Error와 cause, 예상한 실패와 버그, 비동기 오류, fetch의 함정, 에러 바운더리, 전역 수집',
  importance: 'frequent',
  goals: [
    '비동기 오류가 새어 나가는 까닭과 잡는 법을 말할 수 있습니다.',
    'fetch가 404와 500에서 실패하지 않는 것을 알고 다룰 수 있습니다.',
    '프론트엔드의 오류 처리를 층으로 나눠 설계할 수 있습니다.',
  ],
  minutes: 15,
  prerequisites: '2장(이벤트 루프와 비동기), 4장(타입스크립트)',
  Note,
  deep: {
    summary:
      '스택이 언제 찍히고 어디서 사라지는지, 놓친 거절이 언제 프로세스를 끝내는지 확인했습니다.',
    minutes: 8,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'fetch-404',
      level: 'basic',
      frequent: true,
      question: 'fetch로 요청했는데 서버가 500을 주면 catch로 들어가나요?',
      answer: `들어가지 않습니다. fetch는 응답을 아예 받지 못했을 때만 실패합니다. 네트워크가 끊겼거나 CORS에 막혔거나 취소된 경우입니다. 404나 500은 응답을 받은 것이라 성공으로 처리됩니다.

그래서 res.ok나 res.status를 직접 확인하고, 필요하면 오류를 던집니다. 확인 없이 json()을 부르면 HTML 오류 화면을 읽다가 파싱 오류가 납니다.

axios는 기본으로 2xx가 아니면 오류를 던진다는 차이가 있습니다. 보통 요청 함수를 하나 만들어 이 확인과 시간 제한을 한곳에 둡니다.`,
      keywords: [
        '응답을 못 받을 때만 실패',
        'res.ok 확인',
        'json 파싱 오류',
        'axios와의 차이',
        '공통 요청 함수',
      ],
      followUps: ['frontend-error-strategy'],
      sources: [
        {
          title: 'MDN — Fetch 사용하기',
          url: 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch',
        },
      ],
    },
    {
      id: 'async-try-catch',
      level: 'basic',
      frequent: true,
      question: 'try/catch로 비동기 오류를 잡을 수 있나요?',
      answer: `await한 것만 잡을 수 있습니다. try 블록은 안의 코드가 실행되는 동안만 유효한데, setTimeout의 콜백이나 기다리지 않은 Promise는 블록이 끝난 뒤에 실패하기 때문입니다.

try 안에서 return load()라고 쓰면 못 잡고, return await load()라고 써야 잡습니다. forEach에 async 함수를 넘기는 것도 기다리지 않으므로 for...of나 Promise.all을 씁니다.

타이머나 이벤트 콜백은 그 콜백 안에서 직접 try/catch를 해야 합니다.`,
      keywords: [
        'await한 것만',
        '블록이 끝난 뒤의 실패',
        'return await',
        'forEach의 함정',
        '콜백 안에서 직접',
      ],
      followUps: ['unhandled-rejection'],
      sources: [
        {
          title: 'MDN — try...catch',
          url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch',
        },
      ],
    },
    {
      id: 'unhandled-rejection',
      level: 'practical',
      frequent: true,
      question: 'unhandledrejection은 무엇이고, 일어나면 어떻게 되나요?',
      answer: `실패한 Promise에 처리기가 붙지 않은 것입니다. await를 빠뜨리거나 catch 없이 비동기 함수를 부르면 생깁니다.

브라우저에서는 unhandledrejection 이벤트가 나고 콘솔에 남지만 페이지는 계속 돕니다. Node.js는 15버전부터 기본으로 프로세스를 끝냅니다. 요청 하나의 실수가 서버 전체를 멈출 수 있습니다.

전역 처리기는 기록하는 용도로 쓰고, 그 자리에서 이어 가려 하지 않습니다. 린트 규칙(no-floating-promises)으로 기다리지 않은 Promise를 미리 찾는 것이 좋습니다.`,
      keywords: [
        '처리기가 없는 거절',
        '브라우저는 계속',
        'Node.js는 종료',
        '기록만',
        'no-floating-promises',
      ],
      sources: [
        {
          title: 'MDN — unhandledrejection 이벤트',
          url: 'https://developer.mozilla.org/en-US/docs/Web/API/Window/unhandledrejection_event',
        },
        {
          title: 'Node.js — --unhandled-rejections',
          url: 'https://nodejs.org/api/cli.html#--unhandled-rejectionsmode',
        },
      ],
    },
    {
      id: 'error-boundary-limits',
      level: 'practical',
      frequent: true,
      question: '에러 바운더리는 무엇을 잡고 무엇을 못 잡나요?',
      answer: `하위 컴포넌트를 그리는 도중과 useEffect 같은 생명 주기에서 난 오류를 잡아 대신 보여 줄 화면을 그립니다. 잡지 못하면 React가 화면 전체를 지우므로, 따로 고장 나도 되는 구역마다 둡니다.

이벤트 핸들러, 기다린 뒤의 비동기 코드, 타이머의 오류는 잡지 못합니다. 그리는 과정 밖에서 일어나기 때문입니다. 이런 것은 직접 잡아 상태에 넣어 보여 줍니다.

지금도 클래스 컴포넌트로 만들어야 해서 보통 react-error-boundary 같은 라이브러리를 씁니다. Next.js는 error.tsx 파일이 이 역할을 합니다.`,
      keywords: [
        '렌더링과 effect',
        '이벤트와 비동기는 못 잡음',
        '잡지 못하면 화면이 사라짐',
        '구역마다',
        'error.tsx',
      ],
      sources: [
        {
          title: 'React — 에러 바운더리',
          url: 'https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary',
        },
      ],
    },
    {
      id: 'throw-or-return',
      level: 'advanced',
      question: '오류를 던지는 것과 값으로 돌려주는 것은 어떻게 나누나요?',
      answer: `정상적인 사용에서도 일어나는 결과면 값으로 돌려주고, 일어나서는 안 되거나 여기서 할 수 있는 일이 없으면 던집니다.

재고 없음이나 카드 거절은 화면이 저마다 다르게 안내해야 하므로 성공과 실패를 구분하는 유니온 타입으로 돌려줍니다. 타입에 드러나서 호출하는 쪽이 빠뜨리지 않습니다. DB 장애나 코드의 버그는 던져서 위에서 한꺼번에 기록하고 응답합니다.

모든 것을 값으로 돌려주면 층마다 확인하는 코드가 늘어나고, 모든 것을 던지면 무엇이 날아올지 타입으로 알 수 없습니다.`,
      keywords: ['정상 흐름인가', '구분된 유니온', '타입에 드러남', '버그는 던짐', '양쪽의 대가'],
      sources: [
        {
          title: 'TypeScript — 구분된 유니온',
          url: 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html#discriminated-unions',
        },
      ],
    },
    {
      id: 'frontend-error-strategy',
      level: 'practical',
      frequent: true,
      question: '프론트엔드에서 오류 처리를 어떻게 설계하겠습니까?',
      answer: `네 층으로 나눕니다. 먼저 공통 요청 함수에서 시간 제한과 상태 코드를 확인하고 로그인 만료를 다룹니다. 다음으로 화면에서 예상한 실패를 안내하고 다시 시도할 단추를 둡니다.

그다음 에러 바운더리로 예상하지 못한 렌더링 오류가 그 구역에만 머물게 합니다. 마지막으로 전역 이벤트와 오류 수집 도구로 놓친 것을 모읍니다.

사용자에게는 지금 상태와 할 일을 말하고, 자세한 내용은 로그에 남깁니다. 오류가 사용자나 배포 버전별로 얼마나 늘었는지 보고 알림을 겁니다.`,
      keywords: [
        '공통 요청 함수',
        '예상한 실패 안내',
        '에러 바운더리',
        '전역 수집',
        '사용자 문구와 로그 분리',
      ],
      sources: [
        {
          title: 'MDN — Error',
          url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error',
        },
      ],
    },
    {
      id: 'custom-error-cause',
      level: 'advanced',
      question: '사용자 정의 오류와 cause는 언제 쓰나요?',
      answer: `받는 쪽이 종류에 따라 다르게 행동해야 할 때 Error를 상속한 클래스를 만듭니다. instanceof로 구분할 수 있고 스택도 남습니다. 문자열을 던지면 스택이 없어 원인을 찾기 어렵습니다.

아래층의 오류를 그 층의 말로 바꿔 던질 때는 cause에 원래 오류를 넣습니다. 로그에 이어서 나와 처음 원인을 잃지 않습니다.

서버와 브라우저 사이처럼 직렬화되는 경계를 넘으면 클래스 정보가 사라집니다. 그때는 instanceof 대신 약속한 오류 코드로 구분합니다.`,
      keywords: [
        '다르게 행동할 때',
        'instanceof',
        '스택',
        'cause로 연결',
        '경계를 넘으면 오류 코드',
      ],
      sources: [
        {
          title: 'MDN — Error: cause',
          url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error/cause',
        },
      ],
    },
  ],
};
