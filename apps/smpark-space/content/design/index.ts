import { oopSolid } from './01-oop-solid/chapter';
import { designPatterns } from './02-design-patterns/chapter';
import { systemDesignApproach } from './03-system-design-approach/chapter';
import { urlShortener } from './04-url-shortener/chapter';
import { cleanArchitectureDdd } from './05-clean-architecture-ddd/chapter';
import { flashSale } from './06-flash-sale/chapter';
import { chatSystem } from './07-chat-system/chapter';
import { newsFeed } from './08-news-feed/chapter';
import { notificationSystem } from './09-notification-system/chapter';
import { rateLimiter } from './10-rate-limiter/chapter';
import { paymentSystem } from './11-payment-system/chapter';
import { frontendSystemDesign } from './12-frontend-system-design/chapter';

import type { Topic } from '@/entities/study';

// 새 챕터를 만들면 import와 아래 목록에 한 줄씩 추가한다(순서는 chapter.order로 정렬).
const CHAPTERS = [
  oopSolid,
  designPatterns,
  systemDesignApproach,
  urlShortener,
  cleanArchitectureDdd,
  flashSale,
  chatSystem,
  newsFeed,
  notificationSystem,
  rateLimiter,
  paymentSystem,
  frontendSystemDesign,
];

export const design: Topic = {
  slug: 'design',
  title: '설계·아키텍처',
  description:
    '바뀌기 쉬운 코드와 시스템을 만드는 방법. 객체지향과 SOLID, 디자인 패턴, 시스템 설계 면접, 클린 아키텍처와 DDD, 선착순·채팅·뉴스피드·알림·처리율 제한·결제 설계까지.',
  chapters: CHAPTERS.sort((a, b) => a.order - b.order),
};
