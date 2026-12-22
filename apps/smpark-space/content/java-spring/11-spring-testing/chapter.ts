import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const BOOT = {
  title: 'Spring Boot — Testing Spring Boot Applications',
  url: 'https://docs.spring.io/spring-boot/reference/testing/spring-boot-applications.html',
};
const CONTAINERS = {
  title: 'Spring Boot — Testcontainers',
  url: 'https://docs.spring.io/spring-boot/reference/testing/testcontainers.html',
};
const CACHE = {
  title: 'Spring — Context Caching',
  url: 'https://docs.spring.io/spring-framework/reference/testing/testcontext-framework/ctx-management/caching.html',
};
const TX = {
  title: 'Spring — 테스트의 트랜잭션',
  url: 'https://docs.spring.io/spring-framework/reference/testing/testcontext-framework/tx.html',
};
const MOCKITO = {
  title: 'Spring — @MockitoBean',
  url: 'https://docs.spring.io/spring-framework/reference/testing/annotations/integration-spring/annotation-mockitobean.html',
};
const MOCKMVC = {
  title: 'Spring — MockMvc',
  url: 'https://docs.spring.io/spring-framework/reference/testing/mockmvc.html',
};

export const springTesting: Chapter = {
  slug: 'spring-testing',
  order: 11,
  title: '스프링 테스트 — 자동차를 검사하는 세 자리',
  summary:
    '스프링 없는 단위 테스트, @WebMvcTest와 @DataJpaTest, 컨텍스트 캐시, 테스트의 @Transactional이 가리는 것',
  importance: 'good',
  goals: [
    '검사할 것에 맞게 띄울 범위를 고를 수 있습니다.',
    '스프링 테스트가 느려지는 까닭을 찾아 줄일 수 있습니다.',
    '테스트의 @Transactional이 가리는 버그를 설명할 수 있습니다.',
  ],
  minutes: 16,
  prerequisites: '3장(스프링 IoC와 DI), 4장(프록시와 @Transactional), 5장(JPA와 영속성 컨텍스트)',
  Note,
  questions: [
    {
      id: 'test-scope',
      level: 'basic',
      frequent: true,
      question: '단위 테스트, 슬라이스 테스트, 통합 테스트를 어떻게 나눠 쓰나요?',
      answer: `계산과 업무 규칙은 스프링 없이 객체를 직접 만들어 단위 테스트로 봅니다. 빠르므로 가장 많이 둡니다. 주소 매핑, JSON 변환, 값 검사처럼 스프링이 해 주는 일은 @WebMvcTest로, 쿼리와 매핑은 @DataJpaTest로 그 층만 띄워 봅니다.

층이 이어져야 보이는 것은 @SpringBootTest로 봅니다. 느리고 깨졌을 때 범위가 넓으므로 꼭 되어야 하는 흐름 몇 개만 둡니다.`,
      keywords: ['규칙은 스프링 없이', '@WebMvcTest', '@DataJpaTest', '@SpringBootTest는 적게'],
      followUps: ['mock-or-real'],
      sources: [BOOT],
    },
    {
      id: 'mock-or-real',
      level: 'basic',
      question: '테스트에서 무엇을 가짜로 바꾸고 무엇을 진짜로 쓰나요?',
      answer: `결제사, 메일, 시계처럼 느리거나 마음대로 할 수 없는 바깥 것을 가짜로 바꿉니다. 계산만 하는 우리 코드는 진짜를 씁니다. 모두 가짜로 바꾸면 어떤 메서드를 불렀는지만 검사하게 되어, 동작이 같은 정리에도 깨지고 진짜 오류는 놓칩니다.

DB는 가짜보다 진짜와 같은 것이 낫습니다. H2는 운영 DB와 문법과 잠금이 달라 통과해도 운영에서 깨질 수 있어 Testcontainers로 같은 DB를 띄웁니다. 바깥 HTTP API는 WireMock 같은 가짜 서버로 느린 응답과 오류까지 흉내 냅니다.`,
      keywords: ['바깥 것만 가짜', '호출 검사에 매이지 않기', 'Testcontainers', 'WireMock'],
      sources: [CONTAINERS, BOOT],
    },
    {
      id: 'slow-spring-tests',
      level: 'practical',
      frequent: true,
      question: '스프링 테스트가 너무 느립니다. 어떻게 줄이나요?',
      answer: `스프링이 몇 번 뜨는지부터 봅니다. 설정이 같은 테스트끼리는 띄운 컨텍스트를 다시 쓰지만, @MockitoBean의 조합이나 properties, 프로필이 다르거나 @DirtiesContext가 있으면 새로 띄웁니다. 로그에서 시작 배너의 수를 세면 드러납니다.

공통 부모 클래스에 가짜와 컨테이너, 프로필을 모아 설정을 하나로 맞춥니다. 규칙 검사는 스프링 없는 단위 테스트로 내리고, 한 층만 보면 되는 것은 슬라이스로 바꿉니다. Testcontainers는 테스트 클래스마다 띄우지 않고 하나를 함께 씁니다.`,
      keywords: [
        '컨텍스트 캐시',
        '@MockitoBean 조합',
        '@DirtiesContext',
        '공통 부모 클래스',
        '단위 테스트로 내리기',
      ],
      sources: [CACHE, MOCKITO],
    },
    {
      id: 'test-transactional',
      level: 'practical',
      frequent: true,
      question: '테스트에 @Transactional을 붙이면 무엇이 좋고 무엇이 위험한가요?',
      answer: `테스트가 끝날 때 되돌려 주어 데이터를 치울 필요가 없습니다. 하지만 서비스가 테스트의 트랜잭션에 함께 들어가므로, 서비스에 @Transactional이 빠져 있어도 저장이 되고 지연 로딩도 되어 버그가 가려집니다. 커밋하지 않으니 플러시되지 않은 UPDATE나 제약 조건 위반도 확인되지 않을 수 있습니다.

리포지토리 테스트에서는 쓰되 flush와 clear를 한 뒤 다시 조회합니다. 서비스와 통합 테스트에서는 붙이지 않고 시작할 때 표를 비웁니다. 진짜 HTTP로 부르는 테스트는 서버가 다른 스레드에서 커밋하므로 어차피 되돌려지지 않습니다.`,
      keywords: [
        '끝나면 롤백',
        '빠진 트랜잭션을 가림',
        '플러시 안 된 SQL',
        '시작할 때 비우기',
        'RANDOM_PORT는 롤백 안 됨',
      ],
      followUps: ['flaky-tests'],
      sources: [TX],
    },
    {
      id: 'flaky-tests',
      level: 'advanced',
      question: '가끔 실패하는 테스트가 있습니다. 어떻게 하시겠어요?',
      answer: `혼자 돌려 보고 순서를 바꿔 돌려 봅니다. 다른 테스트가 남긴 데이터, 현재 시각과 시간대, ORDER BY 없는 조회, 고정된 포트나 정적 변수를 함께 쓰는 것이 흔한 원인입니다. Thread.sleep으로 기다리는 곳은 조건이 될 때까지 기다리는 방식으로 바꿉니다.

자동으로 다시 돌리면 초록불은 켜지지만 원인이 남고, 사람들이 실패를 무시하게 됩니다. 드물게는 코드에 진짜 경쟁 상태가 있다는 신호이므로, 실패한 때의 로그와 순서를 남겨 까닭을 찾습니다.`,
      keywords: [
        '순서 의존',
        '시간·시간대',
        '정렬 없는 조회',
        '재시도는 가리기',
        '진짜 경쟁 상태일 수도',
      ],
      sources: [BOOT, TX],
    },
    {
      id: 'webmvctest-security',
      level: 'advanced',
      question: '@WebMvcTest에서 권한 규칙까지 검사하려면 무엇을 해야 하나요?',
      answer: `@WebMvcTest는 시큐리티 필터를 띄우지만, 내가 만든 @Configuration은 읽지 않아 스프링 부트의 기본 규칙(모두 로그인)이 걸립니다. 그대로 검사하면 관리자 주소도 일반 회원에게 200이 나옵니다. @Import로 시큐리티 설정을 직접 넣고, 그 설정에 필요한 빈은 @MockitoBean으로 채웁니다. 로그인한 사용자는 user나 jwt 같은 도우미로 넣고, 바꾸는 요청에는 csrf를 함께 넣습니다.

주소마다 로그인 안 함은 401, 권한 없음은 403, 있음은 200을 표처럼 적어 검사합니다. @PreAuthorize는 빈의 프록시에서 동작하므로, 서비스를 가짜로 바꾼 이 테스트가 아니라 서비스를 진짜로 띄운 테스트에서 확인합니다.`,
      keywords: [
        '기본 규칙이 걸림',
        '@Import로 내 설정',
        'user()·jwt()·csrf()',
        '401·403·200 표',
        '@PreAuthorize는 따로',
      ],
      sources: [MOCKMVC, BOOT],
    },
  ],
};
