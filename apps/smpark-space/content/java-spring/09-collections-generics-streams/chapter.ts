import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const UTIL = {
  title: 'Java 21 API — java.util',
  url: 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/package-summary.html',
};
const HASHMAP = {
  title: 'Java 21 API — HashMap',
  url: 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/HashMap.html',
};
const ARRAYLIST = {
  title: 'Java 21 API — ArrayList',
  url: 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/ArrayList.html',
};
const STREAM = {
  title: 'Java 21 API — java.util.stream',
  url: 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/package-summary.html',
};
const GENERICS = {
  title: 'Java 튜토리얼 — Generics',
  url: 'https://docs.oracle.com/javase/tutorial/java/generics/index.html',
};
const WILDCARD = {
  title: 'Java 튜토리얼 — 와일드카드 지침',
  url: 'https://docs.oracle.com/javase/tutorial/java/generics/wildcardGuidelines.html',
};
const ERASURE = {
  title: 'Java 튜토리얼 — Type Erasure',
  url: 'https://docs.oracle.com/javase/tutorial/java/generics/erasure.html',
};

export const collectionsGenericsStreams: Chapter = {
  slug: 'collections-generics-streams',
  order: 9,
  title: '컬렉션, 제네릭, 스트림 — 이삿짐 싸기',
  summary:
    'List·Set·Map 고르기, HashMap의 속, 타입 소거와 와일드카드, 스트림의 지연 실행, 흔한 함정',
  importance: 'frequent',
  goals: [
    '상황에 맞는 컬렉션을 고르고 까닭을 말할 수 있습니다.',
    'HashMap이 커지고 충돌을 다루는 방법을 설명할 수 있습니다.',
    '스트림이 언제 실행되는지, parallelStream을 왜 조심하는지 설명할 수 있습니다.',
  ],
  minutes: 17,
  prerequisites: '2장(객체의 같음과 불변), 자료구조의 "해시 테이블" 장',
  Note,
  deep: {
    summary:
      'HashMap의 속을 열어 칸이 늘고 줄이 나무로 바뀌는 순간을 보고, 라벨이 떨어진 뒤의 코드를 펼쳤습니다.',
    minutes: 10,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'choose-collection',
      level: 'basic',
      frequent: true,
      must: true,
      question: 'List, Set, Map의 차이와, 어떤 구현을 고르는지 설명해 주세요.',
      answer: `List는 순서가 있고 중복을 허락하며, Set은 중복을 막고, Map은 열쇠로 값을 찾습니다. 기본은 ArrayList, HashSet, HashMap입니다. 넣은 순서를 지켜야 하면 LinkedHashMap, 정렬된 순서나 범위 조회가 필요하면 TreeMap, 여러 스레드가 함께 쓰면 ConcurrentHashMap을 고릅니다.

스택이나 큐는 ArrayDeque가 좋습니다. LinkedList는 중간 삽입이 O(1)이라고 하지만 그 자리를 찾는 데 O(n)이 들고 메모리에 흩어져 있어 실제로 유리한 일이 드뭅니다.`,
      keywords: [
        '순서·중복·열쇠',
        'ArrayList·HashSet·HashMap',
        'LinkedHashMap·TreeMap',
        'ArrayDeque',
        'LinkedList는 드물게',
      ],
      followUps: ['hashmap-internals'],
      sources: [UTIL, ARRAYLIST],
    },
    {
      id: 'checked-by-generics',
      level: 'basic',
      question: '제네릭을 쓰는 까닭은 무엇인가요?',
      answer: `담을 타입을 컴파일할 때 정해 잘못된 타입을 넣는 것을 미리 막고, 꺼낼 때 형 변환을 쓰지 않아도 됩니다. 제네릭이 없으면 실행 중에 ClassCastException으로 드러나고, 터진 자리와 잘못 넣은 자리가 달라 찾기 어렵습니다.

같은 코드를 여러 타입에 안전하게 다시 쓸 수도 있습니다. 타입을 적지 않은 List 같은 로 타입은 이 검사를 꺼 버리므로 쓰지 않습니다.`,
      keywords: ['컴파일 때 검사', '형 변환 제거', 'ClassCastException', '로 타입 금지'],
      followUps: ['type-erasure-wildcard'],
      sources: [GENERICS],
    },
    {
      id: 'hashmap-internals',
      level: 'practical',
      frequent: true,
      must: true,
      question: 'HashMap의 내부 동작을 설명해 주세요.',
      answer: `배열의 칸(버킷)마다 항목을 담습니다. 열쇠의 hashCode를 섞어 칸을 고르고, 그 칸의 항목을 equals로 견줘 같으면 값을 바꾸고 다르면 이어 붙입니다. 처음에는 16칸이고, 항목이 칸 수의 0.75배를 넘으면 두 배로 늘리며 다시 배치합니다.

충돌이 많으면 한 칸을 훑느라 느려지는데, 자바 8부터 한 칸에 8개를 넘고 칸이 64개 이상이면 레드-블랙 트리로 바꿔 최악을 O(log n)으로 줄입니다. 여러 스레드가 함께 고치면 안전하지 않으니 ConcurrentHashMap을 씁니다. 담을 수를 알면 처음 크기를 정해 늘리는 비용을 줄입니다.`,
      keywords: [
        'hashCode → 칸 → equals',
        '0.75에서 두 배',
        '8개를 넘으면 트리',
        '스레드 안전하지 않음',
        '초기 크기',
      ],
      followUps: ['choose-collection'],
      sources: [HASHMAP],
    },
    {
      id: 'stream-laziness',
      level: 'practical',
      frequent: true,
      question: '스트림의 중간 연산과 최종 연산은 어떻게 다른가요?',
      answer: `filter, map 같은 중간 연산은 할 일을 적어 둘 뿐이고, collect, toList, findFirst 같은 최종 연산이 불릴 때 비로소 원소를 하나씩 당겨 처리합니다. 그래서 findFirst처럼 일찍 끝나는 연산이 있으면 나머지 원소는 보지 않습니다. 최종 연산이 없으면 아무것도 실행되지 않습니다.

스트림은 원본을 바꾸지 않고 한 번만 쓸 수 있습니다. 바깥 변수를 고치는 부수 효과를 넣으면 순서나 병렬 실행에서 틀릴 수 있으니 collect나 toList로 결과를 받습니다. 조건과 분기가 많아지면 for문이 더 읽기 쉽습니다.`,
      keywords: [
        '적어 두기만',
        '최종 연산에서 실행',
        '일찍 끝내기',
        '한 번만 사용',
        '부수 효과 피하기',
      ],
      followUps: ['parallel-stream-risk'],
      sources: [STREAM],
    },
    {
      id: 'type-erasure-wildcard',
      level: 'advanced',
      question: '타입 소거란 무엇이고, extends와 super 와일드카드는 언제 쓰나요?',
      answer: `제네릭 타입은 컴파일할 때 검사하고 실행 중에는 지워집니다. List<String>과 List<Integer>는 실행 중에 같은 클래스라, T로 객체를 만들거나 타입 인자를 instanceof로 확인할 수 없습니다. 필요하면 Class 객체를 넘깁니다. 옛 코드와 함께 돌게 하려는 선택이었습니다.

List<Integer>는 List<Number>의 자식이 아닙니다. 된다면 정수 리스트에 소수를 넣을 수 있기 때문입니다. 값을 꺼내 읽기만 하는 매개변수는 ? extends T로, 넣기만 하는 매개변수는 ? super T로 받아 넓게 허용합니다. Producer Extends, Consumer Super를 줄여 PECS라고 합니다.`,
      keywords: [
        '실행 중에 지워짐',
        'new T() 불가',
        'List<Integer> ≠ List<Number>',
        '읽기 extends',
        '쓰기 super',
      ],
      sources: [ERASURE, WILDCARD],
    },
    {
      id: 'parallel-stream-risk',
      level: 'advanced',
      question: 'parallelStream은 언제 쓰고, 왜 조심해야 하나요?',
      answer: `데이터가 많고 원소마다 계산이 무겁고 서로 독립적이며, 배열이나 ArrayList처럼 나누기 쉬울 때 이득이 있습니다. 작으면 나누고 합치는 비용이 더 큽니다.

모든 병렬 스트림은 기본으로 JVM의 공용 ForkJoinPool을 함께 씁니다. 안에서 DB나 네트워크를 기다리면 풀이 막혀 다른 기능의 병렬 작업까지 느려집니다. 부르는 스레드가 아닌 곳에서도 실행되므로 트랜잭션이나 ThreadLocal의 값도 보이지 않습니다. 기다리는 일은 전용 풀이나 가상 스레드로 하고, 계산이라면 재 보고 차이가 뚜렷할 때만 씁니다.`,
      keywords: [
        '많고 무겁고 독립적',
        '공용 ForkJoinPool',
        '입출력 금지',
        '트랜잭션·ThreadLocal',
        '측정 후 사용',
      ],
      sources: [STREAM],
    },
  ],
};
