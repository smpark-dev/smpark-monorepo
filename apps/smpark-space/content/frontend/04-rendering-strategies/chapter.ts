import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const WEBDEV_RENDERING = {
  title: 'web.dev — 웹에서의 렌더링',
  url: 'https://web.dev/articles/rendering-on-the-web',
};
const REACT_HYDRATE = {
  title: 'React 공식 문서 — hydrateRoot',
  url: 'https://react.dev/reference/react-dom/client/hydrateRoot',
};
const REACT_RSC = {
  title: 'React 공식 문서 — 서버 컴포넌트',
  url: 'https://react.dev/reference/rsc/server-components',
};
const NEXT_SC = {
  title: 'Next.js — 서버 컴포넌트와 클라이언트 컴포넌트',
  url: 'https://nextjs.org/docs/app/getting-started/server-and-client-components',
};
const NEXT_ISR = {
  title: 'Next.js — ISR',
  url: 'https://nextjs.org/docs/app/guides/incremental-static-regeneration',
};

export const renderingStrategies: Chapter = {
  slug: 'rendering-strategies',
  order: 4,
  title: 'CSR, SSR, SSG와 서버 컴포넌트 — 밀키트, 주문 즉시 조리, 도시락',
  summary:
    '화면을 어디서 언제 만드느냐에 따른 차이, 하이드레이션, ISR, 서버 컴포넌트와 클라이언트 컴포넌트',
  importance: 'core',
  goals: [
    'CSR, SSR, SSG, ISR의 차이와 어울리는 곳을 표로 말할 수 있습니다.',
    '하이드레이션이 무엇이고 하이드레이션 오류가 왜 생기는지 설명할 수 있습니다.',
    '서버 컴포넌트와 클라이언트 컴포넌트의 차이를 말할 수 있습니다.',
  ],
  minutes: 21,
  prerequisites: '2장(React 렌더링), 자바스크립트 7장(모듈과 번들러)',
  Note,
  deep: {
    summary:
      '같은 화면을 네 방식으로 만들어 받은 HTML과 보이는 때, 눌리는 때를 재고, 조각으로 오는 응답을 열어 봅니다.',
    minutes: 13,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'csr-vs-ssr',
      level: 'basic',
      frequent: true,
      must: true,
      question: 'CSR과 SSR의 차이와 장단점은?',
      answer: `CSR은 서버가 거의 빈 HTML과 자바스크립트 번들을 보내고, 브라우저가 자바스크립트를 실행해 화면을 만드는 방식입니다. 서버는 정적 파일만 제공하면 되어 단순하고, 첫 로딩 이후에는 화면 전환이 빠릅니다. 하지만 자바스크립트를 내려받아 실행할 때까지 빈 화면이 보여 첫 화면이 늦고, 검색 엔진이나 링크 미리보기 봇이 내용을 읽지 못할 수 있어 SEO에 불리합니다.

SSR은 요청마다 서버가 컴포넌트를 실행해 내용이 채워진 HTML을 보내므로, 첫 화면이 빠르게 보이고 SEO에 유리합니다. 대신 요청마다 서버 연산이 필요해 부담과 비용이 크고, 받은 HTML이 상호작용하려면 하이드레이션을 기다려야 합니다.`,
      keywords: [
        'CSR = 브라우저가 생성',
        '서버 단순·전환 빠름',
        '첫 화면 늦음·SEO 불리',
        'SSR = 서버가 HTML 생성',
        '첫 화면·SEO 유리',
        '서버 부담·하이드레이션 대기',
      ],
      followUps: ['hydration', 'ssg-isr'],
      sources: [WEBDEV_RENDERING],
    },
    {
      id: 'hydration',
      level: 'basic',
      frequent: true,
      question: '하이드레이션이란 무엇이고, 하이드레이션 오류는 왜 생기나요?',
      answer: `하이드레이션은 서버에서 렌더링되어 내려온 정적 HTML에, 브라우저가 같은 React 컴포넌트를 실행해 이벤트 핸들러와 상태를 연결하는 과정입니다. HTML은 이미 보이지만, 하이드레이션이 끝나야 클릭이나 입력에 반응합니다.

React는 하이드레이션할 때 서버 HTML과 클라이언트의 첫 렌더링 결과가 같다고 가정합니다. 렌더링 중에 Date.now나 Math.random, window나 localStorage 같은 브라우저 전용 값, 서버와 다른 로그인 상태를 쓰면 결과가 달라져 하이드레이션 불일치 오류가 나고, 해당 부분을 다시 그리게 됩니다. 이런 값은 useEffect 안에서 마운트 후에 읽거나, 서버와 클라이언트에서 같은 값을 쓰도록 맞춥니다.`,
      keywords: [
        '서버 HTML + 이벤트 연결',
        '하이드레이션 후 상호작용',
        '서버·클라이언트 결과 일치 가정',
        '시간·난수·window 사용이 원인',
        'useEffect에서 읽기',
      ],
      sources: [REACT_HYDRATE],
    },
    {
      id: 'ssg-isr',
      level: 'practical',
      question: 'SSG와 ISR은 무엇이고, 언제 쓰나요?',
      answer: `SSG는 빌드 시점에 페이지를 HTML로 미리 생성해 두고, 요청이 오면 그 파일을 그대로 제공하는 방식입니다. 요청 시 서버 연산이 없어 가장 빠르고 CDN으로 쉽게 배포할 수 있지만, 내용이 바뀌면 다시 빌드해야 합니다. 블로그, 문서, 마케팅 페이지처럼 자주 바뀌지 않는 콘텐츠에 적합합니다.

ISR은 SSG로 만든 페이지에 재생성 주기를 지정해, 정해진 시간이 지난 뒤 요청이 오면 기존 페이지를 응답하면서 뒤에서 새 페이지를 생성해 교체하는 방식입니다. 필요 시 특정 페이지를 즉시 다시 생성하게 할 수도 있습니다. 상품 상세처럼 페이지 수가 많고 가끔 바뀌는 콘텐츠에서 빌드 시간과 최신성의 균형을 맞출 때 씁니다.`,
      keywords: [
        'SSG = 빌드 시 생성',
        '가장 빠름·CDN',
        '변경 시 재빌드',
        'ISR = 주기적 백그라운드 재생성',
        '온디맨드 재생성',
        '많고 가끔 바뀌는 페이지',
      ],
      sources: [NEXT_ISR, WEBDEV_RENDERING],
    },
    {
      id: 'server-components',
      level: 'practical',
      frequent: true,
      question: 'React 서버 컴포넌트는 SSR과 무엇이 다른가요?',
      answer: `SSR은 컴포넌트를 서버에서 미리 HTML로 렌더링하지만, 같은 컴포넌트 코드가 브라우저로도 전달되어 하이드레이션됩니다. 그래서 첫 화면은 빨라도 내려받는 자바스크립트 양은 줄지 않습니다.

서버 컴포넌트는 서버에서만 실행되고, 그 렌더링 결과만 브라우저로 전달되며 컴포넌트 코드는 번들에 포함되지 않습니다. 그래서 무거운 라이브러리를 써도 번들이 커지지 않고, 데이터베이스나 비밀 키에 직접 접근해 데이터를 가져올 수 있습니다. 대신 useState, useEffect, 이벤트 핸들러 같은 상호작용 기능은 쓸 수 없어, 그런 부분은 'use client'를 붙인 클라이언트 컴포넌트로 분리합니다. Next.js App Router에서는 서버 컴포넌트가 기본입니다.`,
      keywords: [
        'SSR = HTML 미리 + 코드도 전송·하이드레이션',
        'RSC = 서버에서만 실행',
        '코드가 번들에 없음',
        'DB·비밀 키 직접 접근',
        '상태·이벤트 불가',
        "'use client'로 분리",
      ],
      sources: [REACT_RSC, NEXT_SC],
    },
    {
      id: 'choose-rendering',
      level: 'advanced',
      question: '한 서비스 안에서 렌더링 방식을 어떻게 골라 섞나요?',
      answer: `페이지마다 콘텐츠가 얼마나 자주 바뀌는지, 사용자별로 다른지, 검색 노출이 필요한지를 기준으로 고릅니다. 회사 소개나 블로그처럼 모두에게 같고 거의 안 바뀌면 SSG, 상품 상세처럼 많고 가끔 바뀌면 ISR이나 캐시를 둔 SSR, 사용자별 대시보드처럼 개인화가 강하면 SSR이나 서버 컴포넌트, 로그인 뒤 관리자 도구처럼 검색 노출이 필요 없고 상호작용이 많으면 CSR이 적합합니다.

한 페이지 안에서도 섞을 수 있습니다. 공통 레이아웃과 본문은 정적으로 두고, 개인화된 부분이나 느린 데이터는 Suspense로 감싸 스트리밍하며, 상호작용이 필요한 작은 부분만 클라이언트 컴포넌트로 만듭니다. 이렇게 하면 첫 화면 속도, 서버 비용, 번들 크기, 최신성 사이의 균형을 페이지와 영역 단위로 맞출 수 있습니다.`,
      keywords: [
        '변경 빈도·개인화·SEO 기준',
        '정적 = SSG',
        '많고 가끔 = ISR',
        '개인화 = SSR·RSC',
        '관리자 = CSR',
        'Suspense 스트리밍·부분 클라이언트',
      ],
      sources: [WEBDEV_RENDERING, NEXT_SC],
    },
    {
      id: 'spa-refresh-404',
      level: 'practical',
      frequent: true,
      question: 'SPA에서 메뉴로 이동하면 되는데 새로 고침하면 404가 납니다. 왜 그런가요?',
      answer: `메뉴로 이동할 때는 라우터가 History API로 주소만 바꾸고 화면을 직접 그려서 서버에 요청이 가지 않습니다. 새로 고치면 브라우저가 그 주소를 서버에 요청하는데, 서버에는 index.html만 있고 그 경로의 파일이 없어 404가 납니다.

서버가 없는 경로에는 index.html을 주게 설정하면 됩니다. nginx라면 try_files, CloudFront라면 403과 404 응답을 index.html로 바꾸는 설정을 씁니다.

정적 파일 경로는 빼 둡니다. 없는 JS 파일에 index.html을 주면 HTML을 스크립트로 읽어 엉뚱한 문법 오류가 납니다.`,
      keywords: [
        'History API',
        '서버에 요청이 안 간다',
        'index.html로 되돌리기',
        'try_files',
        '정적 파일은 404 유지',
      ],
      sources: [
        {
          title: 'MDN — History API',
          url: 'https://developer.mozilla.org/en-US/docs/Web/API/History_API',
        },
        {
          title: 'nginx — try_files',
          url: 'https://nginx.org/en/docs/http/ngx_http_core_module.html#try_files',
        },
      ],
    },
  ],
};
