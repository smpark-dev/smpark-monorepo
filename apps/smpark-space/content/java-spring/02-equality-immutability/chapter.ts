import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const OBJECT = {
  title: 'Java 21 API — Object(equals, hashCode)',
  url: 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html',
};
const STRING = {
  title: 'Java 21 API — String',
  url: 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html',
};
const RECORD = {
  title: 'Java 21 — Record Classes',
  url: 'https://docs.oracle.com/en/java/javase/21/language/records.html',
};
const INTEGER = {
  title: 'Java 21 API — Integer.valueOf',
  url: 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html',
};
const LIST = {
  title: 'Java 21 API — List.copyOf',
  url: 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html',
};

export const equalityImmutability: Chapter = {
  slug: 'equality-immutability',
  order: 2,
  title: '객체의 같음과 불변 — 도서관에서 같은 책 찾기',
  summary: '==와 equals, hashCode의 약속, 불변 객체와 레코드, String이 바뀌지 않는 까닭',
  importance: 'core',
  goals: [
    '==와 equals의 차이를 문자열 풀까지 설명할 수 있습니다.',
    'equals를 바꿀 때 hashCode도 바꿔야 하는 까닭을 HashMap으로 설명할 수 있습니다.',
    '불변 객체를 만들고, 어디에서 새는지 말할 수 있습니다.',
  ],
  minutes: 16,
  prerequisites: '1장(JVM과 메모리). 자료구조의 "해시 테이블" 장을 먼저 읽으면 쉽습니다.',
  Note,
  deep: {
    summary:
      '127까지만 맞는 비교, 꽂은 뒤 못 찾는 책, 못 바꾼다던 목록이 바뀌는 모습을 돌려 봅니다.',
    minutes: 11,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'equals-vs-identity',
      level: 'basic',
      frequent: true,
      must: true,
      question: '==와 equals의 차이는 무엇인가요?',
      answer: `기본형에서 ==는 값을 견주고, 객체에서는 두 변수가 같은 객체를 가리키는지 견줍니다. equals는 내용이 같은지 보는 메서드로, 클래스가 무엇을 기준으로 할지 정합니다. 바꾸지 않으면 Object의 것을 그대로 써서 ==와 같습니다.

코드에 적은 문자열은 문자열 풀의 한 객체를 함께 써서 ==가 참이 되기도 하지만, 실행 중에 만든 문자열은 다른 객체라 거짓입니다. Integer도 -128부터 127까지만 같은 객체를 보장합니다. 그래서 객체의 내용은 늘 equals로 견줍니다.`,
      keywords: ['같은 객체인지 vs 내용', '기본 equals는 ==', '문자열 풀', 'Integer 캐시 -128~127'],
      followUps: ['equals-hashcode'],
      sources: [OBJECT, STRING, INTEGER],
    },
    {
      id: 'why-string-immutable',
      level: 'basic',
      frequent: true,
      must: true,
      question: 'String은 왜 불변인가요?',
      answer: `같은 문자열을 여러 곳에서 함께 쓰는 문자열 풀이 가능하려면, 누구도 내용을 바꿀 수 없어야 합니다. 또 여러 스레드가 함께 봐도 안전하고, 파일 경로나 접속 주소를 검사한 뒤에 바뀔 걱정이 없으며, 해시 코드를 한 번 계산해 저장해 둘 수 있어 HashMap의 열쇠로 좋습니다.

대신 고칠 때마다 새 객체가 생깁니다. 반복문에서 이어 붙이면 O(n²)이 되므로 StringBuilder를 씁니다. 한 줄에서 몇 개를 더하는 것은 컴파일러가 처리하므로 그대로 두어도 됩니다.`,
      keywords: [
        '문자열 풀 공유',
        '스레드 안전',
        '검사 뒤 변경 방지',
        '해시 코드 저장',
        'StringBuilder',
      ],
      followUps: ['immutable-object'],
      sources: [STRING],
    },
    {
      id: 'equals-hashcode',
      level: 'practical',
      frequent: true,
      must: true,
      question: 'equals를 재정의할 때 hashCode도 재정의해야 하는 까닭은 무엇인가요?',
      answer: `HashMap과 HashSet은 hashCode로 버킷을 고른 뒤 그 안에서만 equals로 견줍니다. equals만 바꾸면 내용이 같은 두 객체의 해시 코드가 달라 다른 버킷을 보게 되고, 넣은 것을 못 찾거나 중복이 들어갑니다. 오류가 나지 않아 찾기도 어렵습니다.

equals가 같다고 하면 hashCode도 같아야 하지만, 반대로 hashCode가 같다고 equals가 같을 필요는 없습니다. 두 메서드는 같은 필드로 만들고, 그 필드는 바뀌지 않는 것이 좋습니다. 레코드를 쓰면 저절로 맞게 만들어집니다.`,
      keywords: [
        '버킷 → equals 순서',
        '조용히 못 찾음',
        '같으면 해시도 같게',
        '반대는 아님',
        '같은 필드·레코드',
      ],
      followUps: ['mutable-key'],
      sources: [OBJECT, RECORD],
    },
    {
      id: 'immutable-object',
      level: 'practical',
      question: '불변 객체는 어떻게 만들고, 무엇을 조심해야 하나요?',
      answer: `필드를 private final로 두고, 값을 바꾸는 메서드를 두지 않고, 클래스를 상속하지 못하게 막습니다. 바꿔야 할 때는 바뀐 값을 담은 새 객체를 돌려줍니다. 레코드를 쓰면 짧게 쓸 수 있습니다.

final은 참조를 다시 넣지 못하게 할 뿐 가리키는 객체의 속은 막지 않습니다. 리스트나 배열, Date 같은 바뀌는 객체를 담으면 생성자에서 사본을 만들어 담고, 꺼내 줄 때도 고칠 수 없는 것을 줍니다. List.copyOf는 고칠 수 없는 사본을 만들지만, 안에 든 객체까지 불변으로 만들지는 않습니다.`,
      keywords: [
        'private final',
        '새 객체 돌려주기',
        '레코드',
        'final은 참조만',
        'List.copyOf로 사본',
      ],
      sources: [RECORD, LIST],
    },
    {
      id: 'mutable-key',
      level: 'advanced',
      question: 'HashMap의 열쇠로 쓴 객체의 값을 바꾸면 어떻게 되나요?',
      answer: `해시 코드가 달라져 넣을 때와 다른 버킷을 보게 됩니다. 항목은 옛 버킷에 그대로 있는데 get과 remove로는 찾을 수 없고, 반복해서 돌면 보입니다. 지울 수도 없으니 누수가 되기도 합니다.

JPA 엔티티에서 흔합니다. id로 equals와 hashCode를 만들면, 저장 전에는 id가 null이다가 저장하며 값이 생겨 Set에서 사라진 것처럼 됩니다. 주문 코드처럼 만들 때 정해지는 값으로 견주거나, 해시 코드를 클래스마다 고정된 값으로 두고 id가 있을 때만 같다고 봅니다. 뒤쪽은 한 버킷에 몰리므로 Set이 아주 크면 느려집니다.`,
      keywords: ['다른 버킷을 봄', '찾지도 지우지도 못함', 'JPA의 생성 id', '업무 키로 비교'],
      sources: [OBJECT],
    },
    {
      id: 'equals-inheritance',
      level: 'advanced',
      question: '상속 관계에서 equals를 올바르게 만들기 어려운 까닭은 무엇인가요?',
      answer: `자식이 비교할 필드를 더하면 대칭성이나 추이성이 깨집니다. 좌표만 보는 부모는 색이 있는 자식과 같다고 하는데, 색까지 보는 자식은 부모와 다르다고 합니다. 자식이 부모를 만날 때만 색을 무시하게 하면, 빨간 점과 점, 점과 파란 점은 같은데 빨간 점과 파란 점은 달라집니다.

값을 더하는 상속 대신 부모를 필드로 품고, 값 클래스는 final이나 레코드로 만듭니다. getClass로 정확한 클래스만 견주면 약속은 지키지만, 프록시처럼 실행 중에 만든 자식 클래스를 같은 데이터로 보지 못합니다.`,
      keywords: ['대칭성·추이성', '필드로 품기(합성)', 'final·레코드', 'getClass와 프록시'],
      sources: [OBJECT],
    },
  ],
};
