import { jvmMemory } from './01-jvm-memory/chapter';
import { equalityImmutability } from './02-equality-immutability/chapter';
import { springIocDi } from './03-spring-ioc-di/chapter';
import { proxyTransactional } from './04-proxy-transactional/chapter';

import type { Topic } from '@/entities/study';

// 새 챕터를 만들면 import와 아래 목록에 한 줄씩 추가한다(순서는 chapter.order로 정렬).
const CHAPTERS = [jvmMemory, equalityImmutability, springIocDi, proxyTransactional];

export const javaSpring: Topic = {
  slug: 'java-spring',
  title: 'Java·Spring',
  description:
    '자바가 메모리를 쓰는 방법부터 스프링이 객체를 만들고 감싸는 방법까지. 국내 백엔드 면접의 바탕.',
  chapters: CHAPTERS.sort((a, b) => a.order - b.order),
};
