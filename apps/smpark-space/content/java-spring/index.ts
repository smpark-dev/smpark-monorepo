import { jvmMemory } from './01-jvm-memory/chapter';
import { equalityImmutability } from './02-equality-immutability/chapter';
import { springIocDi } from './03-spring-ioc-di/chapter';
import { proxyTransactional } from './04-proxy-transactional/chapter';
import { jpaPersistenceContext } from './05-jpa-persistence-context/chapter';
import { javaLanguageOop } from './06-java-language-oop/chapter';
import { springMvcRequest } from './07-spring-mvc-request/chapter';
import { javaConcurrency } from './08-java-concurrency/chapter';
import { collectionsGenericsStreams } from './09-collections-generics-streams/chapter';
import { exceptionHandling } from './10-exception-handling/chapter';
import { springSecurity } from './11-spring-security/chapter';
import { springTesting } from './12-spring-testing/chapter';
import { batchScheduling } from './13-batch-scheduling/chapter';
import { bootOperations } from './14-boot-operations/chapter';

import type { Topic } from '@/entities/study';

// 새 챕터를 만들면 import와 아래 목록에 한 줄씩 추가한다(순서는 chapter.order로 정렬).
const CHAPTERS = [
  jvmMemory,
  equalityImmutability,
  springIocDi,
  proxyTransactional,
  jpaPersistenceContext,
  javaLanguageOop,
  springMvcRequest,
  javaConcurrency,
  collectionsGenericsStreams,
  exceptionHandling,
  springSecurity,
  springTesting,
  batchScheduling,
  bootOperations,
];

export const javaSpring: Topic = {
  slug: 'java-spring',
  title: 'Java·Spring',
  description:
    'JVM과 동시성, 컬렉션부터 스프링의 DI와 트랜잭션, JPA, 시큐리티, 테스트까지. 국내 백엔드 면접의 바탕.',
  chapters: CHAPTERS.sort((a, b) => a.order - b.order),
};
