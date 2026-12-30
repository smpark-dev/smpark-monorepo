import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const DISPATCHER = {
  title: 'Spring — DispatcherServlet',
  url: 'https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-servlet.html',
};
const SEQUENCE = {
  title: 'Spring — 요청 처리 순서',
  url: 'https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-servlet/sequence.html',
};
const INTERCEPTOR = {
  title: 'Spring — Interception',
  url: 'https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-servlet/handlermapping-interceptor.html',
};
const EXCEPTION = {
  title: 'Spring — @ExceptionHandler',
  url: 'https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-exceptionhandler.html',
};
const PROBLEM = {
  title: 'Spring — Error Responses(ProblemDetail)',
  url: 'https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-ann-rest-exceptions.html',
};
const BODY = {
  title: 'Spring — @RequestBody',
  url: 'https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-methods/requestbody.html',
};
const FILTERS = {
  title: 'Spring — Filters',
  url: 'https://docs.spring.io/spring-framework/reference/web/webmvc/filters.html',
};
const VTHREADS = {
  title: 'Java 21 — Virtual Threads',
  url: 'https://docs.oracle.com/en/java/javase/21/core/virtual-threads.html',
};

export const springMvcRequest: Chapter = {
  slug: 'spring-mvc-request',
  order: 7,
  title: '스프링 MVC의 요청 흐름 — 종합병원에 온 환자',
  summary:
    'DispatcherServlet, 값 바인딩과 메시지 컨버터, 필터와 인터셉터와 AOP의 자리, 예외 처리, 스레드 풀',
  importance: 'frequent',
  goals: [
    '요청이 컨트롤러에 닿고 응답이 나가기까지를 순서대로 말할 수 있습니다.',
    '필터, 인터셉터, AOP 가운데 알맞은 것을 고를 수 있습니다.',
    '오류 코드를 보고 어느 자리에서 끝났는지 짚을 수 있습니다.',
  ],
  minutes: 19,
  prerequisites: '3장(스프링 IoC와 DI), 네트워크의 "주소창에 URL을 치면" 장',
  Note,
  deep: {
    summary:
      '작은 스프링 앱에 표시를 심고 요청을 보내, 어느 자리에서 무엇이 불리는지 기록했습니다.',
    minutes: 10,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'request-lifecycle',
      level: 'basic',
      frequent: true,
      must: true,
      question: '스프링 MVC에서 요청이 처리되는 과정을 설명해 주세요.',
      answer: `톰캣이 스레드를 배정하고 요청은 필터들을 지나 DispatcherServlet에 옵니다. HandlerMapping이 주소와 메서드로 컨트롤러를 찾고, 인터셉터의 preHandle을 거친 뒤 HandlerAdapter가 매개변수를 채워 컨트롤러를 부릅니다.

@ResponseBody면 돌려준 객체를 메시지 컨버터가 JSON으로 바꿔 쓰고, 화면 이름이면 ViewResolver가 화면을 찾아 그립니다. 예외가 나면 @ExceptionHandler가 응답으로 바꿉니다. 끝으로 인터셉터의 afterCompletion이 불리고 필터를 거꾸로 빠져나갑니다.`,
      keywords: [
        '필터 → DispatcherServlet',
        'HandlerMapping',
        'HandlerAdapter',
        '메시지 컨버터·ViewResolver',
        'afterCompletion',
      ],
      followUps: ['filter-interceptor-aop'],
      sources: [DISPATCHER, SEQUENCE],
    },
    {
      id: 'controller-vs-rest',
      level: 'basic',
      question: '@Controller와 @RestController의 차이는 무엇인가요?',
      answer: `@RestController는 @Controller에 @ResponseBody를 더한 것입니다. @Controller의 메서드가 문자열을 돌려주면 화면 이름으로 보고 ViewResolver가 화면을 찾습니다. @ResponseBody가 있으면 돌려준 값을 응답 본문으로 보고 메시지 컨버터가 바꿔 씁니다. 객체면 보통 Jackson이 JSON으로 만듭니다.

한 컨트롤러에서 화면과 데이터를 함께 줘야 하면 @Controller를 쓰고 필요한 메서드에만 @ResponseBody를 붙입니다. 상태 코드나 헤더를 정하려면 ResponseEntity로 돌려줍니다.`,
      keywords: ['@ResponseBody 포함', '화면 이름 vs 본문', 'Jackson', 'ResponseEntity'],
      sources: [DISPATCHER, BODY],
    },
    {
      id: 'filter-interceptor-aop',
      level: 'practical',
      frequent: true,
      must: true,
      question: '필터, 인터셉터, AOP는 어떻게 다르고 언제 쓰나요?',
      answer: `필터는 서블릿 표준으로 DispatcherServlet 앞에 있어 스프링 MVC에 닿기 전의 모든 요청을 봅니다. 요청과 응답 객체를 감싸 바꿀 수 있어 보안, CORS, 요청 번호에 씁니다. 인터셉터는 DispatcherServlet 안에서 컨트롤러 앞뒤에 불리고, 어떤 컨트롤러 메서드가 처리할지 압니다. 메서드에 붙은 표시를 읽어 로그인을 확인하는 일에 맞습니다.

AOP는 웹과 상관없이 빈의 메서드 앞뒤에 끼어듭니다. 인자와 돌려준 값을 다룰 수 있어 트랜잭션이나 실행 시간 재기에 씁니다. 필터의 예외는 @ControllerAdvice가 받지 못한다는 것도 차이입니다.`,
      keywords: [
        '서블릿 앞',
        '어떤 컨트롤러인지 앎',
        '빈 메서드',
        '요청 객체 교체',
        '필터 예외는 별도',
      ],
      followUps: ['exception-handler'],
      sources: [FILTERS, INTERCEPTOR],
    },
    {
      id: 'exception-handler',
      level: 'practical',
      frequent: true,
      question: 'API의 예외 처리를 어떻게 구성하나요?',
      answer: `@RestControllerAdvice 한곳에서 예외를 상태 코드와 정해진 모양의 응답으로 바꿉니다. 업무 예외는 오류 코드를 가진 부모 예외로 묶고, 값 검사 실패와 JSON 해석 실패는 400으로, 나머지는 500으로 처리합니다. 모양은 표준인 ProblemDetail을 쓰면 됩니다.

500의 응답에는 예외 메시지나 스택을 넣지 않고, 로그를 찾을 수 있는 요청 번호만 줍니다. 필터에서 난 예외는 여기 오지 않으므로 시큐리티의 401과 403은 AuthenticationEntryPoint와 AccessDeniedHandler에서 같은 모양으로 맞춥니다.`,
      keywords: [
        '@RestControllerAdvice',
        '오류 코드',
        'ProblemDetail',
        '속내용 숨기기',
        '시큐리티는 따로',
      ],
      sources: [EXCEPTION, PROBLEM],
    },
    {
      id: 'bad-request-no-log',
      level: 'advanced',
      question: '클라이언트는 400을 받았다는데 컨트롤러 로그가 없습니다. 무엇을 보나요?',
      answer: `컨트롤러를 부르기 전에 매개변수를 채우다 끝난 것입니다. JSON 문법이 틀렸거나 필드의 타입이 다르면 HttpMessageNotReadableException, 주소나 쿼리의 값을 바꾸지 못하면 MethodArgumentTypeMismatchException, @Valid에 걸리면 MethodArgumentNotValidException입니다.

@RestControllerAdvice에서 이 예외들을 받아 어느 필드가 왜 틀렸는지 응답과 로그에 남깁니다. 로그 수준을 DEBUG로 올리면 스프링이 어떤 예외로 처리했는지 볼 수 있습니다. 본문 전체를 로그에 남기는 것은 개인정보가 섞일 수 있어 피합니다.`,
      keywords: ['매개변수 채우다 실패', 'JSON 해석', '타입 변환', '@Valid', '필드별 메시지'],
      sources: [BODY, PROBLEM],
    },
    {
      id: 'thread-exhaustion',
      level: 'advanced',
      question: '외부 API가 느려지자 관계없는 요청까지 모두 느려졌습니다. 왜 그렇고 어떻게 막나요?',
      answer: `요청마다 톰캣 스레드 하나가 응답까지 묶이기 때문입니다. 외부 API를 기다리는 요청이 스레드 풀을 모두 차지하면 다른 요청은 줄에서 기다립니다. CPU는 낮은데 응답이 느리고, 스레드 덤프에서 많은 스레드가 같은 호출에 서 있습니다.

연결과 응답에 짧은 시간 제한을 두고, 그 API에 동시에 보낼 수 있는 수를 제한해 풀 전체를 못 차지하게 합니다. 실패가 이어지면 서킷 브레이커로 바로 실패시킵니다. 가상 스레드를 쓰면 기다리는 스레드는 싸지지만 DB 커넥션 같은 다른 한도는 그대로이므로, 트랜잭션 안에서 외부를 부르지 않는 것이 함께 필요합니다.`,
      keywords: [
        '스레드가 응답까지 묶임',
        '시간 제한',
        '동시 호출 수 제한',
        '서킷 브레이커',
        '가상 스레드의 한계',
      ],
      sources: [VTHREADS, DISPATCHER],
    },
    {
      id: 'web-server-vs-was',
      level: 'basic',
      frequent: true,
      question: '웹 서버와 WAS의 차이는 무엇인가요? 서블릿 컨테이너는 무엇을 하나요?',
      answer: `웹 서버는 HTML, 이미지처럼 만들어 둔 정적 파일을 주고, WAS는 애플리케이션 코드를 실행해 동적인 응답을 만듭니다. Nginx와 톰캣이 대표적입니다.

앞에 웹 서버를 두면 HTTPS 처리, 정적 파일, 여러 WAS로 나누기를 맡길 수 있고 WAS는 코드 실행에 집중합니다. 스프링 부트는 톰캣을 내장해 혼자서도 돌지만 보통 앞에 로드밸런서나 Nginx를 둡니다.

서블릿 컨테이너는 HTTP 메시지를 요청 객체로 바꾸고 스레드를 배정하며, 서블릿의 init, service, destroy를 부릅니다. 서블릿은 한 객체를 여러 스레드가 함께 쓰므로 필드에 요청별 상태를 두면 안 됩니다.`,
      keywords: [
        '정적 파일 / 코드 실행',
        'Nginx / 톰캣',
        '앞단에 두는 이유',
        'init, service, destroy',
        '서블릿은 하나, 스레드는 여럿',
      ],
      followUps: ['request-lifecycle'],
      sources: [
        {
          title: 'Jakarta Servlet 명세',
          url: 'https://jakarta.ee/specifications/servlet/6.0/jakarta-servlet-spec-6.0',
        },
      ],
    },
  ],
};
