import { browserRendering } from './01-browser-rendering/chapter';
import { reactRendering } from './02-react-rendering/chapter';
import { hooksState } from './03-hooks-state/chapter';
import { renderingStrategies } from './04-rendering-strategies/chapter';
import { webPerformance } from './05-web-performance/chapter';
import { frontendTesting } from './06-testing/chapter';
import { cssLayout } from './07-css-layout/chapter';
import { forms } from './08-forms/chapter';
import { reactState } from './09-react-state/chapter';
import { componentDesign } from './10-component-design/chapter';
import { accessibility } from './11-accessibility/chapter';
import { serviceWorker } from './12-service-worker/chapter';

import type { Topic } from '@/entities/study';

// 새 챕터를 만들면 import와 아래 목록에 한 줄씩 추가한다(순서는 chapter.order로 정렬).
const CHAPTERS = [
  browserRendering,
  reactRendering,
  hooksState,
  renderingStrategies,
  webPerformance,
  frontendTesting,
  cssLayout,
  forms,
  reactState,
  componentDesign,
  accessibility,
  serviceWorker,
];

export const frontend: Topic = {
  slug: 'frontend',
  title: '프론트엔드',
  description:
    '브라우저가 화면을 그리는 방법과 React. 렌더링, 상태 관리, 컴포넌트 설계, SSR·CSR, 웹 성능, 접근성, 테스트, CSS 레이아웃, 서비스 워커까지.',
  chapters: CHAPTERS.sort((a, b) => a.order - b.order),
};
