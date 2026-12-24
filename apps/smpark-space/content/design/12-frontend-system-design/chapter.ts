import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

export const frontendSystemDesign: Chapter = {
  slug: 'frontend-system-design',
  order: 12,
  title: '화면 쪽 설계 문제 — 눈치 빠른 헌책방 주인',
  summary: '검색 자동 완성, 끝없는 목록, 사진 올리기. 묻는 순서, 경쟁 상태, 가상 스크롤, 상태 설계',
  importance: 'frequent',
  goals: [
    '화면 설계 질문에 정해진 순서로 답할 수 있습니다.',
    '늦게 온 답이 화면을 덮는 문제를 설명하고 막을 수 있습니다.',
    '긴 목록과 사진 올리기에서 챙길 것을 말할 수 있습니다.',
  ],
  minutes: 14,
  prerequisites: '3장(시스템 설계 접근법). 프론트엔드 3장(훅과 상태)을 함께 보면 좋습니다',
  Note,
  deep: {
    summary: '한글을 쓰는 중에 누른 Enter, 늦게 온 답, 만 줄짜리 목록을 진짜 크롬에서 재 봤습니다.',
    minutes: 6,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'design-autocomplete',
      level: 'practical',
      frequent: true,
      question: '검색 자동 완성을 설계해 보세요.',
      answer: `먼저 데이터 크기, 모바일 지원, 최근 검색어나 인기 검색어가 필요한지 묻습니다. 입력이 멈춘 뒤 200밀리초쯤에 요청하도록 디바운스하고, 입력이 바뀌면 앞의 요청을 취소해 늦게 온 응답이 최신 결과를 덮지 않게 합니다.

검색어별 결과를 잠시 캐시해 지웠다 다시 칠 때 바로 보여 줍니다. 로딩, 빈 결과, 실패 화면을 나눕니다.

한글 조합 중의 Enter를 구분하고, 화살표와 Esc를 지원하며 combobox 역할로 접근성을 챙깁니다. 서버 쪽은 접두어 색인이나 검색 엔진을 쓰고 인기 검색어는 미리 만들어 둡니다.`,
      keywords: ['디바운스', '요청 취소', '캐시', '한글 조합', 'combobox', '네 가지 화면'],
      followUps: ['stale-response'],
      sources: [
        { title: 'W3C — Combobox 패턴', url: 'https://www.w3.org/WAI/ARIA/apg/patterns/combobox/' },
      ],
    },
    {
      id: 'stale-response',
      level: 'practical',
      frequent: true,
      question: '먼저 보낸 요청의 응답이 나중에 도착하면 어떤 문제가 생기고, 어떻게 막나요?',
      answer: `검색창에는 새 검색어가 있는데 목록에는 옛 검색어의 결과가 보이는 경쟁 상태가 됩니다. 요청을 보낸 순서와 응답이 오는 순서가 같다는 보장이 없기 때문입니다.

디바운스는 가능성을 줄일 뿐입니다. AbortController로 앞의 요청을 취소하거나, 요청마다 번호를 매겨 마지막 번호의 응답만 반영합니다. React에서는 useEffect의 정리 함수에서 취소하거나 무시하도록 표시합니다.

TanStack Query처럼 검색어를 키로 관리하는 도구를 쓰면 화면은 현재 키의 결과만 보게 되어 자연스럽게 막힙니다.`,
      keywords: [
        '응답 순서는 보장되지 않음',
        'AbortController',
        '마지막 번호만',
        '정리 함수',
        '키로 관리',
      ],
      sources: [
        {
          title: 'React — Effect로 데이터 가져오기',
          url: 'https://react.dev/reference/react/useEffect#fetching-data-with-effects',
        },
      ],
    },
    {
      id: 'design-infinite-list',
      level: 'practical',
      frequent: true,
      question: '상품 만 개를 보여 주는 무한 스크롤 목록을 설계해 보세요.',
      answer: `커서 방식 API로 스무 개쯤씩 받습니다. OFFSET은 보는 동안 새 항목이 들어오면 중복이나 누락이 생깁니다. 목록 끝의 표시 요소를 IntersectionObserver로 지켜보다가 조금 미리 다음 묶음을 요청합니다.

쌓인 항목이 많아지면 보이는 줄만 만드는 가상 스크롤을 씁니다. 이미지는 지연 로딩하고 크기를 지정해 화면이 밀리지 않게 합니다.

상세에 다녀왔을 때 데이터와 스크롤 위치를 되살립니다. 실패하면 다시 시도할 버튼을 두고, 찾는 목적이 뚜렷한 화면이라면 쪽 번호나 더 보기 버튼이 낫지 않은지도 묻습니다.`,
      keywords: ['커서', 'IntersectionObserver', '가상 스크롤', '스크롤 복원', '쪽 번호와의 비교'],
      followUps: ['virtual-scroll-cost'],
      sources: [
        {
          title: 'MDN — IntersectionObserver',
          url: 'https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API',
        },
      ],
    },
    {
      id: 'virtual-scroll-cost',
      level: 'advanced',
      question: '가상 스크롤의 단점은 무엇인가요?',
      answer: `보이지 않는 줄이 DOM에 없으므로 브라우저의 페이지 내 찾기에 걸리지 않고, 화면 읽기 프로그램이 전체 개수와 위치를 알기 어렵습니다. 줄 높이가 제각각이면 재서 보정해야 하고 스크롤이 튈 수 있습니다.

빠르게 넘기면 빈 칸이 잠깐 보이므로 위아래로 여유분을 더 그려 둡니다.

수백 줄 정도라면 그냥 그리는 편이 단순합니다. 먼저 측정하고, content-visibility 같은 CSS로 충분한지 본 뒤에 도입합니다.`,
      keywords: ['페이지 내 찾기', '접근성', '가변 높이', '여유분', '먼저 측정'],
      sources: [
        {
          title: 'web.dev — content-visibility',
          url: 'https://web.dev/articles/content-visibility',
        },
      ],
    },
    {
      id: 'design-photo-upload',
      level: 'practical',
      frequent: true,
      question: '사진 여러 장을 올리는 화면을 설계해 보세요.',
      answer: `고르면 기기 안에서 바로 미리보기를 보여 주고, 필요한 크기로 줄인 뒤 미리 서명한 URL로 저장소에 직접 올립니다. 한 번에 세 장쯤만 동시에 올립니다.

사진마다 대기, 올리는 중, 완료, 실패 상태를 따로 두어 실패한 것만 다시 올리게 합니다. 상태는 참과 거짓 여러 개보다 하나의 유니온 타입으로 둡니다.

모두 올라가면 사진 식별자와 함께 글을 저장합니다. 글을 완성하지 않고 떠나 남은 파일은 주기적으로 지웁니다. 종류와 크기는 서버에서 다시 확인합니다.`,
      keywords: ['미리보기', '줄이기', '저장소로 직접', '장별 상태와 재시도', '남은 파일 정리'],
      sources: [
        {
          title: 'AWS — 미리 서명된 URL',
          url: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html',
        },
      ],
    },
  ],
};
