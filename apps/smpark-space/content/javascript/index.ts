import { scopeClosure } from './01-scope-closure/chapter';
import { eventLoopAsync } from './02-event-loop-async/chapter';
import { valueReference } from './03-value-reference/chapter';
import { typescriptBasics } from './04-typescript/chapter';
import { thisBinding } from './05-this/chapter';
import { prototypeClass } from './06-prototype-class/chapter';
import { moduleBundler } from './07-module-bundler/chapter';
import { domEvents } from './08-dom-events/chapter';
import { jsErrorHandling } from './09-error-handling/chapter';
import { functionalJs } from './10-functional/chapter';
import { memoryGc } from './11-memory-gc/chapter';
import { iteratorGenerator } from './12-iterator-generator/chapter';

import type { Topic } from '@/entities/study';

// 새 챕터를 만들면 import와 아래 목록에 한 줄씩 추가한다(순서는 chapter.order로 정렬).
const CHAPTERS = [
  scopeClosure,
  eventLoopAsync,
  valueReference,
  typescriptBasics,
  thisBinding,
  prototypeClass,
  moduleBundler,
  domEvents,
  jsErrorHandling,
  functionalJs,
  memoryGc,
  iteratorGenerator,
];

export const javascript: Topic = {
  slug: 'javascript',
  title: 'JavaScript',
  description:
    '웹의 기본 언어가 어떻게 동작하는지. 스코프와 클로저, 비동기와 이벤트 루프, this, 프로토타입, 값과 참조, TypeScript, 모듈, DOM 이벤트, 함수형으로 쓰기, 메모리, 이터레이터까지.',
  chapters: CHAPTERS.sort((a, b) => a.order - b.order),
};
