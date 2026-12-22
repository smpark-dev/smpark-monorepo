import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const API = {
  title: 'MDN — Service Worker API',
  url: 'https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API',
};
const USE = {
  title: 'MDN — Using Service Workers',
  url: 'https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers',
};
const LIFE = {
  title: 'web.dev — The service worker lifecycle',
  url: 'https://web.dev/articles/service-worker-lifecycle',
};
const COOK = {
  title: 'web.dev — The offline cookbook',
  url: 'https://web.dev/articles/offline-cookbook',
};
const PWA = {
  title: 'MDN — Progressive web apps',
  url: 'https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps',
};
const SYNC = {
  title: 'MDN — Background Synchronization API',
  url: 'https://developer.mozilla.org/en-US/docs/Web/API/Background_Synchronization_API',
};

export const serviceWorker: Chapter = {
  slug: 'service-worker',
  order: 9,
  title: '서비스 워커 — 산장의 창고지기',
  summary: '요청 가로채기, 오프라인 화면, 캐시 전략 네 가지, 새 버전이 기다리는 까닭, 거두는 법',
  importance: 'good',
  goals: [
    '서비스 워커가 HTTP 캐시와 무엇이 다른지 설명할 수 있습니다.',
    '자료마다 알맞은 캐시 전략을 고를 수 있습니다.',
    '새 버전이 바로 반영되지 않는 까닭과 안전하게 바꾸는 방법을 말할 수 있습니다.',
  ],
  minutes: 15,
  prerequisites: '5장(웹 성능), 네트워크 9장(캐시, 프록시, 로드 밸런서)',
  Note,
  questions: [
    {
      id: 'sw-what',
      level: 'basic',
      frequent: true,
      question: '서비스 워커는 무엇이고 HTTP 캐시와 무엇이 다른가요?',
      answer: `화면과 따로 돌면서 그 사이트의 네트워크 요청을 가로채는 스크립트입니다. HTTP 캐시는 헤더에 적힌 규칙대로 브라우저가 알아서 하지만, 서비스 워커는 코드로 정합니다. 연결이 없을 때 대신 보여 줄 화면을 내주거나, 탭이 닫혀 있어도 푸시 알림을 받을 수 있습니다.

화면은 만질 수 없고 HTTPS에서만 됩니다. 할 일이 없으면 꺼지므로 변수에 상태를 두지 않습니다. 첫 방문에서는 설치만 하고 다음부터 요청을 맡습니다.`,
      keywords: ['요청 가로채기', '코드로 정하기', '오프라인과 푸시', 'HTTPS', '다음 방문부터'],
      followUps: ['cache-strategy'],
      sources: [API, USE],
    },
    {
      id: 'cache-strategy',
      level: 'practical',
      frequent: true,
      question: '캐시 전략에는 어떤 것이 있고 어떻게 고르나요?',
      answer: `이름에 해시가 붙은 파일처럼 바뀌지 않는 것은 캐시 우선으로 빠르게 줍니다. HTML처럼 새것이 중요한 것은 네트워크 우선으로 하고, 안 되면 캐시를 줍니다. 조금 낡아도 되는 목록이나 사진은 캐시를 먼저 주고 뒤에서 새로 받아 둡니다.

결제와 재고, 로그인은 캐시하지 않습니다. 네트워크 우선에는 시간 제한을 두어 아주 느린 연결에서 오래 기다리지 않게 합니다.`,
      keywords: ['캐시 우선', '네트워크 우선', 'stale-while-revalidate', '캐시 안 함', '시간 제한'],
      followUps: ['stale-html'],
      sources: [COOK],
    },
    {
      id: 'stale-html',
      level: 'practical',
      question: '배포했는데 일부 사용자에게 계속 옛 화면이 보입니다. 왜 그럴까요?',
      answer: `서비스 워커가 HTML을 캐시 우선으로 주고 있을 수 있습니다. 옛 HTML이 옛 JS를 부르니 새 배포가 닿지 않습니다. 새 서비스 워커가 있어도 열린 탭 때문에 대기 중일 수 있습니다.

HTML을 네트워크 우선으로 바꾸고, sw.js는 오래 캐시되지 않게 합니다. 급하면 같은 주소에 캐시를 지우고 스스로 등록을 해제하는 워커를 올립니다. HTTP 캐시나 CDN이 옛 HTML을 주고 있지는 않은지도 함께 확인합니다.`,
      keywords: ['HTML 캐시 우선', '대기 중', 'sw.js 캐시 금지', '물러나는 워커'],
      sources: [LIFE, COOK],
    },
    {
      id: 'sw-update',
      level: 'practical',
      question: '새 서비스 워커는 왜 새로 고침해도 바로 적용되지 않나요?',
      answer: `옛 버전이 맡은 화면이 하나라도 남아 있으면 새 버전은 대기합니다. 옛 화면이 쓸 파일을 새 버전이 치워 버리지 않게 하려는 것입니다. 새로 고침은 새 화면을 받은 뒤 옛 화면을 떠나므로 빈 순간이 없어 그대로 대기합니다. 탭을 모두 닫거나 다른 곳으로 떠나야 바뀝니다.

바로 바꾸려면 skipWaiting을 쓰지만, 열린 옛 화면이 깨질 수 있습니다. 새 버전이 있다고 알려 주고 사용자가 누르면 바꾼 뒤 화면을 새로 고치는 방법이 안전합니다.`,
      keywords: ['대기 상태', '탭이 모두 떠나야', 'skipWaiting의 위험', '사용자에게 묻기'],
      sources: [LIFE],
    },
    {
      id: 'offline-write',
      level: 'advanced',
      question: '오프라인에서 작성한 글을 나중에 보내려면 어떻게 설계하나요?',
      answer: `보낼 것을 IndexedDB에 저장하고 화면에는 보내는 중이라고 표시합니다. 연결되면 차례로 보냅니다. 백그라운드 동기화를 지원하면 쓰고, 아니면 화면을 열거나 연결 이벤트가 올 때 보냅니다. 연결됐다는 신호가 와도 실제로는 안 될 수 있어 실패하면 다시 남깁니다.

답을 못 받아 두 번 보낼 수 있으니 저장할 때 만든 번호를 멱등성 키로 씁니다. 다른 기기에서 먼저 바뀌었으면 버전을 견줘 사용자에게 고르게 하거나 합치는 규칙을 둡니다.`,
      keywords: ['IndexedDB', '동기화 지원 확인', '멱등성 키', '충돌 처리'],
      sources: [SYNC, PWA],
    },
    {
      id: 'sw-security',
      level: 'advanced',
      question: '서비스 워커를 쓸 때 보안에서 조심할 점은 무엇인가요?',
      answer: `모든 요청을 가로채므로 HTTPS에서만 등록됩니다. 사용자가 올린 파일을 같은 주소에서 스크립트로 내주면 서비스 워커로 등록될 위험이 있어, 올린 파일은 다른 도메인에서 줍니다. XSS가 있으면 피해가 오래 남을 수 있습니다.

로그인한 사람의 응답을 캐시에 넣으면 로그아웃해도 남습니다. 개인 정보는 넣지 않거나 로그아웃할 때 지웁니다. 사용자가 바뀌었을 때 앞사람의 캐시가 보이지 않는지 시험합니다.`,
      keywords: ['HTTPS만', '업로드 파일 분리', '개인 정보 캐시', '로그아웃 때 삭제'],
      sources: [API, USE],
    },
  ],
};
