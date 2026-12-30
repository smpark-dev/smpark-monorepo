import { layeredArchitecture } from './01-layered-architecture/chapter';
import { caching } from './02-caching/chapter';
import { concurrencyIdempotency } from './03-concurrency-idempotency/chapter';
import { oauthOidc } from './04-oauth-oidc/chapter';
import { messageQueue } from './05-message-queue/chapter';
import { monolithMsa } from './06-monolith-msa/chapter';
import { resilience } from './07-resilience/chapter';
import { apiDesign } from './08-api-design/chapter';
import { testingStrategy } from './09-testing-strategy/chapter';
import { kafka } from './10-kafka/chapter';
import { nodeServer } from './11-node-server/chapter';

import type { Topic } from '@/entities/study';

// 새 챕터를 만들면 import와 아래 목록에 한 줄씩 추가한다(순서는 chapter.order로 정렬).
const CHAPTERS = [
  layeredArchitecture,
  caching,
  concurrencyIdempotency,
  oauthOidc,
  messageQueue,
  monolithMsa,
  resilience,
  apiDesign,
  testingStrategy,
  kafka,
  nodeServer,
];

export const backend: Topic = {
  slug: 'backend',
  title: '백엔드',
  description:
    '서버 코드를 짜고 운영하는 방법. 계층 구조와 의존성 주입, 캐시, 동시성, 인증, 메시지 큐, MSA, 장애 대응, API 설계, 테스트 전략, 카프카, Node.js 서버까지.',
  chapters: CHAPTERS.sort((a, b) => a.order - b.order),
};
