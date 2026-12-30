import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const MDN_DIALOG = {
  title: 'MDN — dialog 요소',
  url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog',
};
const APG_DIALOG = {
  title: 'W3C — ARIA 작성 가이드: 모달 대화상자',
  url: 'https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/',
};
const MDN_A11Y = {
  title: 'MDN — 접근성',
  url: 'https://developer.mozilla.org/ko/docs/Web/Accessibility',
};
const MDN_SEMANTICS = {
  title: 'MDN — 시맨틱',
  url: 'https://developer.mozilla.org/ko/docs/Glossary/Semantics',
};
const WCAG = { title: 'W3C — WCAG 개요', url: 'https://www.w3.org/WAI/standards-guidelines/wcag/' };
const MDN_ARIA = {
  title: 'MDN — ARIA',
  url: 'https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA',
};
const APG = {
  title: 'W3C — ARIA 작성 가이드: 먼저 읽기(No ARIA is better than bad ARIA)',
  url: 'https://www.w3.org/WAI/ARIA/apg/practices/read-me-first/',
};

export const accessibility: Chapter = {
  slug: 'accessibility',
  order: 10,
  title: '시맨틱 HTML과 웹 접근성 — 건물 입구의 경사로',
  summary:
    '뜻에 맞는 태그를 쓰는 이유, 키보드 접근과 포커스, 대체 텍스트와 label, ARIA를 쓸 때와 안 쓸 때, WCAG',
  importance: 'good',
  goals: [
    '시맨틱 HTML을 쓰면 무엇이 달라지는지 설명할 수 있습니다.',
    '키보드 접근, 대체 텍스트, label 등 기본 접근성 항목을 말할 수 있습니다.',
    'ARIA를 언제 쓰고 언제 쓰지 말아야 하는지 말할 수 있습니다.',
  ],
  minutes: 12,
  prerequisites: 'HTML 태그를 써 본 경험',
  Note,
  questions: [
    {
      id: 'why-semantic',
      level: 'basic',
      frequent: true,
      question: '시맨틱 HTML을 쓰는 이유는 무엇인가요?',
      answer: `시맨틱 HTML은 모양이 아니라 의미에 맞는 태그를 쓰는 것으로, 이동에는 a, 동작에는 button, 제목에는 h1~h6, 영역에는 header, nav, main, footer 등을 씁니다.

이렇게 하면 브라우저와 보조 기술이 요소의 역할을 알 수 있어, 스크린 리더가 "버튼", "제목 수준 2"처럼 안내하고 제목이나 영역 단위로 빠르게 이동할 수 있으며, 버튼은 별도 코드 없이 Tab 포커스와 Enter·Space 실행이 됩니다. 검색 엔진도 문서 구조를 더 잘 이해해 SEO에 도움이 되고, 개발자가 코드만 보고 구조를 파악하기 쉬워져 유지보수성도 좋아집니다.`,
      keywords: [
        '의미에 맞는 태그',
        '보조 기술이 역할 인식',
        '기본 키보드 동작',
        '제목·영역 단위 이동',
        'SEO',
        '가독성',
      ],
      followUps: ['div-onclick'],
      sources: [MDN_SEMANTICS, MDN_A11Y],
    },
    {
      id: 'div-onclick',
      level: 'basic',
      question: 'div에 onClick을 달아 버튼처럼 쓰면 어떤 문제가 있나요?',
      answer: `div는 의미가 없는 요소라 기본적으로 Tab으로 포커스되지 않고, Enter나 Space로 실행되지 않으며, 스크린 리더는 이것이 버튼인지 알려 주지 않습니다. 그래서 키보드나 보조 기술 사용자는 그 기능을 쓸 수 없습니다.

이를 div로 맞추려면 role="button", tabindex="0", 키 이벤트 처리, 비활성 상태 표현 등을 모두 직접 구현해야 하고 빠뜨리기 쉽습니다. button 요소를 쓰면 이 모든 것이 기본으로 제공되므로, 동작은 button, 페이지 이동은 a를 쓰고 스타일은 CSS로 맞춥니다.`,
      keywords: [
        '포커스 안 됨',
        'Enter·Space 동작 없음',
        '역할 안내 없음',
        'role·tabindex·키 처리 직접 구현',
        'button·a 사용',
      ],
      sources: [MDN_ARIA],
    },
    {
      id: 'a11y-checklist',
      level: 'practical',
      frequent: true,
      question: '웹 접근성을 위해 기본적으로 챙기는 것은 무엇인가요?',
      answer: `먼저 시맨틱 HTML로 구조를 만들고, 제목 수준을 순서대로 씁니다. 모든 기능을 키보드만으로 쓸 수 있게 하고, 포커스 표시를 없애지 않으며, 모달은 열릴 때 포커스를 안으로 옮기고 닫힐 때 되돌립니다.

의미 있는 이미지에는 내용을 설명하는 alt를, 꾸밈 이미지에는 빈 alt를 주고, 입력창에는 label을 연결하며 아이콘만 있는 버튼에는 접근 가능한 이름을 붙입니다. 색만으로 정보를 전달하지 않고 글자와 배경의 명암 대비를 충분히 확보합니다. 그리고 Lighthouse나 axe 같은 자동 검사와 함께, 직접 Tab으로 돌아보고 스크린 리더로 들어 보며 확인합니다.`,
      keywords: [
        '시맨틱 구조·제목 순서',
        '키보드 접근·포커스 표시',
        '모달 포커스 관리',
        'alt·label·접근 가능한 이름',
        '색에만 의존 금지·대비',
        '자동 검사 + 직접 확인',
      ],
      sources: [WCAG, MDN_A11Y],
    },
    {
      id: 'when-aria',
      level: 'practical',
      question: 'ARIA는 언제 쓰고, 언제 쓰지 말아야 하나요?',
      answer: `ARIA는 HTML만으로 표현할 수 없는 역할, 상태, 관계를 보조 기술에 알려 주는 속성입니다. 탭, 아코디언, 콤보박스처럼 맞는 HTML 요소가 없는 위젯에서 role, aria-expanded, aria-selected, aria-controls 등을 쓰고, 아이콘 버튼의 이름은 aria-label로, 동적으로 바뀌는 알림은 aria-live로 전달합니다.

맞는 HTML 요소가 있으면 ARIA 대신 그 요소를 쓰는 것이 원칙입니다. ARIA는 의미만 바꿀 뿐 키보드 동작이나 포커스 같은 기능을 추가하지 않으므로, role만 붙이고 동작을 구현하지 않으면 오히려 사용자를 혼란스럽게 합니다. 잘못된 ARIA는 없는 것보다 나쁘다는 말이 있을 정도라, 복잡한 위젯은 W3C 작성 가이드 패턴이나 검증된 접근성 라이브러리를 따릅니다.`,
      keywords: [
        'HTML로 표현 못 하는 역할·상태',
        'role·aria-expanded·aria-label·aria-live',
        '맞는 HTML 우선',
        'ARIA는 동작을 추가하지 않음',
        '잘못된 ARIA가 더 나쁨',
        'APG 패턴',
      ],
      sources: [MDN_ARIA, APG],
    },
    {
      id: 'modal-focus',
      level: 'advanced',
      question: '접근성을 갖춘 모달을 직접 만든다면 무엇을 처리해야 하나요?',
      answer: `먼저 이것이 대화상자라는 것을 알려야 합니다. role="dialog"와 aria-modal="true"를 주고, 제목을 aria-labelledby로 이어 열릴 때 이름이 읽히게 합니다.

다음은 포커스입니다. 열리면 모달 안의 알맞은 요소로 옮기고, Tab과 Shift+Tab이 모달 안에서만 돌게 하고, 닫으면 처음 누른 버튼으로 돌려보냅니다. Esc로 닫히게 하고, 뒤쪽 화면은 inert로 막아 클릭과 스크린 리더가 닿지 않게 합니다.

이 일을 직접 다 하기보다 HTML의 dialog 요소를 showModal()로 여는 편이 좋습니다. 뒤쪽 화면 막기, Esc로 닫기, 포커스 돌려보내기를 브라우저가 해 줍니다. 제목을 이어 이름을 붙이는 일은 그래도 직접 챙깁니다.`,
      keywords: [
        'role=dialog와 이름',
        '포커스 옮기기·가두기·돌려보내기',
        'Esc로 닫기',
        '뒤쪽은 inert',
        'dialog의 showModal',
      ],
      followUps: ['when-aria'],
      sources: [APG_DIALOG, MDN_DIALOG],
    },
  ],
};
