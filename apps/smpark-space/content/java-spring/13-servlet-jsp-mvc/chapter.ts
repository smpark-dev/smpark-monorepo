import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const SERVLET_SPEC = {
  title: 'Jakarta Servlet 6.0 명세',
  url: 'https://jakarta.ee/specifications/servlet/6.0/jakarta-servlet-spec-6.0.html',
};
const PAGES_SPEC = {
  title: 'Jakarta Pages 3.1 명세',
  url: 'https://jakarta.ee/specifications/pages/3.1/jakarta-server-pages-spec-3.1.html',
};
const MDN_REDIRECT = {
  title: 'MDN — HTTP 리다이렉트',
  url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Redirections',
};
const MDN_303 = {
  title: 'MDN — 303 See Other',
  url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/303',
};
const FRONT_CONTROLLER = {
  title: 'Martin Fowler — Front Controller',
  url: 'https://martinfowler.com/eaaCatalog/frontController.html',
};
const GUI_ARCH = {
  title: 'Martin Fowler — GUI Architectures',
  url: 'https://martinfowler.com/eaaDev/uiArchs.html',
};
const OWASP_XSS = {
  title: 'OWASP — XSS 막기',
  url: 'https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html',
};
const BOOT_JSP = {
  title: 'Spring Boot — 서블릿 웹 앱(JSP의 제한)',
  url: 'https://docs.spring.io/spring-boot/reference/web/servlet.html',
};

export const servletJspMvc: Chapter = {
  slug: 'servlet-jsp-mvc',
  order: 13,
  title: '서블릿·JSP와 MVC — 세탁소의 하루',
  summary: '서블릿의 생애와 스레드, JSP, 모델 1·모델 2와 MVC, forward와 redirect, 네 가지 스코프',
  importance: 'frequent',
  goals: [
    '서블릿이 하나뿐인데 여러 손님을 받는 방법과 조심할 점을 설명할 수 있습니다.',
    'MVC로 나누는 까닭을 예를 들어 말할 수 있습니다.',
    'forward와 redirect를 구분하고, 저장한 뒤 리다이렉트하는 까닭을 압니다.',
  ],
  minutes: 14,
  prerequisites: '7장(스프링 MVC의 요청 흐름), HTTP 기초',
  Note,
  deep: {
    summary:
      '톰캣을 직접 띄워 남의 이름이 나오는 서블릿, 자바로 바뀐 JSP, 새로고침으로 세 번 저장되는 모습을 확인했습니다.',
    minutes: 14,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'servlet-lifecycle',
      level: 'basic',
      frequent: true,
      question: '서블릿의 생애를 설명하고, 필드에 요청 값을 두면 안 되는 까닭을 말해 주세요.',
      answer: `컨테이너가 서블릿 객체를 하나 만들고 init을 한 번 부릅니다. 그 뒤로는 요청마다 스레드를 하나 붙여 service를 부르고, 그 안에서 doGet이나 doPost가 실행됩니다. 내릴 때 destroy를 한 번 부릅니다.

객체는 하나인데 스레드는 여럿이라, 필드에 요청 값을 두면 여러 요청이 같은 칸을 함께 씁니다. 한 사람의 이름을 적어 둔 사이에 다른 요청이 덮어써서 남의 정보가 나갈 수 있습니다. 혼자 시험할 때는 드러나지 않습니다.

그래서 요청마다 다른 값은 메서드 안의 변수에 둡니다. 스프링의 싱글톤 빈도 같은 규칙을 따릅니다.`,
      keywords: [
        'init 한 번, service 요청마다, destroy 한 번',
        '객체 하나, 스레드 여럿',
        '필드는 함께 쓴다',
        '지역 변수',
        '싱글톤 빈도 같다',
      ],
      followUps: ['jsp-is-servlet'],
      sources: [SERVLET_SPEC],
    },
    {
      id: 'mvc-pattern',
      level: 'basic',
      frequent: true,
      must: true,
      question: 'MVC 패턴이란 무엇이고, 왜 나누나요?',
      answer: `요청을 받는 컨트롤러, 업무 규칙과 데이터를 맡은 모델, 화면을 그리는 뷰로 나누는 것입니다. 컨트롤러가 요청을 읽어 모델에 일을 시키고, 결과를 뷰에 넘겨 그리게 합니다.

나누는 까닭은 고치는 이유가 서로 다르기 때문입니다. 디자인이 바뀌면 뷰만, 할인 규칙이 바뀌면 모델만 고칩니다. 화면 없이 규칙을 시험할 수 있고, JSP를 리액트로 바꿔도 모델은 그대로 씁니다.

흔한 실수는 컨트롤러에 업무 규칙을 길게 적는 것입니다. 파일만 나눴을 뿐 얻는 것이 없으므로, 규칙은 서비스와 도메인 객체로 옮깁니다.`,
      keywords: [
        '받는 일, 업무, 화면',
        '고치는 까닭이 다르다',
        '화면 없이 테스트',
        '컨트롤러를 얇게',
      ],
      followUps: ['model1-model2', 'mvc-mvvm'],
      sources: [GUI_ARCH],
    },
    {
      id: 'model1-model2',
      level: 'basic',
      question: '모델 1과 모델 2의 차이는 무엇인가요?',
      answer: `모델 1은 JSP가 요청을 받고, DB에 다녀오고, 화면까지 그리는 방식입니다. 몇 장짜리 화면은 빨리 만들지만, 계산과 조회가 화면마다 복사되어 한 곳만 고치는 일이 생깁니다.

모델 2는 서블릿이 요청을 받아 업무 객체에 일을 시키고, 결과를 JSP로 넘겨 그리게 합니다. MVC를 웹에 맞춘 모습입니다.

스프링 MVC는 여기서 주소마다 있던 서블릿을 DispatcherServlet 하나로 모았습니다. 앞문이 하나라 로그인 확인, 오류 처리, 기록 남기기를 한곳에서 할 수 있습니다. 이를 프런트 컨트롤러라고 합니다.`,
      keywords: [
        'JSP가 모두 한다',
        '서블릿이 받고 JSP가 그린다',
        '프런트 컨트롤러',
        'DispatcherServlet',
      ],
      followUps: ['mvc-pattern'],
      sources: [FRONT_CONTROLLER],
    },
    {
      id: 'jsp-is-servlet',
      level: 'basic',
      question: 'JSP와 서블릿은 어떻게 다른가요?',
      answer: `쓰는 모양이 다르고, 실행될 때는 같습니다. 서블릿은 자바 코드 안에 HTML을 적고, JSP는 HTML 안에 빈칸을 둡니다. 컨테이너가 JSP를 서블릿으로 바꿔 컴파일해 실행하므로, JSP도 결국 서블릿입니다. 처음 요청이 느린 것도 이 때문입니다.

그래서 역할로 나눠 씁니다. 요청을 읽고 일을 시키는 것은 서블릿이나 스프링 컨트롤러가, 화면을 그리는 것은 JSP가 맡습니다. JSP에 자바 코드를 넣는 스크립틀릿은 쓰지 않고, EL과 JSTL로 값만 꺼내 보여 줍니다.`,
      keywords: [
        '자바 안의 HTML / HTML 안의 빈칸',
        '서블릿으로 바뀐다',
        '첫 요청의 컴파일',
        'EL과 JSTL',
      ],
      followUps: ['jsp-xss', 'servlet-lifecycle'],
      sources: [PAGES_SPEC],
    },
    {
      id: 'forward-redirect',
      level: 'basic',
      frequent: true,
      must: true,
      question: 'forward와 redirect의 차이는 무엇인가요?',
      answer: `포워드는 서버 안에서 다른 자원으로 넘기는 것입니다. 요청이 한 번이라 주소창이 그대로이고, 요청에 담아 둔 값도 남습니다. 리다이렉트는 브라우저에게 다른 주소로 다시 오라고 답하는 것입니다. 302와 Location을 보내면 브라우저가 새 요청을 하므로 요청이 두 번이고, 주소창이 바뀌고, 앞 요청에 담은 값은 사라집니다.

조회한 결과를 화면에 그릴 때는 포워드를, 저장하거나 로그인한 뒤에는 리다이렉트를 씁니다. 저장한 뒤 포워드로 화면을 그리면 새로고침할 때 저장 요청이 다시 나가기 때문입니다.`,
      keywords: [
        '서버 안에서 / 브라우저가 다시',
        '요청 1번 / 2번',
        '주소창',
        'request에 담은 값',
        '저장 뒤에는 리다이렉트',
      ],
      followUps: ['prg'],
      sources: [MDN_REDIRECT, SERVLET_SPEC],
    },
    {
      id: 'prg',
      level: 'practical',
      frequent: true,
      question:
        '주문을 저장한 뒤 새로고침했더니 주문이 두 건이 됐습니다. 왜 그렇고, 어떻게 막나요?',
      answer: `새로고침은 마지막 요청을 다시 보내는 것입니다. 저장한 자리에서 바로 완료 화면을 그려 주면 마지막 요청이 POST라서 저장이 한 번 더 됩니다.

그래서 저장한 뒤에는 완료 화면으로 리다이렉트합니다. 마지막 요청이 GET이 되어 새로고침해도 화면만 다시 봅니다. 이를 PRG(Post-Redirect-Get) 패턴이라고 하고, 상태 코드는 303이 가장 정확합니다.

다만 단추를 빠르게 두 번 누르거나 네트워크가 느려 다시 보내는 것은 막지 못합니다. 이것은 요청마다 붙인 멱등 키나 DB의 유일 제약으로 서버에서 막습니다. 단추를 잠그는 것은 보조 수단입니다.`,
      keywords: ['마지막 요청을 다시', 'Post-Redirect-Get', '303', '두 번 누르기는 멱등 키로'],
      followUps: ['forward-redirect'],
      sources: [MDN_303, MDN_REDIRECT],
    },
    {
      id: 'scopes',
      level: 'basic',
      question: 'page, request, session, application 스코프의 차이는 무엇인가요?',
      answer: `값이 얼마나 오래, 누구에게 보이는지가 다릅니다. page는 JSP 한 장 안에서, request는 요청에 답할 때까지, session은 한 사용자가 나가거나 한동안 오지 않을 때까지, application은 서버가 꺼질 때까지 모두에게 보입니다.

컨트롤러가 화면에 값을 넘길 때는 request를 쓰고, 로그인한 사람처럼 여러 요청에 걸쳐 필요한 것만 session에 둡니다. 되도록 좁은 것을 씁니다. session에 두면 탭을 두 개 연 사용자의 값이 섞이고, 서버 메모리를 차지하며, 서버를 늘릴 때 세션을 함께 쓰게 만드는 일이 커집니다.`,
      keywords: [
        'page < request < session < application',
        '좁은 것부터',
        '세션과 탭 두 개',
        '메모리와 서버 늘리기',
      ],
      followUps: ['forward-redirect'],
      sources: [PAGES_SPEC],
    },
    {
      id: 'jsp-xss',
      level: 'practical',
      question: 'JSP에서 사용자가 쓴 글을 보여 줄 때 무엇을 조심하나요?',
      answer: `EL의 \${}는 글자를 그대로 내보냅니다. 글에 script 태그가 들어 있으면 그 글을 보는 사람의 브라우저에서 실행됩니다. XSS입니다.

그래서 c:out이나 fn:escapeXml로 꺾쇠와 따옴표를 글자로 바꿔 내보냅니다. HTML 속성, 자바스크립트 안, 주소 안에 넣을 때는 바꾸는 규칙이 저마다 다르므로, 자바스크립트 안에는 값을 바로 끼우지 않고 data 속성에 두고 읽습니다.

서식이 있는 글이라 태그를 살려야 하면, 허락한 태그만 남기는 검증된 라이브러리로 걸러 냅니다. 타임리프와 리액트는 기본으로 바꿔 주지만, 그 기능을 끄는 문법을 쓰면 똑같이 위험합니다.`,
      keywords: [
        '${}는 그대로 나간다',
        'c:out',
        '자리마다 다른 규칙',
        '허용한 태그만',
        '기본으로 바꿔 주는 도구',
      ],
      followUps: ['jsp-is-servlet'],
      sources: [OWASP_XSS],
    },
    {
      id: 'mvc-mvvm',
      level: 'advanced',
      question: 'MVC와 MVVM은 어떻게 다른가요? 리액트는 어느 쪽인가요?',
      answer: `화면이 바뀌는 일을 누가 시키는지가 다릅니다. MVC에서는 컨트롤러가 입력을 받아 모델에 일을 시키고, 뷰가 결과를 보고 그립니다. MVVM에서는 화면과 뷰모델의 상태를 묶어 두어, 상태가 바뀌면 화면이 저절로 바뀌고 입력하면 상태도 바뀝니다.

리액트는 상태가 바뀌면 화면을 다시 그린다는 점은 비슷하지만, 화면에서 상태로 저절로 돌아가는 묶음은 없습니다. 입력이 일어나면 이벤트로 상태를 바꾸고, 다시 화면이 그려지는 한 방향 흐름입니다.

그래서 이름을 고르기보다 흐름의 방향으로 설명하고, 업무 규칙을 컴포넌트 밖으로 빼는 원칙은 어느 쪽이든 같다고 말합니다.`,
      keywords: [
        '누가 화면을 바꾸나',
        '상태와 화면의 묶음',
        '리액트는 한 방향',
        '규칙은 화면 밖에',
      ],
      followUps: ['mvc-pattern'],
      sources: [GUI_ARCH],
    },
    {
      id: 'jsp-to-react',
      level: 'advanced',
      question: 'JSP로 된 오래된 서비스를 리액트로 바꾼다면 어떻게 하시겠어요?',
      answer: `한꺼번에 바꾸지 않고 화면 한 장씩 옮깁니다. 먼저 JSP와 컨트롤러에 섞인 조회와 계산을 서비스 클래스로 옮깁니다. 화면이 그대로라 결과가 같은지 확인하기 쉽습니다.

그다음 그 서비스를 쓰는 JSON API를 만들고, 자주 바뀌는 화면부터 리액트로 만들어 그 주소만 새 화면으로 보냅니다. 두 화면이 같은 서비스 클래스를 쓰므로 숫자가 어긋나지 않습니다. 로그인은 당분간 같은 세션 쿠키를 함께 씁니다.

주소 단위로 옮기면 문제가 생겼을 때 그 주소만 되돌릴 수 있습니다. 거의 안 바뀌는 화면은 끝까지 JSP로 두는 것도 선택입니다.`,
      keywords: [
        '한 장씩',
        '업무 규칙부터 빼기',
        '같은 서비스 클래스',
        '세션 함께 쓰기',
        '주소 단위로 되돌리기',
      ],
      followUps: ['model1-model2'],
      sources: [BOOT_JSP],
    },
  ],
};
