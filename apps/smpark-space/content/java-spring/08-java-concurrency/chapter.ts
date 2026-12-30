import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const JLS17 = {
  title: 'Java 언어 명세 21 — Threads and Locks',
  url: 'https://docs.oracle.com/javase/specs/jls/se21/html/jls-17.html',
};
const CONCURRENT = {
  title: 'Java 21 API — java.util.concurrent',
  url: 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/package-summary.html',
};
const TPE = {
  title: 'Java 21 API — ThreadPoolExecutor',
  url: 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ThreadPoolExecutor.html',
};
const CHM = {
  title: 'Java 21 API — ConcurrentHashMap',
  url: 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ConcurrentHashMap.html',
};
const TL = {
  title: 'Java 21 API — ThreadLocal',
  url: 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/ThreadLocal.html',
};
const CF = {
  title: 'Java 21 API — CompletableFuture',
  url: 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/CompletableFuture.html',
};
const VT = {
  title: 'JEP 444 — Virtual Threads',
  url: 'https://openjdk.org/jeps/444',
};
const PIN = {
  title: 'JEP 491 — Synchronize Virtual Threads without Pinning',
  url: 'https://openjdk.org/jeps/491',
};

export const javaConcurrency: Chapter = {
  slug: 'java-concurrency',
  order: 8,
  title: '자바 동시성 — 물류 창고의 작업자들',
  summary:
    'volatile과 가시성, synchronized와 Lock, CAS와 동시성 컬렉션, 스레드 풀이 늘어나는 순서, 가상 스레드, ThreadLocal',
  importance: 'frequent',
  goals: [
    'volatile과 synchronized, Atomic의 차이를 예로 설명할 수 있습니다.',
    '스레드 풀이 일을 받는 순서와 줄의 길이가 중요한 까닭을 말할 수 있습니다.',
    '가상 스레드가 도움이 되는 일과 아닌 일을 가릴 수 있습니다.',
  ],
  minutes: 19,
  prerequisites: '1장(JVM과 메모리), 운영체제의 "동기화" 장',
  Note,
  deep: {
    summary: '멈추지 않는 스레드, 사라진 덧셈, 가상 스레드가 묶이는 순간을 직접 만들어 쟀습니다.',
    minutes: 10,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'volatile-vs-synchronized',
      level: 'basic',
      frequent: true,
      must: true,
      question: 'volatile과 synchronized의 차이는 무엇인가요?',
      answer: `volatile은 한 스레드가 쓴 값이 다른 스레드에 보이게 하는 가시성과 순서를 보장합니다. 하지만 읽고 더하고 쓰는 여러 걸음을 하나로 묶지는 못해 count++에는 맞지 않습니다. 멈춤 표시처럼 한쪽이 쓰고 다른 쪽이 읽는 값에 씁니다.

synchronized는 한 번에 한 스레드만 들어가게 해 여러 걸음을 묶고, 풀 때 바뀐 값이 다음에 같은 잠금을 얻은 스레드에 보이게 합니다. 대신 기다림이 생깁니다. 셈 하나만 안전하면 된다면 AtomicInteger가 알맞습니다.`,
      keywords: [
        '가시성만 vs 가시성과 원자성',
        'count++는 세 걸음',
        '멈춤 표시',
        '같은 잠금',
        'AtomicInteger',
      ],
      followUps: ['atomic-cas'],
      sources: [JLS17],
    },
    {
      id: 'thread-pool-why',
      level: 'basic',
      question: '스레드를 직접 만들지 않고 스레드 풀을 쓰는 까닭은 무엇인가요?',
      answer: `스레드를 만들 때마다 운영체제에 요청하고 스택 메모리를 잡는 비용이 듭니다. 요청마다 만들면 몰릴 때 스레드가 끝없이 늘어 메모리가 바닥나고, 번갈아 실행하는 비용도 커집니다. 풀은 만들어 둔 스레드를 돌려 쓰고 동시에 도는 수를 제한합니다.

넘치는 일을 줄 세우고 거절하는 규칙을 한곳에서 정할 수 있고, 끌 때 하던 일을 마치고 닫을 수 있습니다. 하는 일마다 풀을 나누고 스레드에 이름을 붙이면 한 기능이 밀려도 다른 기능에 번지지 않고 원인을 찾기 쉽습니다.`,
      keywords: ['생성 비용', '동시 수 제한', '줄과 거절', '풀 나누기', '안전한 종료'],
      followUps: ['pool-growth'],
      sources: [TPE, CONCURRENT],
    },
    {
      id: 'pool-growth',
      level: 'practical',
      frequent: true,
      question: 'ThreadPoolExecutor에 일이 몰리면 어떤 순서로 처리되나요?',
      answer: `스레드가 corePoolSize보다 적으면 새로 만들고, 그다음은 큐에 넣고, 큐가 가득 차야 maximumPoolSize까지 스레드를 늘리고, 그것도 차면 거절합니다. 흔히 최대까지 먼저 늘어난다고 오해합니다.

그래서 큐에 한도가 없으면 최대 크기는 쓰이지 않고 일이 끝없이 쌓여 메모리가 찹니다. Executors.newFixedThreadPool이 그렇습니다. 큐의 길이를 정하고, 넘칠 때 예외를 낼지, 맡긴 스레드가 직접 하게 해 속도를 늦출지(CallerRunsPolicy) 정합니다. 큐에 쌓인 수와 거절된 수를 지표로 봅니다.`,
      keywords: [
        'core → 큐 → max → 거절',
        '무한 큐의 위험',
        'newFixedThreadPool',
        'CallerRunsPolicy',
      ],
      sources: [TPE],
    },
    {
      id: 'threadlocal-pool',
      level: 'practical',
      frequent: true,
      question: 'ThreadLocal은 언제 쓰고, 무엇을 조심해야 하나요?',
      answer: `스레드마다 따로 값을 두어 메서드에 계속 넘기지 않고 꺼내 쓰게 합니다. 로그인한 사용자, 로그의 요청 번호, 트랜잭션의 커넥션에 씁니다.

스레드 풀에서는 스레드가 다음 요청에 다시 쓰이므로, 지우지 않으면 앞 요청의 값이 남아 다른 사용자의 정보가 보일 수 있고 메모리도 샙니다. finally에서 remove를 부릅니다. @Async나 CompletableFuture로 다른 스레드에 넘기면 값이 따라가지 않으므로 옮겨 담아야 합니다.`,
      keywords: [
        '스레드마다 따로',
        '풀에서 재사용',
        'finally에서 remove',
        '남의 정보 노출',
        '다른 스레드로 안 감',
      ],
      sources: [TL, CF],
    },
    {
      id: 'atomic-cas',
      level: 'advanced',
      question: 'AtomicInteger는 잠금 없이 어떻게 안전한가요? 단점은 없나요?',
      answer: `CAS를 씁니다. 지금 값이 내가 읽은 값과 같을 때만 새 값으로 바꾸는 일을 CPU 명령 하나로 합니다. 그사이 다른 스레드가 바꿨으면 실패하고, 다시 읽어 되풀이합니다. 기다리며 잠드는 일이 없어 경쟁이 적을 때 빠릅니다.

경쟁이 심하면 실패하고 되풀이하느라 CPU를 씁니다. 횟수만 세면 칸을 나눠 더하는 LongAdder가 낫습니다. 변수 하나만 지킬 수 있어 여러 값을 함께 바꾸려면 불변 객체 하나로 묶어 AtomicReference로 바꾸거나 잠금을 씁니다. 값이 A에서 B로 갔다가 A로 돌아온 것을 알아채지 못하는 ABA 문제는 AtomicStampedReference로 막습니다.`,
      keywords: ['같을 때만 바꾸기', 'CPU 명령 하나', '실패하면 재시도', 'LongAdder', 'ABA'],
      sources: [CONCURRENT, CHM],
    },
    {
      id: 'virtual-threads',
      level: 'advanced',
      question: '가상 스레드는 무엇이고, 도입할 때 무엇을 확인해야 하나요?',
      answer: `JVM이 관리하는 가벼운 스레드로, 입출력을 기다릴 때 운영체제 스레드를 놓아주어 적은 수로 많은 요청을 다룹니다. 평소처럼 기다리는 코드를 그대로 쓰면서 동시 처리 수를 늘릴 수 있습니다. 계산이 많은 일은 빨라지지 않습니다.

도입하면 스레드 수가 맡던 제한이 사라지므로 DB 커넥션이나 외부 API로 부하가 몰립니다. 세마포어로 동시 수를 정합니다. 풀에 담지 않고 일마다 만들며, ThreadLocal에 큰 객체를 두면 스레드 수만큼 늘어납니다. 자바 21에서는 synchronized 안에서 기다리면 운영체제 스레드까지 묶이는데 자바 24에서 대부분 해결되었으므로, 쓰는 자바 버전과 라이브러리를 확인합니다.`,
      keywords: [
        '기다릴 때 놓아줌',
        '계산은 안 빨라짐',
        '풀에 담지 않기',
        '커넥션이 새 병목',
        'synchronized 고정(JDK 21)',
      ],
      sources: [VT, PIN],
    },
    {
      id: 'happens-before',
      level: 'advanced',
      question: 'happens-before란 무엇인가요?',
      answer: `자바 메모리 모델이 약속하는 앞뒤 관계입니다. A가 B보다 happens-before이면 A까지 쓴 값이 B에서 반드시 보입니다. 이 관계가 없으면 컴파일러와 CPU가 순서를 바꿔, 다른 스레드가 옛 값이나 뒤바뀐 순서를 볼 수 있습니다.

같은 잠금을 풀고 잡는 것, volatile 변수에 쓰고 읽는 것, 스레드의 start와 join이 이 관계를 만듭니다.

그래서 volatile 변수에 쓰기 전에 적은 보통 변수의 값도, 그 volatile을 읽은 스레드에 함께 보입니다. 다만 순서와 가시성만 약속하는 것이라 count++ 같은 연산이 원자적이 되지는 않습니다.`,
      keywords: [
        '앞에서 쓴 값이 보인다',
        'synchronized 해제 → 획득',
        'volatile 쓰기 → 읽기',
        'start, join',
        '원자성은 아니다',
      ],
      followUps: ['volatile-vs-synchronized'],
      sources: [
        {
          title: 'Oracle — 자바 언어 명세: happens-before',
          url: 'https://docs.oracle.com/javase/specs/jls/se21/html/jls-17.html#jls-17.4.5',
        },
      ],
    },
  ],
};
