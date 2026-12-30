import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const PROXY = {
  title: 'Spring — Proxying Mechanisms',
  url: 'https://docs.spring.io/spring-framework/reference/core/aop/proxying.html',
};
const TX = {
  title: 'Spring — Using @Transactional',
  url: 'https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/annotations.html',
};
const PROPAGATION = {
  title: 'Spring — Transaction Propagation',
  url: 'https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/tx-propagation.html',
};
const ROLLBACK = {
  title: 'Spring — Rolling Back a Declarative Transaction',
  url: 'https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/rolling-back.html',
};
const EVENT = {
  title: 'Spring — Transaction-bound Events',
  url: 'https://docs.spring.io/spring-framework/reference/data-access/transaction/event.html',
};

export const proxyTransactional: Chapter = {
  slug: 'proxy-transactional',
  order: 4,
  title: '프록시와 @Transactional — 이사님의 비서',
  summary: 'AOP가 필요한 까닭, JDK 프록시와 CGLIB, 내부 호출 문제, 롤백 규칙, 전파, 트랜잭션 범위',
  importance: 'core',
  goals: [
    '스프링이 @Transactional을 어떻게 끼워 넣는지 설명할 수 있습니다.',
    '@Transactional이 걸리지 않는 경우를 찾아 고칠 수 있습니다.',
    '롤백 규칙과 전파 속성을 예로 설명할 수 있습니다.',
  ],
  minutes: 19,
  prerequisites: '3장(스프링 IoC와 DI), 데이터베이스의 "트랜잭션과 격리 수준" 장',
  Note,
  deep: {
    summary: '주입받은 객체의 진짜 이름, 잡았는데도 사라진 주문, 연결이 하나일 때의 멈춤을 봅니다.',
    minutes: 13,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'how-transactional-works',
      level: 'basic',
      frequent: true,
      must: true,
      question: '@Transactional은 어떻게 동작하나요?',
      answer: `스프링이 빈을 만들 때 원래 객체를 감싼 프록시를 만들어 대신 주입합니다. 밖에서 메서드를 부르면 프록시가 먼저 받아 트랜잭션을 시작하고, 원래 메서드를 부른 뒤, 무사히 끝나면 커밋하고 언체크 예외가 나오면 롤백합니다.

커넥션은 지금 스레드에 묶어 두어, 그 안에서 부르는 리포지토리들이 같은 커넥션을 씁니다. 그래서 다른 스레드에서 하는 일은 함께 묶이지 않습니다.`,
      keywords: [
        '프록시가 대신 받음',
        '시작 → 호출 → 커밋·롤백',
        '스레드에 묶인 커넥션',
        '주입 시점에 교체',
      ],
      followUps: ['self-invocation', 'rollback-rules'],
      sources: [TX, PROXY],
    },
    {
      id: 'what-is-aop',
      level: 'basic',
      question: 'AOP는 무엇이고 어디에 쓰나요?',
      answer: `트랜잭션, 로그, 권한 확인, 실행 시간 재기처럼 여러 메서드에 되풀이되는 일을 한곳에 모아 두고, 정해 둔 자리의 앞뒤에 끼워 넣는 방법입니다. 떼어 낸 일 묶음이 애스펙트, 언제 무엇을 할지가 어드바이스, 어디에 할지를 고르는 조건이 포인트컷입니다.

핵심 코드가 짧아지고 빠뜨릴 일이 없어집니다. 대신 코드만 읽어서는 무슨 일이 더 일어나는지 보이지 않습니다. 업무 규칙을 넣기보다 기술적인 공통 일에만 쓰는 편이 좋습니다.`,
      keywords: [
        '가로지르는 관심사',
        '애스펙트·어드바이스·포인트컷',
        '트랜잭션·로그',
        '눈에 안 보이는 단점',
      ],
      sources: [PROXY],
    },
    {
      id: 'self-invocation',
      level: 'practical',
      frequent: true,
      must: true,
      question: '같은 클래스 안에서 @Transactional 메서드를 부르면 왜 동작하지 않나요?',
      answer: `프록시는 밖에서 들어오는 호출만 받습니다. 바깥 메서드가 실행 중일 때는 이미 원래 객체 안이고, 거기서 부르는 메서드는 this로 자신을 부르는 것이라 프록시를 지나지 않습니다. 오류도 나지 않아 실패했을 때 반만 저장된 데이터로 드러납니다. @Async와 @Cacheable도 같습니다.

그 메서드를 다른 빈으로 옮기는 것이 가장 분명합니다. 바깥 메서드에 @Transactional을 붙이거나, TransactionTemplate으로 필요한 부분을 직접 감싸도 됩니다. 자기 자신을 주입받는 방법도 있지만 읽는 사람이 헷갈립니다.`,
      keywords: [
        '프록시를 안 지남',
        'this 호출',
        '조용히 무시',
        '다른 빈으로 분리',
        'TransactionTemplate',
      ],
      followUps: ['jdk-vs-cglib'],
      sources: [PROXY, TX],
    },
    {
      id: 'rollback-rules',
      level: 'practical',
      frequent: true,
      question: '@Transactional은 어떤 예외에서 롤백하나요?',
      answer: `기본으로 RuntimeException과 Error에서 롤백하고, 체크 예외에서는 커밋합니다. 체크 예외는 부르는 쪽이 처리할 수 있는 상황으로 보기 때문입니다. IOException 같은 체크 예외에도 되돌리려면 rollbackFor를 적거나 언체크 예외로 바꿔 던집니다.

메서드 안에서 예외를 잡고 끝내면 프록시가 실패를 몰라 커밋합니다. 또 함께하는 트랜잭션의 안쪽 메서드가 예외를 던졌다면, 바깥에서 잡더라도 이미 롤백 표시가 되어 커밋할 때 UnexpectedRollbackException이 납니다.`,
      keywords: [
        '언체크와 Error',
        '체크 예외는 커밋',
        'rollbackFor',
        '삼키면 커밋',
        'UnexpectedRollbackException',
      ],
      followUps: ['propagation'],
      sources: [ROLLBACK, TX],
    },
    {
      id: 'propagation',
      level: 'advanced',
      question: 'REQUIRED와 REQUIRES_NEW의 차이와 주의점을 설명해 주세요.',
      answer: `REQUIRED는 이미 트랜잭션이 있으면 함께하고 없으면 새로 엽니다. 함께하므로 한쪽이 실패하면 모두 되돌립니다. REQUIRES_NEW는 하던 것을 멈춰 두고 별도의 트랜잭션을 열어 독립적으로 커밋하거나 되돌립니다. 본 작업이 실패해도 남겨야 하는 기록에 씁니다.

REQUIRES_NEW는 바깥 커넥션을 쥔 채 하나를 더 빌립니다. 동시 요청이 풀 크기만큼 몰리면 모두가 두 번째 커넥션을 기다리며 멈출 수 있습니다. 바깥에서 잠근 행을 안에서 고치려 하면 스스로 멈추기도 합니다. 커밋된 뒤에 해도 되는 일이면 AFTER_COMMIT 이벤트가 낫습니다.`,
      keywords: ['함께 vs 따로', '실패의 전염', '커넥션 두 개', '풀 고갈로 멈춤', 'AFTER_COMMIT'],
      sources: [PROPAGATION, EVENT],
    },
    {
      id: 'jdk-vs-cglib',
      level: 'advanced',
      question: 'JDK 동적 프록시와 CGLIB 프록시는 어떻게 다른가요?',
      answer: `JDK 동적 프록시는 대상이 구현한 인터페이스를 똑같이 구현한 객체를 만듭니다. 인터페이스가 있어야 하고, 구체 클래스 타입으로는 주입받을 수 없습니다. CGLIB은 대상 클래스를 상속한 자식 클래스를 실행 중에 만듭니다. 인터페이스가 없어도 되며 스프링 부트의 기본입니다.

CGLIB은 상속이므로 final 클래스는 만들 수 없고, final과 private 메서드는 가로채지 못합니다. 어느 쪽이든 내부 호출은 가로채지 못합니다. 코틀린은 클래스가 기본으로 final이라 스프링 플러그인으로 열어 줍니다.`,
      keywords: [
        '인터페이스 구현 vs 상속',
        '부트 기본은 CGLIB',
        'final·private은 불가',
        '내부 호출은 둘 다 안 됨',
      ],
      sources: [PROXY],
    },
    {
      id: 'after-commit-event',
      level: 'advanced',
      question: '@TransactionalEventListener는 왜 쓰고, 무엇을 조심해야 하나요?',
      answer: `트랜잭션이 커밋된 뒤에만 후속 작업을 하려고 씁니다. 주문이 롤백됐는데 메일은 나가는 일을 막습니다.

기본은 같은 스레드에서 이어서 실행되므로 응답이 늦어지고 커넥션도 잡고 있습니다. 오래 걸리는 일은 @Async로 넘깁니다.

커밋 뒤에는 원래 트랜잭션이 끝난 상태라, DB에 쓰려면 REQUIRES_NEW로 새 트랜잭션을 열어야 합니다. 트랜잭션 없이 발행한 이벤트는 기본으로 실행되지 않습니다.

커밋 직후 서버가 죽으면 후속 작업은 사라집니다. 반드시 나가야 하는 일이면 아웃박스 패턴을 씁니다.`,
      keywords: ['AFTER_COMMIT', '같은 스레드, 커넥션 점유', '@Async', 'REQUIRES_NEW', '아웃박스'],
      followUps: ['propagation'],
      sources: [
        {
          title: 'Spring — 트랜잭션에 묶인 이벤트',
          url: 'https://docs.spring.io/spring-framework/reference/data-access/transaction/event.html',
        },
      ],
    },
  ],
};
