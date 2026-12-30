import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const JVMS = {
  title: 'JVM 명세 21 — The Structure of the JVM',
  url: 'https://docs.oracle.com/javase/specs/jvms/se21/html/jvms-2.html',
};
const GC_INTRO = {
  title: 'Oracle — HotSpot GC 튜닝 가이드',
  url: 'https://docs.oracle.com/en/java/javase/21/gctuning/introduction-garbage-collection-tuning.html',
};
const G1 = {
  title: 'Oracle — Garbage-First (G1) Collector',
  url: 'https://docs.oracle.com/en/java/javase/21/gctuning/garbage-first-g1-garbage-collector1.html',
};
const GENERATIONS = {
  title: 'Oracle — Garbage Collector Implementation(세대)',
  url: 'https://docs.oracle.com/en/java/javase/21/gctuning/garbage-collector-implementation.html',
};
const ERGO = {
  title: 'Oracle — Ergonomics(기본 GC와 힙 크기)',
  url: 'https://docs.oracle.com/en/java/javase/21/gctuning/ergonomics.html',
};

export const jvmMemory: Chapter = {
  slug: 'jvm-memory',
  order: 1,
  title: 'JVM과 메모리 — 여러 요리사가 일하는 주방',
  summary:
    '바이트코드와 JIT, 스택과 힙, 가비지 컬렉션이 고르는 기준, 세대별 GC, 컨테이너에서의 메모리',
  importance: 'core',
  goals: [
    '스택과 힙에 무엇이 들어가고 언제 비워지는지 설명할 수 있습니다.',
    '가비지 컬렉션이 무엇을 쓰레기로 보는지, 그런데도 왜 메모리가 새는지 말할 수 있습니다.',
    '메모리 부족으로 죽은 자바 서버에서 무엇부터 볼지 알 수 있습니다.',
  ],
  minutes: 19,
  prerequisites:
    '자바 문법을 조금 알면 좋습니다. 운영체제의 "프로세스와 스레드" 장을 먼저 읽으면 쉽습니다.',
  Note,
  deep: {
    summary: '바이트코드를 읽고, 객체 2억 개를 만들며 GC 기록을 보고, 메모리를 일부러 새게 합니다.',
    minutes: 12,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'stack-vs-heap',
      level: 'basic',
      frequent: true,
      question: 'JVM의 스택과 힙은 어떻게 다른가요?',
      answer: `스택은 스레드마다 하나씩 있고, 메서드를 부를 때마다 지역 변수와 매개변수, 돌아갈 곳을 담은 프레임이 쌓입니다. 메서드가 끝나면 바로 사라집니다. 힙은 모든 스레드가 함께 쓰며 객체와 배열이 놓이고, 가비지 컬렉터가 나중에 비웁니다.

지역 변수가 객체를 다루면 스택에는 참조가, 힙에는 객체가 있습니다. 그래서 기본형 지역 변수는 다른 스레드가 건드릴 수 없지만, 힙의 객체를 함께 쓰면 동기화가 필요합니다. 스택이 넘치면 StackOverflowError, 힙이 차면 OutOfMemoryError가 납니다.`,
      keywords: [
        '스레드마다 vs 함께',
        '지역 변수·참조 vs 객체',
        '끝나면 바로 vs GC',
        '스레드 안전',
        '각각의 오류',
      ],
      followUps: ['gc-reachability'],
      sources: [JVMS],
    },
    {
      id: 'gc-reachability',
      level: 'basic',
      frequent: true,
      must: true,
      question: '가비지 컬렉션은 무엇을 쓰레기로 판단하나요?',
      answer: `스택의 지역 변수, static 필드, 실행 중인 스레드 같은 GC 루트에서 참조를 따라가며 닿는 객체를 살아 있는 것으로 봅니다. 닿지 않는 객체는 모두 치웁니다. 참조 개수를 세는 방식이 아니므로, 두 객체가 서로 가리키고 있어도 루트에서 닿지 않으면 치워집니다.

대신 더 쓰지 않을 객체라도 참조가 남아 있으면 치우지 못합니다. static 맵에 넣고 빼지 않거나, 리스너를 등록하고 풀지 않거나, 스레드 풀에서 ThreadLocal을 지우지 않는 것이 흔한 누수입니다.`,
      keywords: [
        'GC 루트',
        '닿을 수 있는지',
        '순환 참조도 치움',
        '참조가 남으면 누수',
        'static·ThreadLocal',
      ],
      followUps: ['find-leak'],
      sources: [JVMS, GC_INTRO],
    },
    {
      id: 'generational',
      level: 'practical',
      frequent: true,
      question: '영 영역과 올드 영역으로 나누는 까닭과, GC가 도는 과정을 설명해 주세요.',
      answer: `대부분의 객체는 만들어진 직후 버려진다는 관찰에 기댄 것입니다. 새 객체를 두는 영 영역만 자주 비우면 적은 일로 많은 메모리를 되찾습니다.

새 객체는 에덴에 놓입니다. 에덴이 차면 마이너 GC가 살아 있는 객체만 서바이버로 옮기고 에덴을 비웁니다. 드는 시간은 살아남은 양에 비례해 짧습니다. 여러 번 살아남은 객체는 올드 영역으로 옮깁니다. 올드 영역이 차면 더 넓은 곳을 살펴야 해 오래 걸립니다. 객체를 옮기는 동안에는 애플리케이션 스레드가 멈추는데, 이것이 스톱 더 월드입니다.`,
      keywords: [
        '대부분 금방 버려짐',
        '에덴 → 서바이버 → 올드',
        '살아남은 양에 비례',
        '스톱 더 월드',
      ],
      followUps: ['choose-gc'],
      sources: [GENERATIONS, GC_INTRO],
    },
    {
      id: 'container-oom',
      level: 'practical',
      question:
        '컨테이너에서 자바 서버가 오류 로그도 없이 종료 코드 137로 죽습니다. 어떻게 보나요?',
      answer: `137은 SIGKILL로 죽었다는 뜻으로, 대개 컨테이너가 메모리 한도를 넘어 리눅스가 끝낸 것입니다. 자바가 OutOfMemoryError를 낸 것이 아니라서 자바 로그가 없습니다.

자바가 쓰는 메모리는 힙만이 아닙니다. 스레드 스택, 메타스페이스, JIT이 만든 코드, 직접 버퍼가 더해집니다. 힙을 한도와 같게 잡으면 넘칩니다. MaxRAMPercentage를 70 안팎으로 두고 나머지를 남깁니다. 반대로 정하지 않으면 기본이 메모리의 4분의 1이라 힙이 너무 작을 수 있습니다. 스레드 수가 지나치지 않은지도 보고, 힙 밖의 사용량은 Native Memory Tracking으로 확인합니다.`,
      keywords: [
        '137 = SIGKILL',
        '한도를 넘어 리눅스가 종료',
        '힙 밖의 메모리',
        'MaxRAMPercentage',
        '기본 힙은 4분의 1',
      ],
      followUps: ['find-leak'],
      sources: [ERGO],
    },
    {
      id: 'find-leak',
      level: 'advanced',
      question: '메모리 누수가 의심될 때 어떻게 확인하고 찾나요?',
      answer: `GC 직후에 남는 힙 사용량을 시간 순서로 봅니다. 사용량이 오르내리는 것은 정상이지만, GC 뒤의 바닥이 계속 올라가면 누수입니다.

그다음 힙 덤프를 시간 간격을 두고 두 번 떠서 비교합니다. 분석 도구에서 수가 계속 느는 클래스와, 그 객체를 붙잡고 있는 참조의 경로를 GC 루트까지 거슬러 올라갑니다. 덤프를 뜨는 동안 서버가 멈추므로 요청을 받지 않게 빼 두고 하며, 개인정보가 들어 있으니 보관에 조심합니다. 미리 HeapDumpOnOutOfMemoryError를 켜 두면 죽는 순간의 덤프가 남습니다.`,
      keywords: [
        'GC 뒤의 바닥',
        '힙 덤프 두 번 비교',
        'GC 루트까지의 경로',
        '뜨는 동안 멈춤',
        '개인정보',
      ],
      sources: [GC_INTRO],
    },
    {
      id: 'choose-gc',
      level: 'advanced',
      question: 'G1과 ZGC는 어떻게 다르고, 언제 바꾸는 것이 좋을까요?',
      answer: `G1은 힙을 같은 크기의 구역으로 나누고, 목표로 한 멈춤 시간 안에서 쓰레기가 많은 구역부터 치웁니다. 처리량과 멈춤 시간의 균형이 좋아 대부분의 서버에 맞습니다. ZGC는 표시와 옮기기를 애플리케이션과 동시에 해서, 힙이 커도 멈춤이 보통 1ms 아래입니다. 대신 동시에 일하느라 CPU를 더 쓰고 메모리에 여유가 있어야 합니다.

느린 응답이 정말 GC 때문인지 GC 로그로 먼저 확인합니다. 대개는 객체를 너무 많이 만드는 코드나 작은 힙이 원인입니다. 그것을 고쳐도 멈춤이 목표를 넘고 CPU에 여유가 있을 때 ZGC로 바꿔 견줍니다. CPU가 하나이거나 메모리가 작은 컨테이너에서는 Serial이 저절로 골라진다는 것도 확인합니다.`,
      keywords: [
        '구역·목표 멈춤 시간',
        '동시에 치우기',
        'CPU와 메모리를 더 씀',
        'GC 로그로 먼저 확인',
        '작은 컨테이너는 Serial',
      ],
      sources: [G1, ERGO],
    },
    {
      id: 'jvm-memory-areas',
      level: 'basic',
      frequent: true,
      must: true,
      question: 'JVM의 메모리 구조를 설명해 주세요. 클래스 로더는 무엇을 하나요?',
      answer: `모든 스레드가 함께 쓰는 힙과 메서드 영역, 스레드마다 따로인 스택, PC 레지스터, 네이티브 메서드 스택으로 나뉩니다. 힙에는 객체가, 메서드 영역에는 클래스 정보와 바이트코드가 있습니다. HotSpot에서는 자바 8부터 메서드 영역을 메타스페이스에 둡니다.

스택에는 메서드를 부를 때마다 프레임이 쌓이고, PC 레지스터는 지금 실행하는 명령의 위치를 기억합니다.

클래스 로더는 클래스가 처음 쓰일 때 바이트코드를 읽어 올립니다. 로딩, 링크, 초기화 순서입니다. 부모 로더에게 먼저 맡기는 위임 방식이라 핵심 클래스를 가짜로 바꿔치기할 수 없습니다.`,
      keywords: [
        '공유: 힙, 메서드 영역',
        '스레드별: 스택, PC 레지스터',
        '메타스페이스',
        '로딩 → 링크 → 초기화',
        '부모 위임',
      ],
      followUps: ['stack-vs-heap'],
      sources: [
        {
          title: 'Oracle — JVM 명세: 런타임 데이터 영역',
          url: 'https://docs.oracle.com/javase/specs/jvms/se21/html/jvms-2.html#jvms-2.5',
        },
      ],
    },
    {
      id: 'pass-by-value',
      level: 'basic',
      frequent: true,
      question: '자바는 값에 의한 전달인가요, 참조에 의한 전달인가요?',
      answer: `항상 값에 의한 전달입니다. 기본형은 값이, 객체는 객체를 가리키는 참조의 값이 복사되어 넘어갑니다.

복사된 참조도 같은 객체를 가리키므로, 메서드 안에서 객체의 필드를 바꾸면 밖에서도 보입니다. 하지만 매개변수에 새 객체를 대입하는 것은 그 메서드의 지역 변수만 바꾸므로 밖에는 영향이 없습니다.

참조에 의한 전달이라면 대입까지 밖에 보여야 하는데 그렇지 않다는 것이 근거입니다.`,
      keywords: [
        '항상 값에 의한 전달',
        '참조의 값을 복사',
        '필드 변경은 보인다',
        '대입은 안 보인다',
      ],
      sources: [
        {
          title: 'Oracle — 자바 언어 명세: 매개변수',
          url: 'https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.4.1',
        },
      ],
    },
  ],
};
