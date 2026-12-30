import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const BUBBLE = {
  title: 'MDN — Event bubbling',
  url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Event_bubbling',
};
const LISTENER = {
  title: 'MDN — addEventListener',
  url: 'https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener',
};
const STOP = {
  title: 'MDN — stopPropagation',
  url: 'https://developer.mozilla.org/en-US/docs/Web/API/Event/stopPropagation',
};
const PREVENT = {
  title: 'MDN — preventDefault',
  url: 'https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault',
};
const DEBOUNCE = {
  title: 'MDN — Debounce',
  url: 'https://developer.mozilla.org/en-US/docs/Glossary/Debounce',
};
const THROTTLE = {
  title: 'MDN — Throttle',
  url: 'https://developer.mozilla.org/en-US/docs/Glossary/Throttle',
};
const CLOSEST = {
  title: 'MDN — Element.closest',
  url: 'https://developer.mozilla.org/en-US/docs/Web/API/Element/closest',
};
const REACT = {
  title: 'React — Responding to Events',
  url: 'https://react.dev/learn/responding-to-events',
};

export const domEvents: Chapter = {
  slug: 'dom-events',
  order: 8,
  title: 'DOM 이벤트 — 아파트에 온 손님',
  summary: '캡처링과 버블링, 이벤트 위임, preventDefault와 stopPropagation, 디바운스와 스로틀',
  importance: 'frequent',
  goals: [
    '이벤트가 퍼지는 순서를 그려 가며 설명할 수 있습니다.',
    '이벤트 위임을 직접 짜고 target과 currentTarget을 가려 쓸 수 있습니다.',
    '디바운스와 스로틀을 상황에 맞게 고르고 직접 짤 수 있습니다.',
  ],
  minutes: 16,
  prerequisites: '1장(스코프와 클로저), 2장(이벤트 루프와 비동기)',
  Note,
  deep: {
    summary:
      '진짜 클릭과 코드로 낸 클릭의 순서가 다른 것을 찍고, 한글 입력과 위임의 비용을 확인했습니다.',
    minutes: 7,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'bubbling-capturing',
      level: 'basic',
      frequent: true,
      must: true,
      question: '이벤트 버블링과 캡처링은 무엇인가요?',
      answer: `요소를 누르면 이벤트가 가장 바깥에서 눌린 요소까지 내려가고(캡처링), 눌린 요소에 닿은 뒤(타깃), 다시 바깥으로 올라옵니다(버블링). addEventListener는 기본으로 올라올 때 불리고, capture를 true로 주면 내려갈 때 불립니다.

덕분에 버튼 안의 아이콘을 눌러도 버튼이 알 수 있습니다. focus처럼 버블링하지 않는 이벤트도 있어, 감싼 요소에서 받으려면 focusin을 씁니다.`,
      keywords: ['캡처링 → 타깃 → 버블링', '기본은 버블링', 'capture 옵션', 'focus는 버블링 안 함'],
      followUps: ['event-delegation', 'prevent-vs-stop'],
      sources: [BUBBLE, LISTENER],
    },
    {
      id: 'event-delegation',
      level: 'basic',
      frequent: true,
      must: true,
      question: '이벤트 위임이란 무엇이고 왜 쓰나요?',
      answer: `자식마다 함수를 붙이는 대신 부모 하나에 붙이고, 버블링으로 올라온 이벤트에서 어느 자식인지 가려 처리하는 방법입니다. 등록할 함수가 줄고, 나중에 추가된 자식도 따로 붙이지 않아도 됩니다.

어느 자식인지는 event.target에서 closest로 찾습니다. 버튼 안의 아이콘을 누르면 target이 아이콘이라, target만 견주면 놓치기 때문입니다. 함수를 붙인 부모는 currentTarget입니다.`,
      keywords: [
        '부모 하나에 등록',
        '버블링 이용',
        '나중에 생긴 자식도',
        'closest',
        'target과 currentTarget',
      ],
      followUps: ['react-events'],
      sources: [BUBBLE, CLOSEST],
    },
    {
      id: 'prevent-vs-stop',
      level: 'basic',
      question: 'preventDefault와 stopPropagation은 어떻게 다른가요?',
      answer: `preventDefault는 브라우저가 하려던 일을 막습니다. 링크 이동이나 폼 제출이 그 예이고, 이벤트는 그대로 위로 올라갑니다. stopPropagation은 이벤트가 더 퍼지는 것을 막고, 기본 동작은 그대로 일어납니다.

stopPropagation은 아껴 씁니다. 바깥을 누르면 닫히는 메뉴처럼 문서 전체에서 듣는 기능이 그 부분에서만 안 되기 때문입니다. 듣는 쪽에서 안에서 온 이벤트인지 보고 거르는 편이 낫습니다.`,
      keywords: ['기본 동작을 막음', '전파를 막음', '서로 상관없음', '바깥 클릭 감지가 깨짐'],
      sources: [PREVENT, STOP],
    },
    {
      id: 'debounce-throttle',
      level: 'practical',
      frequent: true,
      must: true,
      question: '디바운스와 스로틀의 차이는 무엇이고, 언제 쓰나요?',
      answer: `디바운스는 이벤트가 멈춘 뒤 정한 시간이 지나면 한 번 실행합니다. 마지막 값만 중요한 검색어 자동 완성이나 창 크기 바꾸기에 씁니다. 스로틀은 이벤트가 이어져도 정한 간격마다 한 번 실행합니다. 중간 모습이 필요한 스크롤 위치 표시나 끌어 옮기기에 씁니다.

디바운스는 클로저에 타이머를 기억해 두고, 불릴 때마다 앞의 타이머를 지우고 새로 거는 방식으로 짭니다. 스로틀은 마지막으로 실행한 시각을 기억해 간격이 지났을 때만 실행하고, 남은 시간 뒤의 타이머를 하나 걸어 마지막 값을 놓치지 않게 합니다. 스크롤로 요소가 보이는지 알고 싶은 것이라면 IntersectionObserver가 더 알맞습니다.`,
      keywords: [
        '멈춘 뒤 한 번',
        '간격마다 한 번',
        '검색은 디바운스',
        '스크롤은 스로틀',
        '클로저와 clearTimeout',
      ],
      followUps: ['stale-response'],
      sources: [DEBOUNCE, THROTTLE],
    },
    {
      id: 'stale-response',
      level: 'practical',
      question: '검색창에 디바운스를 넣었는데 옛 검색 결과가 보입니다. 왜 그런가요?',
      answer: `디바운스는 요청의 수를 줄일 뿐 응답의 순서를 지켜 주지 않습니다. 먼저 보낸 요청의 응답이 나중에 도착하면 옛 결과가 새 결과를 덮습니다.

새 요청을 보낼 때 AbortController로 앞의 요청을 취소하고, 취소 때문에 난 오류는 무시합니다. 취소할 수 없으면 요청에 번호를 매겨 마지막 번호의 응답만 그립니다. 한글은 조합 중에도 이벤트가 오므로 isComposing도 확인합니다.`,
      keywords: ['응답 순서', 'AbortController', '마지막 요청만 그리기', 'isComposing'],
      sources: [DEBOUNCE],
    },
    {
      id: 'react-events',
      level: 'advanced',
      question: 'React에서도 이벤트 위임을 직접 해야 하나요?',
      answer: `대개 필요 없습니다. React는 onClick을 요소마다 붙이지 않고 앱의 뿌리 요소에서 받아 컴포넌트에 나눠 줍니다.

알아 둘 차이가 있습니다. 포털로 띄운 모달의 이벤트는 화면의 위치가 아니라 컴포넌트의 부모로 올라가, 모달을 눌렀는데 그것을 띄운 카드의 onClick이 불릴 수 있습니다. window나 document에 직접 등록한 함수는 useEffect의 정리 함수에서 같은 함수로 지워야 합니다. 화살표 함수를 새로 적으면 다른 함수라 지워지지 않습니다.`,
      keywords: [
        '뿌리에서 위임',
        '포털은 컴포넌트 부모로',
        '정리 함수에서 제거',
        '같은 함수여야 지워짐',
      ],
      sources: [REACT, LISTENER],
    },
  ],
};
