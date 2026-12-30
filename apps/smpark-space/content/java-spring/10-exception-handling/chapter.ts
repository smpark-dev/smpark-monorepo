import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const EXC = {
  title: 'Java 튜토리얼 — Exceptions',
  url: 'https://docs.oracle.com/javase/tutorial/essential/exceptions/index.html',
};
const RUNTIME = {
  title: 'Java 튜토리얼 — 언체크 예외 논쟁',
  url: 'https://docs.oracle.com/javase/tutorial/essential/exceptions/runtime.html',
};
const TWR = {
  title: 'Java 튜토리얼 — try-with-resources',
  url: 'https://docs.oracle.com/javase/tutorial/essential/exceptions/tryResourceClose.html',
};
const JLS11 = {
  title: 'Java 언어 명세 21 — Exceptions',
  url: 'https://docs.oracle.com/javase/specs/jls/se21/html/jls-11.html',
};
const THROWABLE = {
  title: 'Java 21 API — Throwable',
  url: 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Throwable.html',
};
const HANDLER = {
  title: 'Spring — @ExceptionHandler',
  url: 'https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-exceptionhandler.html',
};
const RFC9457 = {
  title: 'RFC 9457 — Problem Details for HTTP APIs',
  url: 'https://datatracker.ietf.org/doc/html/rfc9457',
};

export const exceptionHandling: Chapter = {
  slug: 'exception-handling',
  order: 10,
  title: '예외 처리 — 공사장의 사고 보고',
  summary:
    '체크 예외와 언체크 예외, 잡을 곳과 올릴 곳, 예외 바꾸기와 원인 보존, try-with-resources, 업무 예외 설계',
  importance: 'frequent',
  goals: [
    '체크 예외와 언체크 예외의 차이와 고르는 기준을 말할 수 있습니다.',
    '원인을 잃지 않게 예외를 바꿔 던질 수 있습니다.',
    '업무 예외를 어떻게 나누고 어디서 기록할지 정할 수 있습니다.',
  ],
  minutes: 15,
  prerequisites: '4장(프록시와 @Transactional), 7장(스프링 MVC의 요청 흐름)',
  Note,
  deep: {
    summary:
      '바이트코드의 예외 표를 펼치고, 예외 하나를 만드는 값과 스택이 사라지는 순간을 쟀습니다.',
    minutes: 8,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'checked-vs-unchecked',
      level: 'basic',
      frequent: true,
      must: true,
      question: '체크 예외와 언체크 예외의 차이는 무엇인가요?',
      answer: `체크 예외는 잡거나 throws로 적지 않으면 컴파일되지 않습니다. IOException처럼 코드가 옳아도 일어날 수 있고 부르는 쪽이 대비해야 하는 상황에 씁니다. 언체크 예외는 RuntimeException의 자식으로 강제하지 않으며, 잘못된 인자나 null처럼 대개 코드의 잘못을 나타냅니다. Error는 메모리 부족처럼 손쓰기 어려운 것이라 잡지 않습니다.

실제로는 받아도 할 일이 없는 체크 예외가 층마다 번지는 문제가 있어 스프링 등은 언체크 예외를 씁니다. 부르는 쪽이 다르게 행동할 수 있으면 체크, 아니면 언체크로 고릅니다. @Transactional의 기본 롤백 대상이 언체크라는 차이도 있습니다.`,
      keywords: [
        '컴파일러의 강제',
        'RuntimeException',
        'Error는 잡지 않음',
        '다르게 행동할 수 있나',
        '기본 롤백',
      ],
      followUps: ['where-to-catch'],
      sources: [JLS11, RUNTIME],
    },
    {
      id: 'try-with-resources-why',
      level: 'basic',
      question: 'try-with-resources는 왜 finally보다 나은가요?',
      answer: `AutoCloseable인 자원을 블록이 끝날 때 연 순서의 반대로 저절로 닫아, 빠뜨릴 일이 없고 코드가 짧습니다.

예외도 더 잘 지킵니다. 본문에서 예외가 난 뒤 닫다가 또 예외가 나면, finally로 직접 닫는 코드는 뒤의 예외가 앞의 것을 덮어 원인이 사라집니다. try-with-resources는 본문의 예외를 던지고 닫다가 난 예외는 suppressed로 붙여 둘 다 볼 수 있습니다.`,
      keywords: ['저절로 닫힘', '연 순서의 반대', '첫 예외 보존', 'suppressed'],
      sources: [TWR, THROWABLE],
    },
    {
      id: 'where-to-catch',
      level: 'practical',
      frequent: true,
      question: '예외를 어디에서 잡고, 어디에서 기록해야 하나요?',
      answer: `여기서 할 수 있는 일이 있을 때만 잡습니다. 다시 시도하거나, 대신할 값을 주거나, 그 층에 맞는 예외로 바꾸거나, 사용자에게 알리는 경우입니다. 아니면 그대로 올립니다. 빈 catch로 삼키면 뒤의 코드가 성공한 것처럼 이어져 데이터가 어긋나고 원인도 남지 않습니다.

기록은 마지막으로 처리하는 한 곳에서 합니다. 층마다 기록하고 다시 던지면 같은 사고가 여러 번 찍힙니다. 웹이라면 @ControllerAdvice에서, 배치나 메시지 처리라면 그 진입점에서 남깁니다. 예상한 업무 실패는 낮은 수준으로, 예상 못 한 것은 ERROR와 스택으로 나눕니다.`,
      keywords: ['할 일이 있을 때만', '삼키지 않기', '한 곳에서 기록', '진입점', '로그 수준 구분'],
      followUps: ['wrap-with-cause'],
      sources: [EXC, HANDLER],
    },
    {
      id: 'wrap-with-cause',
      level: 'practical',
      question: '예외를 다른 예외로 바꿔 던질 때 무엇을 지켜야 하나요?',
      answer: `원래 예외를 생성자의 원인으로 꼭 넘깁니다. 빠뜨리면 처음 사고가 난 자리와 까닭이 로그에서 사라집니다. 넘기면 Caused by로 이어져 나오고, 로그는 맨 아래의 Caused by에서 내 코드가 처음 나오는 줄부터 봅니다.

바꾸는 까닭은 아래층의 기술이 위로 새지 않게 하는 것입니다. 저장소가 SQLException을 그대로 던지면 서비스가 DB를 알게 됩니다. 메시지에는 주문 번호처럼 다시 찾을 값을 넣고, 비밀번호 같은 민감한 값은 넣지 않습니다.`,
      keywords: ['원인 넘기기', 'Caused by', '층에 맞는 말', '찾을 수 있는 값', '민감 정보 제외'],
      sources: [THROWABLE, EXC],
    },
    {
      id: 'business-exception-design',
      level: 'advanced',
      question: '업무 예외를 어떻게 설계하시겠어요?',
      answer: `부모 예외 하나에 오류 코드를 두고, 받는 쪽이 다르게 다뤄야 할 때만 자식 클래스를 만듭니다. 화면은 문구가 아니라 코드로 구분하므로 문구를 바꾸거나 번역해도 됩니다. 예외는 HTTP를 모르게 두고, 코드를 상태 코드와 응답으로 바꾸는 일은 @ControllerAdvice가 맡습니다. 응답 모양은 RFC 9457을 따르면 좋습니다.

모든 실패를 예외로 만들지는 않습니다. 검색 결과가 없는 것처럼 흔한 결과는 Optional이나 빈 목록으로 돌려줍니다. 재고 부족 같은 예상한 실패는 ERROR로 남기지 않아 진짜 장애 알림이 묻히지 않게 합니다.`,
      keywords: [
        '오류 코드',
        '필요한 만큼만 나누기',
        'HTTP와 분리',
        '흔한 결과는 값으로',
        '알림 구분',
      ],
      followUps: ['exception-cost'],
      sources: [HANDLER, RFC9457],
    },
    {
      id: 'exception-cost',
      level: 'advanced',
      question: '예외를 흐름 제어에 쓰면 왜 안 좋은가요?',
      answer: `예외 객체를 만들 때 지금까지의 호출 목록을 모두 기록하므로, 호출이 깊을수록 비쌉니다. 반복문에서 자주 일어나는 평범한 결과에 쓰면 느려집니다. 요청마다 한 번쯤이라면 무시할 만합니다.

읽기도 어려워집니다. 어디로 건너뛰는지 코드에 보이지 않고, 넓게 잡으면 진짜 버그까지 정상 결과로 여깁니다. 예상한 결과는 돌려주는 값으로 나타냅니다. 같은 예외가 거듭되면 JVM이 스택을 생략하기도 하므로, 스택 없는 예외가 보이면 앞쪽 로그에서 처음 것을 찾습니다.`,
      keywords: [
        '스택 기록 비용',
        '깊을수록 비쌈',
        '흐름이 안 보임',
        '값으로 돌려주기',
        '스택 생략',
      ],
      sources: [THROWABLE],
    },
  ],
};
