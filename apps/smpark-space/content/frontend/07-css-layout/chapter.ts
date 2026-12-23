import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const MDN_BOX = {
  title: 'MDN — 박스 모델',
  url: 'https://developer.mozilla.org/ko/docs/Learn_web_development/Core/Styling_basics/Box_model',
};
const MDN_FLEX = {
  title: 'MDN — Flexbox 기본 개념',
  url: 'https://developer.mozilla.org/ko/docs/Web/CSS/CSS_flexible_box_layout/Basic_concepts_of_flexbox',
};
const MDN_GRID = {
  title: 'MDN — Grid 레이아웃 기본 개념',
  url: 'https://developer.mozilla.org/ko/docs/Web/CSS/CSS_grid_layout/Basic_concepts_of_grid_layout',
};
const MDN_POSITION = {
  title: 'MDN — position',
  url: 'https://developer.mozilla.org/ko/docs/Web/CSS/position',
};
const MDN_MEDIA = {
  title: 'MDN — 미디어 쿼리 사용하기',
  url: 'https://developer.mozilla.org/ko/docs/Web/CSS/CSS_media_queries/Using_media_queries',
};
const MDN_SPECIFICITY = {
  title: 'MDN — 명시도',
  url: 'https://developer.mozilla.org/ko/docs/Web/CSS/Specificity',
};
const MDN_CONTAINER = {
  title: 'MDN — 컨테이너 쿼리',
  url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries',
};

export const cssLayout: Chapter = {
  slug: 'css-layout',
  order: 7,
  title: 'CSS 레이아웃 — 빈 방 꾸미기',
  summary:
    '박스 모델과 box-sizing, Flexbox와 Grid의 차이, position의 종류, 반응형과 미디어 쿼리, 명시도',
  importance: 'frequent',
  goals: [
    '박스 모델과 box-sizing의 차이를 계산으로 설명할 수 있습니다.',
    'Flexbox와 Grid의 차이와 어울리는 곳을 말할 수 있습니다.',
    'position 값별 기준과 반응형 구현 방법을 말할 수 있습니다.',
  ],
  minutes: 16,
  prerequisites: 'CSS 속성을 써 본 경험',
  Note,
  deep: {
    summary: '헷갈리는 CSS 규칙을 하나씩 만들어, 브라우저가 실제로 계산한 자리를 읽어 봤습니다.',
    minutes: 7,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'box-sizing',
      level: 'basic',
      frequent: true,
      question: '박스 모델과 box-sizing의 content-box, border-box 차이를 설명해 주세요.',
      answer: `CSS의 모든 요소는 안쪽부터 content, padding, border, margin으로 이루어진 상자로 배치됩니다. box-sizing은 width와 height가 어디까지의 크기를 뜻하는지 정합니다.

기본값인 content-box에서는 width가 content 영역만의 크기라서, 여기에 padding과 border가 더해져 실제 차지하는 크기가 커집니다. 예를 들어 width 300px에 padding 20px, border 1px이면 실제 너비는 342px입니다. border-box에서는 width가 border까지 포함한 크기라서 실제 너비가 300px로 유지되고, content 영역이 줄어듭니다. 크기 계산이 직관적이어서 대부분의 프로젝트는 전체 요소에 border-box를 적용합니다.`,
      keywords: [
        'content·padding·border·margin',
        'content-box = 내용만',
        'padding·border가 더해짐',
        'border-box = 테두리까지 포함',
        '전역 border-box 관례',
      ],
      sources: [MDN_BOX],
    },
    {
      id: 'flex-vs-grid',
      level: 'basic',
      frequent: true,
      question: 'Flexbox와 Grid의 차이는? 각각 언제 쓰나요?',
      answer: `Flexbox는 한 방향(가로 또는 세로)으로 요소를 배치하는 1차원 레이아웃입니다. 주축 방향의 정렬과 간격(justify-content), 교차축 정렬(align-items), 남는 공간 분배(flex)를 쉽게 다룰 수 있고, 요소의 내용 크기에 따라 유연하게 배치됩니다. 내비게이션, 버튼 묶음, 툴바, 카드 내부처럼 한 줄 정렬에 적합합니다.

Grid는 행과 열을 함께 정의하는 2차원 레이아웃으로, 미리 정한 틀에 요소를 배치하고 여러 칸을 차지하게 할 수 있습니다. 페이지 전체 구조, 갤러리, 대시보드처럼 가로와 세로를 함께 맞춰야 할 때 적합합니다. 실무에서는 바깥 틀은 Grid, 안쪽 정렬은 Flexbox로 섞어 씁니다.`,
      keywords: [
        'Flex = 1차원',
        '주축·교차축 정렬',
        '내용 기반 유연 배치',
        'Grid = 2차원',
        '틀 기반 배치·칸 병합',
        '함께 사용',
      ],
      followUps: ['center-align'],
      sources: [MDN_FLEX, MDN_GRID],
    },
    {
      id: 'center-align',
      level: 'basic',
      question: '요소를 가로세로 가운데 정렬하는 방법은?',
      answer: `가장 일반적인 방법은 부모에 display: flex를 주고 justify-content: center와 align-items: center로 주축과 교차축을 모두 가운데로 맞추는 것입니다. Grid를 쓰면 부모에 display: grid와 place-items: center 한 줄로도 됩니다.

부모 기준으로 겹쳐 띄워야 할 때는 부모에 position: relative, 자식에 position: absolute와 top: 50%, left: 50%를 주고 transform: translate(-50%, -50%)로 자기 크기의 절반만큼 되돌립니다. 블록 요소의 가로 가운데 정렬만 필요하면 너비를 정하고 margin: 0 auto를 씁니다.`,
      keywords: [
        'flex + justify-content·align-items center',
        'grid + place-items center',
        'absolute + 50% + translate(-50%,-50%)',
        'margin: 0 auto(가로만)',
      ],
      sources: [MDN_FLEX],
    },
    {
      id: 'position-values',
      level: 'practical',
      frequent: true,
      question: 'position의 relative, absolute, fixed, sticky 차이는?',
      answer: `static은 기본값으로 일반 문서 흐름을 따릅니다. relative는 원래 자리를 차지한 채 그 위치를 기준으로 top, left 등만큼 옮기며, absolute 자식의 기준점으로 자주 쓰입니다. absolute는 문서 흐름에서 빠져 원래 자리를 비우고, position이 static이 아닌 가장 가까운 조상을 기준으로 배치됩니다.

fixed도 흐름에서 빠지며 뷰포트(화면)를 기준으로 고정되어 스크롤해도 그 자리에 있습니다. 다만 조상에 transform 등이 있으면 그 조상이 기준이 될 수 있습니다. sticky는 평소에는 relative처럼 흐름을 따르다가, 스크롤로 지정한 위치(top: 0 등)에 닿으면 스크롤 영역 안에서 붙어 있는 방식으로, 목록 헤더나 테이블 헤더에 씁니다.`,
      keywords: [
        'static = 기본 흐름',
        'relative = 제자리 기준, 자리 유지',
        'absolute = 위치 지정 조상 기준, 흐름 이탈',
        'fixed = 뷰포트 기준',
        'sticky = 스크롤 중 고정',
      ],
      followUps: ['z-index-context'],
      sources: [MDN_POSITION],
    },
    {
      id: 'responsive',
      level: 'practical',
      question: '반응형 웹은 어떻게 구현하나요?',
      answer: `먼저 viewport 메타 태그로 기기 너비에 맞춰 렌더링하게 합니다. 그다음 작은 화면 스타일을 기본으로 작성하고 min-width 미디어 쿼리로 넓은 화면의 배치를 추가하는 모바일 우선 방식을 많이 씁니다.

고정 px 대신 %, fr, rem, vw 같은 상대 단위와 minmax, clamp 같은 함수로 크기가 화면에 맞게 변하게 하고, Grid의 repeat(auto-fill, minmax())처럼 공간에 따라 열 수가 자동으로 바뀌는 배치를 활용합니다. 이미지는 srcset과 sizes로 화면에 맞는 크기를 제공합니다. 컴포넌트가 놓인 부모 크기에 따라 바뀌어야 하면 화면 기준인 미디어 쿼리 대신 컨테이너 쿼리를 씁니다.`,
      keywords: [
        'viewport 메타 태그',
        '모바일 우선 + min-width',
        '상대 단위·minmax·clamp',
        'auto-fill 그리드',
        'srcset 이미지',
        '컨테이너 쿼리',
      ],
      sources: [MDN_MEDIA, MDN_CONTAINER],
    },
    {
      id: 'z-index-context',
      level: 'advanced',
      question:
        'z-index를 크게 줬는데도 요소가 아래에 깔리는 이유는? CSS 우선순위는 어떻게 정해지나요?',
      answer: `z-index는 같은 쌓임 맥락(stacking context) 안의 요소끼리만 비교됩니다. 부모가 position과 z-index를 가지거나 opacity가 1보다 작거나 transform, filter 등이 있으면 새 쌓임 맥락이 만들어지고, 그 안의 자식은 z-index가 아무리 커도 부모가 속한 층을 벗어나지 못합니다. 그래서 부모들의 쌓임 맥락을 확인하거나, 모달처럼 최상단에 떠야 하는 요소는 포털로 body 바로 아래에 렌더링합니다.

CSS 규칙끼리 충돌하면 !important, 명시도, 선언 순서로 우선순위가 정해집니다. 명시도는 인라인 스타일, id 선택자, class·속성·가상 클래스, 태그 선택자 순으로 높고, 같으면 나중에 선언된 규칙이 이깁니다. 명시도 경쟁을 줄이려고 낮은 명시도의 class 위주로 작성하거나 CSS Modules, @layer 같은 범위·계층 관리 방법을 씁니다.`,
      keywords: [
        '같은 쌓임 맥락 안에서만 비교',
        'opacity·transform 등이 새 맥락 생성',
        '포털로 최상단 렌더링',
        '!important > 명시도 > 순서',
        'id > class > 태그',
        '@layer·CSS Modules',
      ],
      sources: [MDN_SPECIFICITY, MDN_POSITION],
    },
    {
      id: 'display-values',
      level: 'basic',
      frequent: true,
      question: 'block, inline, inline-block의 차이는 무엇인가요?',
      answer: `block은 한 줄을 다 차지하고 너비와 높이, 위아래 margin이 모두 적용됩니다. div나 p가 그렇습니다.

inline은 글자처럼 이어지고 내용만큼만 차지합니다. 너비와 높이를 줘도 듣지 않고 위아래 margin도 적용되지 않습니다. span과 a가 그렇습니다.

inline-block은 글자처럼 이어지면서도 너비와 높이가 적용됩니다. span에 준 너비가 안 먹는다면 inline이기 때문이고, inline-block으로 바꾸거나 flex의 자식으로 두면 됩니다.`,
      keywords: [
        'block: 한 줄 전체',
        'inline: 너비·높이 무시',
        'inline-block: 이어지고 크기도 적용',
      ],
      sources: [
        {
          title: 'MDN — display',
          url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/display',
        },
      ],
    },
    {
      id: 'flex-shorthand',
      level: 'practical',
      frequent: true,
      question: 'flex: 1은 무엇의 줄임인가요? flex 안의 긴 글자가 넘치면 어떻게 하나요?',
      answer: `flex-grow 1, flex-shrink 1, flex-basis 0%의 줄임입니다. 남으면 늘고 모자라면 줄며, 시작 크기를 0으로 보기 때문에 내용과 상관없이 같은 너비로 나뉩니다. flex: auto는 내용 크기에서 시작해 내용이 긴 쪽이 더 넓습니다.

긴 글자가 넘치는 것은 flex 자식의 min-width 기본값이 auto라서 내용보다 작아지지 않기 때문입니다. min-width를 0으로 주면 줄어들고, overflow hidden과 text-overflow ellipsis로 말줄임을 할 수 있습니다.`,
      keywords: [
        'grow, shrink, basis',
        'basis 0이라 똑같이',
        'min-width: auto',
        'min-width: 0과 말줄임',
      ],
      sources: [
        {
          title: 'MDN — flex',
          url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/flex',
        },
      ],
    },
  ],
};
