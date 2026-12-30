import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const FIELDING = {
  title: 'Fielding 논문 5장 — REST 아키텍처 스타일',
  url: 'https://ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm',
};
const MDN_REST = {
  title: 'MDN — REST',
  url: 'https://developer.mozilla.org/ko/docs/Glossary/REST',
};

export const apiStyles: Chapter = {
  slug: 'api-styles',
  order: 7,
  title: 'REST, GraphQL, gRPC — 식당에 주문하는 세 가지 방법',
  summary: '자원에 주소를 붙이는 REST, 필요한 만큼만 받는 GraphQL, 서버끼리 빠르게 부르는 gRPC',
  importance: 'core',
  goals: [
    'RESTful API가 무엇이고 어떻게 설계하는지 예와 함께 말할 수 있습니다.',
    'REST, GraphQL, gRPC의 장단점과 어울리는 곳을 비교할 수 있습니다.',
  ],
  minutes: 16,
  prerequisites: '3장(HTTP 메서드·상태 코드)을 읽으면 더 쉽습니다',
  Note,
  deep: {
    summary: '같은 주문을 세 방법으로 주고받으며, 실제로 오간 글자와 바이트를 봅니다',
    minutes: 12,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'restful',
      level: 'basic',
      frequent: true,
      must: true,
      question: 'RESTful API란 무엇인가요?',
      answer: `REST 원칙을 따르는 API입니다. 다루는 대상을 자원으로 보고 /posts/7처럼 명사로 된 URI로 표현하며, 그 자원에 무엇을 할지는 GET·POST·PUT·PATCH·DELETE 같은 HTTP 메서드로, 결과는 상태 코드로 나타냅니다. 서버는 요청 사이에 클라이언트 상태를 기억하지 않는 무상태로 동작합니다.

이렇게 하면 HTTP가 원래 가진 의미(GET은 안전하고 캐시 가능, PUT·DELETE는 멱등 등)를 그대로 쓸 수 있어, 프록시·CDN 같은 중간 장치와 개발자 모두 API의 동작을 예측하기 쉽습니다.`,
      keywords: [
        '자원 = 명사 URI',
        '행동 = HTTP 메서드',
        '결과 = 상태 코드',
        '무상태',
        'HTTP 의미를 그대로 활용',
      ],
      followUps: ['api-design', 'rest-vs-graphql'],
      sources: [FIELDING, MDN_REST],
    },
    {
      id: 'api-design',
      level: 'basic',
      frequent: true,
      question: 'REST API를 설계할 때 무엇을 신경 쓰나요?',
      answer: `주소에는 동사 대신 복수 명사 자원을 쓰고(/posts, /posts/7/comments), 행동은 메서드로 구분합니다. 상태를 바꾸는 작업을 GET으로 만들지 않습니다.

상황에 맞는 상태 코드(201 생성, 204 내용 없음, 400 잘못된 입력, 401·403, 404, 409 충돌)를 돌려주고, 오류 응답은 한 가지 JSON 모양으로 통일합니다. 목록은 페이지나 커서로 나눠 주고, 거르기·정렬은 쿼리 파라미터로 받습니다. 하위 호환이 깨지는 변경은 버전을 두고, 문서는 OpenAPI 같은 형식으로 함께 관리합니다.`,
      keywords: [
        '복수 명사 URI',
        '메서드로 행동 구분',
        '알맞은 상태 코드',
        '통일된 오류 형식',
        '페이지네이션·필터',
        '버전·문서',
      ],
      sources: [
        {
          title: 'RFC 9457 — HTTP API 오류 응답(Problem Details)',
          url: 'https://www.rfc-editor.org/rfc/rfc9457',
        },
      ],
    },
    {
      id: 'rest-vs-graphql',
      level: 'basic',
      question: 'REST와 GraphQL은 어떻게 다른가요?',
      answer: `REST는 자원마다 엔드포인트가 있고 서버가 응답 모양을 정합니다. 단순하고 HTTP 캐시를 그대로 쓸 수 있지만, 필요 없는 데이터까지 받는 오버페칭이나 화면 하나에 여러 번 요청하는 문제가 생길 수 있습니다.

GraphQL은 보통 엔드포인트 하나에 클라이언트가 원하는 필드를 질의문으로 보내, 필요한 데이터만 한 번에 받습니다. 스키마로 타입이 정해져 있어 문서화와 도구 지원이 좋습니다. 대신 요청이 대부분 POST 하나라 HTTP·CDN 캐시를 쓰기 어렵고, 깊고 무거운 질의를 막는 제한과 N+1 조회 문제 대응이 필요합니다.`,
      keywords: [
        'REST: 자원별 엔드포인트, 서버가 모양 결정',
        '오버페칭·여러 번 요청',
        'GraphQL: 질의문으로 필요한 필드만',
        '캐시 어려움·질의 비용 제한',
      ],
      sources: [{ title: 'GraphQL — 배우기', url: 'https://graphql.org/learn/' }, MDN_REST],
    },
    {
      id: 'grpc',
      level: 'practical',
      question: 'gRPC는 무엇이고, 언제 쓰나요?',
      answer: `원격 서버의 함수를 로컬 함수처럼 호출하는 RPC 프레임워크입니다. .proto 파일에 서비스와 메시지 형식을 정의하면 여러 언어의 클라이언트·서버 코드가 자동 생성되고, 데이터는 Protocol Buffers라는 작은 이진 형식으로, 전송은 HTTP/2 위에서 이루어집니다.

JSON보다 작고 빠르며, 타입이 강하게 맞춰지고, 양방향 스트리밍을 지원해 마이크로서비스 간 내부 통신에 잘 맞습니다. 반면 사람이 읽기 어렵고 브라우저에서 직접 쓰기 어려워(gRPC-Web 같은 중간 계층 필요) 외부 공개 API에는 REST가 더 흔합니다.`,
      keywords: [
        '원격 함수 호출(RPC)',
        '.proto와 코드 자동 생성',
        'Protocol Buffers(이진)',
        'HTTP/2·스트리밍',
        '내부 서버 간 통신',
      ],
      sources: [
        { title: 'gRPC — 소개', url: 'https://grpc.io/docs/what-is-grpc/introduction/' },
        { title: 'Protocol Buffers — 개요', url: 'https://protobuf.dev/overview/' },
      ],
    },
    {
      id: 'pagination',
      level: 'practical',
      question: '목록 API의 페이지 나누기는 어떻게 하나요? (offset vs cursor)',
      answer: `offset 방식은 ?page=3&size=20처럼 몇 개를 건너뛸지 정합니다. 구현이 쉽고 원하는 페이지로 바로 갈 수 있지만, 뒤로 갈수록 DB가 건너뛸 행을 다 읽어야 해 느려지고, 그 사이에 글이 추가·삭제되면 항목이 겹치거나 빠집니다.

cursor 방식은 ?cursor=마지막으로 본 항목의 키처럼 "여기 다음부터"를 지정합니다. 인덱스로 바로 찾아가 깊은 페이지도 빠르고, 데이터가 바뀌어도 겹침이 적어 무한 스크롤에 잘 맞습니다. 대신 특정 페이지로 바로 이동하기 어렵고 정렬 기준이 유일해야 합니다.`,
      keywords: [
        'offset: 쉬움, 페이지 이동, 깊을수록 느림',
        '중간 변경 시 겹침·누락',
        'cursor: 기준 키 다음부터',
        '빠르고 안정적, 무한 스크롤',
        '페이지 점프 어려움',
      ],
      sources: [MDN_REST],
    },
    {
      id: 'rest-maturity',
      level: 'advanced',
      question: '"진짜 REST"는 어디까지를 말하나요? (HATEOAS)',
      answer: `리처드슨 성숙도 모델로 설명할 수 있습니다. 0단계는 엔드포인트 하나에 모든 것을 POST하는 형태, 1단계는 자원별로 URI를 나눈 형태, 2단계는 HTTP 메서드와 상태 코드를 의미대로 쓰는 형태, 3단계는 응답에 다음에 할 수 있는 동작의 링크를 담아 클라이언트가 링크를 따라 상태를 바꾸는 HATEOAS까지 갖춘 형태입니다.

필딩이 정의한 원래 REST는 3단계의 하이퍼미디어 제약까지 포함하지만, 실무의 대부분 "REST API"는 2단계에 해당합니다. 링크를 따라가는 클라이언트를 만들 비용에 비해 얻는 이점이 크지 않다고 보는 경우가 많기 때문입니다.`,
      keywords: [
        '리처드슨 성숙도 모델 0~3단계',
        '2단계 = 메서드·상태 코드',
        '3단계 = HATEOAS(하이퍼미디어)',
        '실무는 대부분 2단계',
      ],
      sources: [
        {
          title: 'Martin Fowler — Richardson Maturity Model',
          url: 'https://martinfowler.com/articles/richardsonMaturityModel.html',
        },
        FIELDING,
      ],
    },
  ],
};
