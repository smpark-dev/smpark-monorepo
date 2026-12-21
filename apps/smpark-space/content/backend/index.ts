import { layeredArchitecture } from './01-layered-architecture/chapter';
import { caching } from './02-caching/chapter';
import { concurrencyIdempotency } from './03-concurrency-idempotency/chapter';
import { messageQueue } from './04-message-queue/chapter';
import { monolithMsa } from './05-monolith-msa/chapter';
import { resilience } from './06-resilience/chapter';
import { oauthOidc } from './07-oauth-oidc/chapter';

import type { Topic } from '@/entities/study';

// 새 챕터를 만들면 import와 아래 목록에 한 줄씩 추가한다(순서는 chapter.order로 정렬).
const CHAPTERS = [
  layeredArchitecture,
  caching,
  concurrencyIdempotency,
  messageQueue,
  monolithMsa,
  resilience,
  oauthOidc,
];

export const backend: Topic = {
  slug: 'backend',
  title: '백엔드',
  description:
    '서버 코드를 짜고 운영하는 방법. 계층 구조와 의존성 주입, 캐시, 동시성, 메시지 큐, MSA, 장애 대응, 인증까지.',
  chapters: CHAPTERS.sort((a, b) => a.order - b.order),
};
