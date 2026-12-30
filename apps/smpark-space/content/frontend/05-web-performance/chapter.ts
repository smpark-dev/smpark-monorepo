import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const VITALS = { title: 'web.dev — Web Vitals', url: 'https://web.dev/articles/vitals' };
const LCP = { title: 'web.dev — LCP', url: 'https://web.dev/articles/lcp' };
const OPT_LCP = { title: 'web.dev — LCP 최적화', url: 'https://web.dev/articles/optimize-lcp' };
const INP = { title: 'web.dev — INP', url: 'https://web.dev/articles/inp' };
const CLS = { title: 'web.dev — CLS', url: 'https://web.dev/articles/cls' };
const LAZY = {
  title: 'MDN — 지연 로딩',
  url: 'https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/Lazy_loading',
};
const LIGHTHOUSE = {
  title: 'Chrome — Lighthouse 개요',
  url: 'https://developer.chrome.com/docs/lighthouse/overview',
};

export const webPerformance: Chapter = {
  slug: 'web-performance',
  order: 5,
  title: '웹 성능과 Core Web Vitals — 식당에서 느끼는 속도',
  summary:
    'LCP·INP·CLS로 사용자가 느끼는 속도를 재는 법, 실험실과 실제 사용자 측정, 지표별 개선 방법',
  importance: 'frequent',
  goals: [
    'LCP, INP, CLS가 각각 무엇을 재는지와 기준값을 말할 수 있습니다.',
    '실험실 측정과 실제 사용자 측정의 차이를 설명할 수 있습니다.',
    '지표별로 흔한 원인과 개선 방법을 말할 수 있습니다.',
  ],
  minutes: 14,
  prerequisites: '1장(브라우저 렌더링), 4장(렌더링 방식)',
  Note,
  deep: {
    summary:
      '같은 그림 하나를 여섯 가지로 내보내고, 0.3초짜리 일을 세 가지로 처리해 지표가 어떻게 달라지는지 쟀습니다.',
    minutes: 7,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'core-web-vitals',
      level: 'basic',
      frequent: true,
      must: true,
      question: 'Core Web Vitals란 무엇인가요?',
      answer: `Core Web Vitals는 구글이 제시한, 실제 사용자가 느끼는 웹 페이지 경험을 나타내는 핵심 지표 세 가지입니다. LCP는 화면에서 가장 큰 이미지나 텍스트 블록이 렌더링되는 시간으로 로딩 성능을, INP는 사용자의 클릭·탭·키 입력 후 다음 화면이 그려지기까지의 지연으로 반응성을, CLS는 페이지가 보이는 동안 예기치 않게 요소가 밀린 정도로 시각적 안정성을 나타냅니다.

좋음 기준은 LCP 2.5초 이하, INP 200밀리초 이하, CLS 0.1 이하이며, 평균이 아니라 방문의 75번째 백분위 값으로 판단해 느린 환경의 사용자까지 고려합니다. 이 지표는 검색 순위 신호로도 쓰입니다.`,
      keywords: [
        'LCP = 로딩(2.5초)',
        'INP = 반응성(200ms)',
        'CLS = 시각적 안정성(0.1)',
        '75번째 백분위',
        '검색 순위 신호',
      ],
      followUps: ['improve-lcp', 'improve-inp', 'improve-cls'],
      sources: [VITALS],
    },
    {
      id: 'lab-vs-field',
      level: 'basic',
      question: 'Lighthouse 점수와 실제 사용자 성능은 왜 다를 수 있나요?',
      answer: `Lighthouse는 정해진 기기와 네트워크 조건을 흉내 내 페이지를 한 번 불러와 측정하는 실험실 도구입니다. 같은 조건으로 반복 측정할 수 있어 원인을 찾고 변경 전후를 비교하는 데 좋지만, 실제 사용자의 다양한 기기 성능, 네트워크, 캐시 상태, 로그인 여부, 페이지에 머무는 동안의 상호작용은 반영하지 못합니다. 클릭을 하지 않으므로 INP도 직접 측정할 수 없습니다.

실제 사용자 측정은 web-vitals 라이브러리 등으로 사용자 브라우저에서 지표를 수집하거나 크롬 사용자 경험 보고서, Search Console로 확인합니다. 그래서 실험실 도구로 문제를 진단하고, 개선 여부의 최종 판단은 실제 사용자 데이터로 합니다.`,
      keywords: [
        '실험실 = 고정 조건, 진단용',
        '실제 기기·네트워크·캐시 미반영',
        'INP 측정 불가',
        '필드 = web-vitals·CrUX',
        '진단은 lab, 판단은 field',
      ],
      sources: [LIGHTHOUSE, VITALS],
    },
    {
      id: 'improve-lcp',
      level: 'practical',
      frequent: true,
      question: 'LCP를 개선하는 방법은?',
      answer: `LCP는 HTML 응답 시간, LCP 리소스(보통 큰 이미지)를 발견하고 내려받는 시간, 렌더링 시간으로 나눠 봅니다.

서버 응답은 CDN과 캐시, 정적 생성으로 줄입니다. LCP 이미지는 WebP나 AVIF 같은 최신 형식과 화면에 맞는 크기로 제공하고, HTML에 바로 드러나게 두며 fetchpriority="high"로 우선순위를 높이고, 첫 화면 이미지에는 지연 로딩을 쓰지 않습니다. 다른 도메인의 자원이면 preconnect로 연결을 미리 맺습니다. 렌더링을 막는 CSS와 동기 스크립트를 줄이고, 클라이언트 렌더링 때문에 콘텐츠가 늦게 생기면 SSR이나 SSG로 바꾸는 것을 고려합니다.`,
      keywords: [
        '응답·발견·다운로드·렌더링',
        'CDN·캐시·SSG',
        '이미지 형식·크기',
        'fetchpriority=high',
        '첫 화면 lazy 금지',
        '렌더링 차단 자원 축소',
      ],
      sources: [OPT_LCP, LCP, LAZY],
    },
    {
      id: 'improve-inp',
      level: 'practical',
      question: 'INP를 개선하는 방법은?',
      answer: `INP가 나쁜 주된 원인은 사용자가 상호작용했을 때 메인 스레드가 다른 긴 작업을 처리 중이거나, 이벤트 핸들러 자체가 오래 걸리거나, 그 결과로 큰 렌더링이 일어나는 경우입니다.

긴 작업을 잘게 나눠 중간에 메인 스레드를 양보하고, 이벤트 핸들러에서는 화면에 보일 변화를 먼저 처리한 뒤 분석 전송 같은 덜 급한 일은 뒤로 미룹니다. 불필요한 자바스크립트와 서드파티 스크립트를 줄이고, React에서는 불필요한 렌더링을 줄이며 무거운 갱신은 startTransition으로 낮은 우선순위로 처리합니다. 큰 DOM은 렌더링 비용이 커지므로 가상 스크롤로 보이는 부분만 그리고, 무거운 계산은 Web Worker로 옮깁니다.`,
      keywords: [
        '메인 스레드 긴 작업',
        '작업 분할·양보',
        '보이는 변화 먼저',
        '서드파티 스크립트 축소',
        'startTransition',
        '가상 스크롤·Web Worker',
      ],
      sources: [INP],
    },
    {
      id: 'improve-cls',
      level: 'practical',
      question: 'CLS를 일으키는 원인과 해결 방법은?',
      answer: `CLS는 사용자가 의도하지 않았는데 이미 보이던 요소가 밀려 움직일 때 쌓입니다. 크기를 지정하지 않은 이미지나 동영상이 늦게 로딩되며 공간을 차지할 때, 광고나 배너, 쿠키 동의창처럼 나중에 삽입되는 콘텐츠가 위쪽에 들어올 때, 웹폰트가 로딩되며 글자 폭이 바뀔 때가 흔한 원인입니다.

이미지와 동영상에 width와 height 속성이나 aspect-ratio를 지정해 공간을 미리 확보하고, 동적으로 들어오는 영역은 최소 높이로 자리를 예약하며, 새 콘텐츠는 사용자 동작에 대한 반응이 아니라면 기존 콘텐츠 위가 아닌 아래에 넣습니다. 글꼴은 크기가 비슷한 대체 글꼴과 font-display 설정으로 교체 시 이동을 줄이고, 애니메이션은 레이아웃을 바꾸지 않는 transform을 씁니다.`,
      keywords: [
        '예기치 않은 이동',
        '크기 없는 이미지',
        '늦게 삽입되는 광고·배너',
        '웹폰트 교체',
        'width·height·aspect-ratio',
        '자리 예약·transform',
      ],
      sources: [CLS],
    },
    {
      id: 'inp-breakdown',
      level: 'advanced',
      question: '첫 화면은 빠른데 INP가 나쁘게 나옵니다. 어떻게 원인을 찾겠습니까?',
      answer: `INP는 첫 클릭만이 아니라 페이지에 머무는 동안의 클릭과 입력을 모두 재고 거의 가장 느린 것을 고르므로, 첫 화면이 빨라도 특정 버튼 하나가 느리면 나빠집니다. 먼저 실제 사용자 데이터에서 어떤 요소의 상호작용이 느린지 찾습니다.

그다음 시간을 세 조각으로 나눕니다. 다른 작업이 메인 스레드를 잡고 있어 기다린 입력 지연, 이벤트 핸들러가 걸린 처리 시간, 화면을 계산하고 그린 표시 지연입니다. 입력 지연이 길면 서드파티 스크립트나 초기 하이드레이션 같은 긴 작업을 줄이고 쪼갭니다. 처리 시간이 길면 화면에 보일 변화만 먼저 하고 나머지를 미룹니다. 표시 지연이 길면 한 번에 바뀌는 요소 수를 줄이고 가상 스크롤이나 startTransition을 검토합니다.`,
      keywords: [
        '모든 상호작용 중 거의 가장 느린 값',
        '실제 사용자 데이터로 요소 찾기',
        '입력 지연·처리 시간·표시 지연',
        '긴 작업 쪼개기',
        '서드파티 스크립트',
      ],
      followUps: ['improve-inp'],
      sources: [INP],
    },
  ],
};
