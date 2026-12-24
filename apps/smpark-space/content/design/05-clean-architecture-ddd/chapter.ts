import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const CLEAN = {
  title: 'Robert C. Martin — The Clean Architecture',
  url: 'https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html',
};
const HEX = {
  title: 'Alistair Cockburn — Hexagonal Architecture',
  url: 'https://alistair.cockburn.us/hexagonal-architecture',
};
const CONTEXT = {
  title: 'Martin Fowler — BoundedContext',
  url: 'https://martinfowler.com/bliki/BoundedContext.html',
};
const AGG = {
  title: 'Martin Fowler — DDD Aggregate',
  url: 'https://martinfowler.com/bliki/DDD_Aggregate.html',
};
const ANEMIC = {
  title: 'Martin Fowler — AnemicDomainModel',
  url: 'https://martinfowler.com/bliki/AnemicDomainModel.html',
};
const VALUE = {
  title: 'Martin Fowler — ValueObject',
  url: 'https://martinfowler.com/bliki/ValueObject.html',
};
const LANG = {
  title: 'Martin Fowler — UbiquitousLanguage',
  url: 'https://martinfowler.com/bliki/UbiquitousLanguage.html',
};

export const cleanArchitectureDdd: Chapter = {
  slug: 'clean-architecture-ddd',
  order: 5,
  title: '클린 아키텍처와 DDD — 보드게임의 규칙책',
  summary:
    '안쪽으로 향하는 의존, 포트와 어댑터, 유비쿼터스 언어와 바운디드 컨텍스트, 엔티티·값 객체·애그리거트',
  importance: 'frequent',
  goals: [
    '클린 아키텍처와 헥사고날 아키텍처가 지키는 규칙 하나를 설명할 수 있습니다.',
    '엔티티, 값 객체, 애그리거트를 예를 들어 나눌 수 있습니다.',
    '어떤 서비스에는 이 구조가 과한지 까닭을 댈 수 있습니다.',
  ],
  minutes: 17,
  prerequisites: '1장(객체지향과 SOLID), 백엔드 1장(계층형 구조와 의존성 주입)',
  Note,
  deep: {
    summary:
      '규칙책을 지킨 객체가 데이터베이스 앞에서 뚫리는 순간을 만들고, 루트의 판 번호로 막아 봤습니다.',
    minutes: 5,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'clean-rule',
      level: 'basic',
      frequent: true,
      question: '클린 아키텍처의 핵심은 무엇인가요?',
      answer: `의존이 바깥에서 안쪽으로만 향한다는 규칙입니다. 업무 규칙인 도메인이 가장 안쪽에 있고, 그 일을 이끄는 유스케이스, 웹과 DB를 잇는 어댑터가 차례로 감쌉니다. 안쪽 코드에는 프레임워크나 DB의 이름이 나오지 않습니다.

그래서 DB나 화면을 바꿔도 규칙이 흔들리지 않고, 규칙을 DB 없이 바로 테스트할 수 있습니다. 폴더 이름이나 층의 수보다 이 방향을 지키는지가 중요합니다.`,
      keywords: ['안쪽으로만 의존', '도메인이 가운데', '프레임워크를 모름', 'DB 없이 테스트'],
      followUps: ['hexagonal', 'overkill'],
      sources: [CLEAN],
    },
    {
      id: 'hexagonal',
      level: 'basic',
      question: '헥사고날 아키텍처에서 포트와 어댑터는 무엇인가요?',
      answer: `포트는 안쪽이 필요하다고 정한 일의 모양이고, 어댑터는 바깥의 도구를 그 모양에 맞춘 것입니다. 주문을 저장하는 인터페이스가 포트, 그것을 MongoDB로 구현한 클래스가 어댑터입니다. 실행할 때는 안쪽이 바깥을 부르지만 코드의 의존은 바깥에서 안쪽을 향합니다.

클린 아키텍처와 말하려는 것이 거의 같습니다. 둘 다 규칙을 가운데 두고 의존을 뒤집습니다. 테스트에서는 메모리로 만든 어댑터를 꽂아 DB 없이 돌립니다.`,
      keywords: ['안쪽이 정한 인터페이스', '바깥의 구현', '의존 역전', '가짜 어댑터로 테스트'],
      sources: [HEX, CLEAN],
    },
    {
      id: 'entity-value',
      level: 'basic',
      frequent: true,
      question: '엔티티와 값 객체는 어떻게 다른가요?',
      answer: `엔티티는 번호로 구별합니다. 이름이나 주소가 바뀌어도 같은 회원입니다. 값 객체는 담긴 값으로 구별합니다. 만 원은 어느 만 원이든 같고, 고치지 않고 새것으로 바꿉니다.

이메일이나 금액을 값 객체로 만들면 만들 때 한 번 검사해, 쓰는 곳마다 다시 볼 필요가 없습니다. 원과 달러를 더하는 것 같은 실수도 타입으로 막습니다.`,
      keywords: ['번호로 같음', '값으로 같음', '불변', '만들 때 검사'],
      followUps: ['aggregate-design'],
      sources: [VALUE],
    },
    {
      id: 'bounded-context',
      level: 'practical',
      frequent: true,
      question: '바운디드 컨텍스트는 무엇이고 어떻게 나누나요?',
      answer: `한 낱말이 하나의 뜻으로 통하는 범위입니다. 상품이 전시에서는 사진과 설명이고 창고에서는 무게와 위치라면, 억지로 한 클래스에 담지 않고 각자의 모델을 둡니다. 서로는 번호로 잇습니다.

현업이 쓰는 말이 달라지는 곳, 맡은 부서가 바뀌는 곳을 경계로 봅니다. 서비스를 나누는 기준이 되기도 하지만 서버를 꼭 나눌 필요는 없고, 한 앱 안의 모듈로 먼저 나눠 보는 편이 안전합니다.`,
      keywords: ['말의 뜻이 통하는 범위', '모델을 따로', '번호로 연결', '모듈로 먼저'],
      sources: [CONTEXT, LANG],
    },
    {
      id: 'aggregate-design',
      level: 'practical',
      question: '애그리거트의 크기는 어떻게 정하나요?',
      answer: `항상 함께 맞아야 하는 규칙을 기준으로 묶습니다. 주문과 주문 줄은 합계가 맞아야 하므로 하나이고, 회원과 주문은 따로입니다. 밖에서는 루트만 부르고, 규칙은 루트의 메서드가 지킵니다.

작게 만드는 것이 기본입니다. 크면 하나를 고치려고 많은 것을 읽고 잠가 충돌이 늘어납니다. 한 트랜잭션에서 하나만 고치고, 다른 애그리거트는 번호로 가리키고, 걸친 일은 도메인 이벤트로 조금 뒤에 맞춥니다. 잠시 어긋나도 되는지는 현업에 묻습니다.`,
      keywords: ['함께 지킬 규칙', '루트로만 접근', '작게', '번호로 참조', '도메인 이벤트'],
      followUps: ['domain-orm-split'],
      sources: [AGG],
    },
    {
      id: 'overkill',
      level: 'practical',
      frequent: true,
      question: '모든 프로젝트에 클린 아키텍처를 써야 하나요?',
      answer: `아닙니다. 저장하고 꺼내는 일이 대부분이면 지킬 규칙이 적어, 컬럼 하나를 더할 때 고칠 파일만 늘어납니다. 이때는 계층형 구조로 충분합니다.

같은 규칙이 여러 서비스에 겹치거나, 규칙을 테스트하는 데 매번 DB가 필요해 느려지면 들여올 때입니다. 한꺼번에 바꾸지 않고 값 객체와 엔티티의 메서드부터 시작해 규칙이 복잡한 부분만 포트로 나눕니다. 의존 방향은 린트 규칙으로 지킵니다.`,
      keywords: [
        '규칙의 양',
        'CRUD에는 과함',
        '겹치기 시작할 때',
        '복잡한 부분부터',
        '린트로 강제',
      ],
      sources: [CLEAN, ANEMIC],
    },
    {
      id: 'domain-orm-split',
      level: 'advanced',
      question: '도메인 객체와 ORM 엔티티를 나눠야 하나요?',
      answer: `나누면 규칙의 모양과 표의 모양이 따로 갈 수 있지만, 옮기는 코드가 늘고 변경 감지 같은 ORM의 기능을 잃습니다. 합치면 코드가 짧은 대신 빈 생성자 같은 ORM의 요구가 규칙 쪽에 들어옵니다.

표시 몇 줄이 붙는 정도라면 합치는 쪽이 실용적입니다. 표를 다른 시스템과 함께 써서 바꾸지 못하거나 규칙의 모양이 표와 많이 다르면 나눕니다. 어느 쪽이든 상태를 직접 바꾸는 setter를 열어 두지 않는 것이 더 중요합니다.`,
      keywords: ['매핑 비용', '변경 감지 상실', '표와 규칙이 다를 때', 'setter 닫기'],
      sources: [ANEMIC, CLEAN],
    },
  ],
};
