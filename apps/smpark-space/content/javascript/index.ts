import { scopeClosure } from './01-scope-closure/chapter';
import { eventLoopAsync } from './02-event-loop-async/chapter';
import { thisBinding } from './03-this/chapter';
import { prototypeClass } from './04-prototype-class/chapter';
import { valueReference } from './05-value-reference/chapter';
import { typescriptBasics } from './06-typescript/chapter';

import type { Topic } from '@/entities/study';

// 새 챕터를 만들면 import와 아래 목록에 한 줄씩 추가한다(순서는 chapter.order로 정렬).
const CHAPTERS = [
  scopeClosure,
  eventLoopAsync,
  thisBinding,
  prototypeClass,
  valueReference,
  typescriptBasics,
];

export const javascript: Topic = {
  slug: 'javascript',
  title: 'JavaScript',
  description:
    '웹의 기본 언어가 어떻게 동작하는지. 스코프와 클로저, 비동기와 이벤트 루프, this, 프로토타입, 값과 참조, TypeScript까지.',
  chapters: CHAPTERS.sort((a, b) => a.order - b.order),
};
