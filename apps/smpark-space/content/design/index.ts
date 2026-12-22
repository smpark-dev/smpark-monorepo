import { oopSolid } from './01-oop-solid/chapter';
import { designPatterns } from './02-design-patterns/chapter';
import { systemDesignApproach } from './03-system-design-approach/chapter';
import { urlShortener } from './04-url-shortener/chapter';

import type { Topic } from '@/entities/study';

// 새 챕터를 만들면 import와 아래 목록에 한 줄씩 추가한다(순서는 chapter.order로 정렬).
const CHAPTERS = [oopSolid, designPatterns, systemDesignApproach, urlShortener];

export const design: Topic = {
  slug: 'design',
  title: '설계·아키텍처',
  description:
    '바뀌기 쉬운 코드와 시스템을 만드는 방법. 객체지향과 SOLID, 디자인 패턴, 시스템 설계 면접까지.',
  chapters: CHAPTERS.sort((a, b) => a.order - b.order),
};
