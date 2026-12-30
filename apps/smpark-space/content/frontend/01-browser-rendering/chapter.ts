import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const MDN_HOW = {
  title: 'MDN — 브라우저는 어떻게 동작하는가',
  url: 'https://developer.mozilla.org/ko/docs/Web/Performance/How_browsers_work',
};
const MDN_CRP = {
  title: 'MDN — 중요 렌더링 경로',
  url: 'https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/Critical_rendering_path',
};
const WEBDEV_RENDER_TREE = {
  title: 'web.dev — 렌더 트리 구성, 레이아웃, 페인트',
  url: 'https://web.dev/articles/critical-rendering-path/render-tree-construction',
};
const WEBDEV_LAYOUT = {
  title: 'web.dev — 크고 복잡한 레이아웃과 레이아웃 스래싱 피하기',
  url: 'https://web.dev/articles/avoid-large-complex-layouts-and-layout-thrashing',
};
const WEBDEV_PERF = {
  title: 'web.dev — 렌더링 성능',
  url: 'https://web.dev/articles/rendering-performance',
};
const MDN_SCRIPT = {
  title: 'MDN — script 요소(async, defer)',
  url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script',
};

export const browserRendering: Chapter = {
  slug: 'browser-rendering',
  order: 1,
  title: '브라우저 렌더링 과정 — 벽에 붙일 포스터 만들기',
  summary:
    'HTML·CSS가 화면이 되기까지(DOM, CSSOM, 렌더 트리, 레이아웃, 페인트, 합성), 렌더링을 막는 자원, 리플로우와 리페인트',
  importance: 'core',
  goals: [
    'HTML을 받은 뒤 화면에 그려지기까지의 단계를 순서대로 말할 수 있습니다.',
    'script의 defer와 async 차이를 설명할 수 있습니다.',
    '리플로우와 리페인트의 차이, 애니메이션에 transform을 쓰는 이유를 말할 수 있습니다.',
  ],
  minutes: 18,
  prerequisites: '네트워크 1장(웹 요청의 흐름)',
  Note,
  deep: {
    summary:
      '늦게 오는 파일이 첫 화면을 얼마나 막는지, 속성 하나를 바꾸면 브라우저가 무엇을 다시 하는지 직접 셉니다.',
    minutes: 12,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'rendering-steps',
      level: 'basic',
      frequent: true,
      must: true,
      question: '브라우저의 렌더링 과정을 설명해 주세요.',
      answer: `브라우저는 받은 HTML을 파싱해 DOM 트리를, CSS를 파싱해 CSSOM 트리를 만듭니다. 그다음 둘을 결합해 실제로 화면에 보일 요소와 그 계산된 스타일만 담은 렌더 트리를 만드는데, display: none인 요소나 head 같은 보이지 않는 요소는 제외됩니다.

이후 레이아웃 단계에서 각 요소의 정확한 위치와 크기를 계산하고, 페인트 단계에서 글자, 색, 테두리, 그림자 등을 픽셀로 그립니다. 마지막으로 여러 레이어로 나뉘어 그려진 결과를 합성 단계에서 순서대로 겹쳐 화면에 표시합니다. 이 과정을 중요 렌더링 경로라고 하며, 이를 짧게 만드는 것이 첫 화면 속도 최적화의 핵심입니다.`,
      keywords: [
        'HTML → DOM',
        'CSS → CSSOM',
        '렌더 트리(보이는 요소만)',
        '레이아웃',
        '페인트',
        '합성',
        '중요 렌더링 경로',
      ],
      followUps: ['reflow-repaint', 'defer-async'],
      sources: [MDN_HOW, WEBDEV_RENDER_TREE],
    },
    {
      id: 'reflow-repaint',
      level: 'basic',
      frequent: true,
      must: true,
      question: '리플로우와 리페인트의 차이는?',
      answer: `리플로우(레이아웃)는 요소의 크기나 위치가 바뀌어 레이아웃을 다시 계산하는 것입니다. width, height, margin, padding, 글자 크기를 바꾸거나 요소를 추가·삭제할 때, 창 크기를 바꿀 때 일어나며, 한 요소의 변화가 부모와 형제까지 영향을 줄 수 있어 비용이 큽니다. 리플로우 뒤에는 리페인트도 따라옵니다.

리페인트는 레이아웃은 그대로이고 색, 배경, 그림자처럼 겉모습만 바뀌어 다시 칠하는 것으로 리플로우보다 저렴합니다. transform과 opacity는 보통 레이아웃과 페인트 없이 합성 단계만 다시 수행하므로 가장 저렴해, 애니메이션에 권장됩니다.`,
      keywords: [
        '리플로우 = 위치·크기 재계산',
        '주변 요소까지 영향',
        '리플로우 → 리페인트',
        '리페인트 = 겉모습만',
        'transform·opacity = 합성만',
      ],
      followUps: ['layout-thrashing'],
      sources: [WEBDEV_PERF, WEBDEV_RENDER_TREE],
    },
    {
      id: 'defer-async',
      level: 'basic',
      frequent: true,
      question: 'script 태그의 defer와 async의 차이는?',
      answer: `일반 script는 브라우저가 HTML을 파싱하다 만나면 파싱을 멈추고 스크립트를 내려받아 실행한 뒤 다시 파싱을 이어 가므로, 첫 화면이 늦어집니다.

defer와 async는 모두 HTML 파싱과 동시에 스크립트를 내려받습니다. defer는 HTML 파싱이 끝난 뒤, DOMContentLoaded 직전에 문서에 적힌 순서대로 실행하므로 DOM을 다루는 앱 코드에 적합합니다. async는 다운로드가 끝나는 즉시 실행해 순서를 보장하지 않으므로, 분석 도구처럼 다른 코드와 의존 관계가 없는 독립적인 스크립트에 씁니다. type="module" 스크립트는 기본적으로 defer처럼 동작합니다.`,
      keywords: [
        '일반 script = 파싱 차단',
        '둘 다 병렬 다운로드',
        'defer = 파싱 후, 순서 보장',
        'async = 받자마자, 순서 없음',
        'module = defer처럼',
      ],
      sources: [MDN_SCRIPT, MDN_CRP],
    },
    {
      id: 'render-blocking-css',
      level: 'practical',
      question: 'CSS는 왜 렌더링을 차단하나요? 첫 화면을 빠르게 하려면?',
      answer: `CSSOM 없이 화면을 그리면 스타일이 없는 상태로 그렸다가 CSS가 도착한 뒤 다시 그려 화면이 깜빡이게 됩니다. 그래서 브라우저는 CSSOM이 완성될 때까지 렌더링을 미루며, CSS는 렌더링 차단 자원입니다. 또 스크립트가 스타일 값을 읽을 수 있어 CSS가 스크립트 실행까지 늦추기도 합니다.

첫 화면을 빠르게 하려면 중요 렌더링 경로의 자원을 줄입니다. 첫 화면에 필요한 핵심 CSS만 먼저 보내거나 인라인하고, 나머지는 나중에 불러오며, CSS 파일을 압축하고 사용하지 않는 규칙을 제거합니다. 특정 화면 크기에서만 쓰는 CSS는 media 속성으로 차단 대상에서 뺄 수 있고, 스크립트는 defer로 불러옵니다.`,
      keywords: [
        '스타일 없는 화면 깜빡임 방지',
        'CSS = 렌더링 차단',
        '스크립트도 지연',
        '핵심 CSS 먼저·인라인',
        '미사용 CSS 제거',
        'media 속성',
      ],
      sources: [MDN_CRP],
    },
    {
      id: 'layout-thrashing',
      level: 'advanced',
      question: '레이아웃 스래싱(강제 동기 레이아웃)이란 무엇이고 어떻게 피하나요?',
      answer: `브라우저는 스타일 변경을 모아 두었다가 다음 프레임에 한 번에 레이아웃합니다. 그런데 스타일을 바꾼 직후 offsetWidth나 getBoundingClientRect처럼 레이아웃 값을 읽으면, 정확한 값을 돌려주기 위해 그 자리에서 레이아웃을 강제로 수행합니다. 반복문 안에서 읽기와 쓰기를 번갈아 하면 이 강제 레이아웃이 반복마다 일어나 성능이 크게 떨어지는데, 이를 레이아웃 스래싱이라고 합니다.

피하려면 필요한 레이아웃 값을 먼저 한꺼번에 읽고, 그 뒤에 스타일 변경을 몰아서 합니다. 시각적 변경은 requestAnimationFrame 안에서 처리하고, 가능하면 레이아웃에 영향을 주지 않는 transform을 쓰며, 크롬 Performance 패널의 Forced reflow 경고로 위치를 찾습니다.`,
      keywords: [
        '변경을 모아 한 번에 레이아웃',
        '읽기가 강제 레이아웃 유발',
        '읽기·쓰기 번갈아 = 스래싱',
        '읽기 먼저, 쓰기 몰아서',
        'requestAnimationFrame',
        'Forced reflow 경고',
      ],
      sources: [WEBDEV_LAYOUT],
    },
  ],
};
