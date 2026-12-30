import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const API = 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java';
const JLS_BOXING = {
  title: 'Java 언어 명세 5장 — 박싱과 언박싱',
  url: 'https://docs.oracle.com/javase/specs/jls/se21/html/jls-5.html',
};
const JLS_LAMBDA = {
  title: 'Java 언어 명세 15장 — 람다',
  url: 'https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html',
};
const OPTIONAL = { title: 'Java 21 API — Optional', url: `${API}/util/Optional.html` };
const COMPARATOR = { title: 'Java 21 API — Comparator', url: `${API}/util/Comparator.html` };
const COMPARABLE = { title: 'Java 21 API — Comparable', url: `${API}/lang/Comparable.html` };
const FUNCTION = {
  title: 'Java 21 API — java.util.function',
  url: `${API}/util/function/package-summary.html`,
};
const TIME = { title: 'Java 21 API — java.time', url: `${API}/time/package-summary.html` };
const ENUM = {
  title: 'Oracle 자바 튜토리얼 — enum',
  url: 'https://docs.oracle.com/javase/tutorial/java/javaOO/enum.html',
};
const ENUMERATED = {
  title: 'Jakarta Persistence — @Enumerated',
  url: 'https://jakarta.ee/specifications/persistence/3.1/apidocs/jakarta.persistence/jakarta/persistence/Enumerated.html',
};

export const javaBasics: Chapter = {
  slug: 'java-basics',
  order: 14,
  title: '자바 기본기 — 선물 포장 가게',
  summary:
    'int와 Integer, 오토박싱, Optional, Comparable과 Comparator, 람다와 함수형 인터페이스, enum',
  importance: 'frequent',
  goals: [
    'int와 Integer의 차이가 만드는 예외와 느린 코드를 설명할 수 있습니다.',
    '정렬 기준을 올바르게 적고, 빼기로 적으면 안 되는 까닭을 압니다.',
    '람다, 함수형 인터페이스, enum을 왜 쓰는지 예를 들어 말할 수 있습니다.',
  ],
  minutes: 14,
  prerequisites: '2장(== 와 equals), 9장(컬렉션과 스트림)',
  Note,
  deep: {
    summary:
      '한 글자 때문에 느려진 반복문, 점도 없이 나는 NullPointerException, 조용히 틀리는 정렬, 밀려 버린 enum 번호를 직접 돌려 봤습니다.',
    minutes: 13,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'int-vs-integer',
      level: 'basic',
      frequent: true,
      question: 'int와 Integer의 차이는 무엇인가요? 오토박싱에서 조심할 점도 말해 주세요.',
      answer: `int는 값 자체를 담는 기본형이고, Integer는 그 값을 담은 객체입니다. 컬렉션에는 객체만 넣을 수 있고, Integer는 null로 "없음"을 나타낼 수 있습니다. 둘 사이는 컴파일러가 저절로 바꿔 주는데 이것이 오토박싱입니다.

조심할 점은 셋입니다. null인 Integer를 int로 꺼내면 NullPointerException이 납니다. 반복문에서 Integer나 Long에 더하면 매번 새 객체를 만들어 느려집니다. 그리고 객체끼리 ==으로 견주면 값이 아니라 같은 객체인지를 보므로 127까지만 우연히 맞습니다.

그래서 기본은 int를 쓰고, 컬렉션에 넣거나 없음이 뜻을 가질 때만 Integer를 씁니다.`,
      keywords: [
        '값 / 객체',
        'null 언박싱의 NPE',
        '반복문의 객체 생성',
        '== 대신 equals',
        '없음이 뜻을 가질 때',
      ],
      followUps: ['primitive-or-wrapper-field'],
      sources: [JLS_BOXING],
    },
    {
      id: 'primitive-or-wrapper-field',
      level: 'practical',
      question: '엔티티나 요청 DTO의 숫자 필드는 int로 하시겠어요, Integer로 하시겠어요?',
      answer: `없음과 0을 구별해야 하는지로 정합니다. int로 받으면 값이 오지 않아도 0이 됩니다. "점수를 안 적음"과 "0점"이 같아지고, 필수 값이 빠졌는지 검사할 수도 없습니다. 그래서 요청 DTO의 필수 값은 Integer로 받아 @NotNull로 검사합니다.

엔티티는 DB의 칸을 따릅니다. NULL을 허용하는 칸이면 Integer, NOT NULL이면 int로 적어 뜻을 드러냅니다. 아직 저장하지 않은 엔티티의 id는 없음이 필요하니 Long으로 둡니다.

계산하는 안쪽 코드에서는 다시 기본형으로 받아, null 확인을 들어오는 문 한곳에서 끝냅니다.`,
      keywords: ['0과 없음', '@NotNull은 래퍼에만 뜻이 있다', 'NULL 허용 칸', '저장 전 id'],
      followUps: ['int-vs-integer'],
      sources: [JLS_BOXING],
    },
    {
      id: 'optional',
      level: 'basic',
      frequent: true,
      question: 'Optional은 왜 쓰고, 어떻게 써야 하나요?',
      answer: `값이 없을 수 있다는 것을 메서드의 타입으로 알리려고 씁니다. null을 돌려주면 받는 쪽이 확인을 빠뜨려 엉뚱한 곳에서 NullPointerException이 납니다. Optional을 돌려주면 꺼내기 전에 없을 때를 정하게 됩니다.

돌려주는 값에만 쓰고 필드나 매개변수에는 쓰지 않습니다. 목록이 없을 때는 빈 목록을 돌려줍니다. 꺼낼 때는 get 대신 orElseThrow, orElseGet, map을 씁니다.

orElse의 괄호 안은 값이 있어도 계산됩니다. 새로 만들거나 조회하는 일이면 orElseGet으로 넘깁니다.`,
      keywords: [
        '없음을 타입으로',
        '돌려주는 값에만',
        '빈 목록',
        'get 대신 orElseThrow',
        'orElse는 늘 계산',
      ],
      followUps: ['orelse-orelseget'],
      sources: [OPTIONAL],
    },
    {
      id: 'orelse-orelseget',
      level: 'practical',
      question:
        '회원을 찾을 때마다 빈 회원이 하나씩 저장됩니다. orElse의 괄호 안에서 새 회원을 저장하고 있다면, 원인은 무엇이고 어떻게 고치나요?',
      answer: `orElse는 평범한 메서드라서 괄호 안을 먼저 계산한 뒤 부릅니다. 회원이 있든 없든 save가 실행되고, 있으면 그 결과를 버릴 뿐입니다. 그래서 찾을 때마다 저장됩니다.

orElseGet(() -> save(새 회원))처럼 함수로 넘기면 없을 때만 실행됩니다. 하는 일을 값이 아니라 함수로 건네기 때문입니다.

상수처럼 이미 있는 값을 줄 때만 orElse를 쓰고, 만들거나 조회하거나 저장하는 일은 orElseGet을 쓴다고 정해 두면 헷갈리지 않습니다.`,
      keywords: ['인자는 먼저 계산된다', '함수로 건네면 나중에', '이미 있는 값만 orElse'],
      followUps: ['optional', 'lambda'],
      sources: [OPTIONAL],
    },
    {
      id: 'comparable-comparator',
      level: 'basic',
      frequent: true,
      question: 'Comparable과 Comparator의 차이는 무엇인가요?',
      answer: `Comparable은 클래스 자신이 가진 기본 순서입니다. compareTo를 구현하며 한 가지만 둘 수 있습니다. 숫자나 날짜처럼 누구나 같은 순서로 보는 것에 씁니다.

Comparator는 밖에서 건네는 기준입니다. compare를 구현하며 가격순, 이름순처럼 여러 개를 만들 수 있고, 내가 고칠 수 없는 클래스도 정렬할 수 있습니다. comparing과 thenComparing으로 이어 적습니다.

둘 다 앞이 작으면 음수, 같으면 0, 크면 양수를 돌려줍니다. 빼기로 구현하면 큰 수에서 넘쳐 순서가 뒤집히므로 Integer.compare를 씁니다.`,
      keywords: ['안의 기본 순서 / 밖의 기준', 'compareTo / compare', '여러 기준', '빼기 금지'],
      followUps: ['comparator-contract'],
      sources: [COMPARABLE, COMPARATOR],
    },
    {
      id: 'comparator-contract',
      level: 'advanced',
      question:
        '정렬이 가끔 "Comparison method violates its general contract!" 예외를 던집니다. 무엇을 보시겠어요?',
      answer: `비교가 앞뒤가 안 맞는다는 뜻입니다. a가 b보다 작으면 b는 a보다 커야 하고, a가 b보다, b가 c보다 작으면 a는 c보다 작아야 합니다. 정렬이 이것을 우연히 알아챘을 때만 예외가 나므로, 데이터에 따라 가끔 보입니다. 예외가 없는 날에도 순서가 틀렸을 수 있습니다.

비교 코드에서 셋을 봅니다. 빼기로 견줘 넘치지 않는지, null이나 같은 값을 한쪽으로만 돌려주지 않는지, 정렬하는 동안 다른 스레드가 값을 바꾸지 않는지입니다.

고칠 때는 Comparator.comparing과 nullsLast처럼 만들어진 것을 이어 쓰고, 무작위 데이터로 a와 b를 바꿔 넣었을 때 부호가 반대인지 테스트합니다.`,
      keywords: [
        '앞뒤가 맞는 비교',
        '우연히 알아챌 때만',
        '넘침, null, 도중에 바뀜',
        '부호가 반대인지 테스트',
      ],
      followUps: ['comparable-comparator'],
      sources: [COMPARATOR],
    },
    {
      id: 'lambda',
      level: 'basic',
      frequent: true,
      question: '람다와 함수형 인터페이스를 설명해 주세요.',
      answer: `람다는 이름 없는 짧은 함수로, 일하는 방법을 값처럼 건네려고 씁니다. 함수형 인터페이스는 추상 메서드가 하나뿐인 인터페이스이고, 람다가 들어가는 자리입니다. 하나뿐이라 어느 메서드인지 적지 않아도 컴파일러가 압니다.

자주 쓰는 것은 java.util.function에 있습니다. 조건은 Predicate, 바꾸기는 Function, 만들어 주기는 Supplier, 받아서 쓰기는 Consumer입니다. 이미 있는 메서드를 가리키기만 하면 메서드 참조로 줄입니다.

직접 만들 때는 @FunctionalInterface를 붙여, 누가 메서드를 더 넣으면 컴파일러가 막게 합니다.`,
      keywords: [
        '일하는 방법을 값처럼',
        '추상 메서드 하나',
        'Predicate, Function, Supplier, Consumer',
        '메서드 참조',
      ],
      followUps: ['effectively-final', 'lambda-vs-anonymous'],
      sources: [FUNCTION, JLS_LAMBDA],
    },
    {
      id: 'effectively-final',
      level: 'practical',
      question: '람다 안에서 바깥의 지역 변수를 바꿀 수 없는 까닭은 무엇인가요?',
      answer: `람다는 바깥 변수를 가리키는 것이 아니라 값을 베껴 가기 때문입니다. 지역 변수는 메서드가 끝나면 스택과 함께 사라지는데, 람다는 나중에 다른 스레드에서 실행될 수도 있습니다. 베낀 값과 원래 값이 달라지면 헷갈리므로, 한 번 정한 뒤 바뀌지 않는 변수만 쓰게 막았습니다.

필드는 객체가 힙에 있어서 바꿀 수 있지만, 여러 스레드가 함께 바꾸면 값이 어긋납니다.

바깥 변수에 더해 가며 세고 싶다면 방법을 바꿉니다. 스트림의 count, sum, reduce로 결과를 돌려받으면 바꿀 변수가 필요 없습니다. 배열 한 칸에 담아 피하는 방법은 병렬로 돌 때 틀립니다.`,
      keywords: ['값을 베껴 간다', '스택은 사라진다', 'effectively final', 'reduce로 돌려받기'],
      followUps: ['lambda'],
      sources: [JLS_LAMBDA],
    },
    {
      id: 'lambda-vs-anonymous',
      level: 'advanced',
      question: '익명 클래스와 람다는 어떻게 다른가요?',
      answer: `익명 클래스는 이름 없는 클래스를 새로 만들고, 람다는 함수 하나를 적습니다. 그래서 안에서 쓰는 this가 다릅니다. 람다에서는 바깥 객체, 익명 클래스에서는 그 익명 객체 자신입니다.

만들어지는 방법도 다릅니다. 익명 클래스는 컴파일할 때 클래스 파일이 하나씩 생기지만, 람다는 invokedynamic으로 적혀 처음 실행될 때 JVM이 만듭니다. 바깥 값을 쓰지 않는 람다는 같은 객체를 다시 쓰기도 합니다.

람다는 추상 메서드가 하나인 인터페이스에만 쓸 수 있습니다. 메서드가 둘 이상이거나 추상 클래스를 이어받거나 상태가 필요하면 익명 클래스나 이름 있는 클래스를 씁니다.`,
      keywords: ['this가 가리키는 것', '클래스 파일 / invokedynamic', '메서드 하나일 때만'],
      followUps: ['lambda'],
      sources: [JLS_LAMBDA],
    },
    {
      id: 'why-enum',
      level: 'basic',
      question: '상수를 int나 String 대신 enum으로 적으면 무엇이 좋은가요?',
      answer: `정해진 값만 받을 수 있습니다. String이면 오타나 없는 값도 들어오고 돌려 봐야 알지만, enum은 컴파일할 때 걸립니다.

값에 딸린 정보와 규칙을 함께 둘 수 있습니다. 자바의 enum은 객체라서 요금 같은 필드와 계산 메서드를 가집니다. 여기저기 흩어질 if가 한곳에 모입니다.

switch 식으로 적으면 새 값을 더했을 때 처리를 빠뜨린 곳을 컴파일러가 알려 줍니다. 다만 값을 늘릴 때마다 배포해야 하므로, 운영하면서 자주 바꾸는 목록이라면 DB 표가 어울립니다.`,
      keywords: ['컴파일할 때 걸린다', '필드와 메서드', '빠뜨린 경우 알림', '자주 바뀌면 DB 표'],
      followUps: ['enum-in-db'],
      sources: [ENUM],
    },
    {
      id: 'enum-in-db',
      level: 'practical',
      question: 'enum을 DB에 저장할 때 무엇을 조심하나요?',
      answer: `순서 번호로 저장하지 않습니다. JPA는 따로 적지 않으면 ordinal, 곧 몇 번째에 적혔는지를 저장합니다. 나중에 가운데나 앞에 값을 끼워 넣으면 예전 데이터가 모두 다른 뜻으로 읽힙니다. 오류가 나지 않아 늦게 발견됩니다.

@Enumerated(EnumType.STRING)으로 이름을 저장합니다. 이때는 이름을 바꾸면 못 읽으니, 이름을 바꿀 때 데이터도 함께 고칩니다. 이름과 저장 값을 떼어 놓고 싶으면 코드 값을 필드로 두고 변환기(AttributeConverter)를 씁니다.

이미 번호로 저장된 표라면 새 값은 맨 뒤에만 더하고, 문자열 칸을 새로 만들어 옮깁니다.`,
      keywords: [
        'ordinal은 자리 번호',
        '끼워 넣으면 뜻이 바뀐다',
        'EnumType.STRING',
        'AttributeConverter',
      ],
      followUps: ['why-enum'],
      sources: [ENUMERATED],
    },
    {
      id: 'local-datetime-instant',
      level: 'practical',
      question: 'LocalDateTime, ZonedDateTime, Instant는 각각 언제 쓰나요?',
      answer: `LocalDateTime은 달력과 벽시계의 시각이라 어느 나라인지 모릅니다. ZonedDateTime은 거기에 지역을 붙인 것이고, Instant는 세계 어디서나 같은 한 순간입니다.

결제나 로그처럼 이미 일어난 일은 Instant로 저장하고 보여 줄 때 지역 시각으로 바꿉니다. LocalDateTime으로 저장하면 서버의 시간대가 바뀌는 순간 어긋납니다. 생일처럼 시각이 없는 것은 LocalDate입니다.

앞으로의 약속은 반대입니다. "내년 3월 1일 뉴욕 오전 9시"는 서머타임 규칙이 바뀔 수 있으니, 그 지역의 시각과 지역 이름을 함께 저장합니다.`,
      keywords: [
        '어디의 시각인가',
        '일어난 일은 Instant',
        '날짜만은 LocalDate',
        '앞날의 약속은 지역과 함께',
      ],
      sources: [TIME],
    },
  ],
};
