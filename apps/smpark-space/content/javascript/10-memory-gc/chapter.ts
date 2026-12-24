import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const MDN_MEMORY = {
  title: 'MDN — 메모리 관리',
  url: 'https://developer.mozilla.org/ko/docs/Web/JavaScript/Memory_management',
};
const MDN_WEAKMAP = {
  title: 'MDN — WeakMap',
  url: 'https://developer.mozilla.org/ko/docs/Web/JavaScript/Reference/Global_Objects/WeakMap',
};
const V8_GC = {
  title: 'V8 블로그 — Trash talk: the Orinoco garbage collector',
  url: 'https://v8.dev/blog/trash-talk',
};
const CHROME_MEMORY = {
  title: 'Chrome DevTools — 메모리 문제 해결',
  url: 'https://developer.chrome.com/docs/devtools/memory-problems',
};

export const memoryGc: Chapter = {
  slug: 'memory-gc',
  order: 10,
  title: '메모리와 가비지 컬렉션 — 끈이 묶인 풍선',
  summary:
    '스택과 힙, 도달 가능성으로 동작하는 가비지 컬렉션, 흔한 메모리 누수와 찾는 방법, WeakMap',
  importance: 'good',
  goals: [
    '가비지 컬렉션이 무엇을 기준으로 메모리를 비우는지 설명할 수 있습니다.',
    '흔한 메모리 누수 원인과 해결 방법을 말할 수 있습니다.',
    '힙 스냅샷으로 누수를 찾는 과정을 설명할 수 있습니다.',
  ],
  minutes: 11,
  prerequisites: '1장(클로저), 3장(값과 참조)',
  Note,
  questions: [
    {
      id: 'how-gc-works',
      level: 'basic',
      frequent: true,
      question: '자바스크립트의 가비지 컬렉션은 어떻게 동작하나요?',
      answer: `자바스크립트 엔진은 더 이상 필요 없는 메모리를 자동으로 해제하며, 그 기준은 도달 가능성입니다. 전역 객체, 현재 실행 중인 함수의 지역 변수와 매개변수 같은 루트에서 시작해 참조를 따라갈 수 있는 객체는 살아 있다고 보고, 닿을 수 없는 객체는 해제 대상으로 봅니다.

대표적인 알고리즘이 mark-and-sweep으로, 루트에서 도달 가능한 객체에 표시한 뒤 표시되지 않은 객체를 정리합니다. 서로만 참조하는 순환 참조도 루트에서 닿지 않으면 정리되어, 참조 횟수 방식의 한계를 해결합니다. V8은 금방 사라지는 객체가 많다는 점을 이용해 새 세대와 오래된 세대로 나눠 관리하는 세대별 GC를 씁니다.`,
      keywords: [
        '자동 메모리 관리',
        '도달 가능성 기준',
        '루트(전역·실행 중 변수)',
        'mark-and-sweep',
        '순환 참조도 정리',
        '세대별 GC',
      ],
      followUps: ['memory-leak-causes'],
      sources: [MDN_MEMORY, V8_GC],
    },
    {
      id: 'memory-leak-causes',
      level: 'practical',
      frequent: true,
      question: '자바스크립트에서 메모리 누수가 생기는 흔한 원인은?',
      answer: `메모리 누수는 더 이상 쓰지 않는 객체가 여전히 어딘가에서 참조되어 가비지 컬렉터가 해제하지 못하는 상황입니다.

흔한 원인은 window나 document에 등록하고 제거하지 않은 이벤트 리스너, clearInterval하지 않은 타이머, 넣기만 하고 비우지 않는 캐시용 Map이나 배열, 화면에서 제거한 DOM 노드를 변수에 계속 보관하는 경우, 선언 없이 대입해 생긴 전역 변수입니다. 이들이 클로저로 큰 데이터를 붙잡으면 문제가 커집니다. React에서는 useEffect의 정리 함수에서 구독과 리스너, 타이머를 해제하고, 캐시에는 크기 제한이나 만료를 두며, 객체에 딸린 데이터는 WeakMap에 저장해 예방합니다.`,
      keywords: [
        '참조가 남아 해제 불가',
        '리스너·타이머 미해제',
        '무한 캐시',
        '분리된 DOM 참조',
        '의도치 않은 전역',
        'useEffect 정리·WeakMap',
      ],
      followUps: ['find-leak'],
      sources: [MDN_MEMORY, CHROME_MEMORY],
    },
    {
      id: 'map-vs-weakmap',
      level: 'practical',
      question: 'Map과 WeakMap의 차이는?',
      answer: `Map은 어떤 값이든 키로 쓸 수 있고 키를 강하게 참조하므로, 키 객체를 다른 곳에서 모두 버려도 Map에 남아 있는 한 해제되지 않습니다. 순회와 size 확인이 가능합니다.

WeakMap은 객체(또는 등록되지 않은 심볼)만 키로 쓸 수 있고 키를 약하게 참조합니다. 키 객체가 다른 곳에서 도달 불가능해지면 그 항목은 가비지 컬렉션 대상이 되어 함께 사라집니다. 언제 사라질지 알 수 없으므로 순회나 크기 확인은 지원하지 않습니다. DOM 노드나 객체에 부가 정보를 붙이거나 객체별 계산 결과를 캐시할 때 누수 없이 쓸 수 있습니다.`,
      keywords: [
        'Map = 강한 참조, 순회 가능',
        'WeakMap = 객체 키, 약한 참조',
        '키가 사라지면 항목도 GC',
        '순회·size 불가',
        '객체 부가 정보·캐시',
      ],
      sources: [MDN_WEAKMAP],
    },
    {
      id: 'find-leak',
      level: 'advanced',
      question: '메모리 누수를 어떻게 찾고 확인하나요?',
      answer: `먼저 증상을 확인합니다. 같은 동작을 반복했을 때 메모리 사용량이 GC 후에도 계속 증가하는지, 개발자 도구의 Performance나 Memory 패널, Node.js라면 모니터링 지표로 힙 사용량 추이를 봅니다.

원인을 찾을 때는 힙 스냅샷을 비교합니다. 기준 스냅샷을 찍고 의심되는 동작(화면 열고 닫기 등)을 여러 번 반복한 뒤 다시 찍어, 개수가 계속 늘어나는 객체 타입을 찾습니다. 그 객체의 Retainers(보유자) 경로를 따라가면 어떤 리스너나 캐시, 클로저가 그 객체를 붙잡고 있는지 알 수 있고, 분리된 DOM(Detached) 노드도 이 방법으로 찾습니다. Node.js는 --inspect로 같은 도구를 연결하거나 힙 스냅샷 파일을 만들어 분석합니다.`,
      keywords: [
        '반복 동작 후 메모리 증가 확인',
        '힙 스냅샷 비교',
        '늘어나는 객체 타입',
        'Retainers 경로',
        'Detached DOM',
        'Node --inspect',
      ],
      sources: [CHROME_MEMORY],
    },
  ],
};
