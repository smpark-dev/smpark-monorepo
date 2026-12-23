import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

export const bootOperations: Chapter = {
  slug: 'boot-operations',
  order: 14,
  title: '스프링 부트로 띄우고 운영하기 — 푸드트럭',
  summary: '실행 가능한 jar, 프로필과 설정 우선순위, 액추에이터, 생존·준비 확인, 우아한 종료',
  importance: 'good',
  goals: [
    '같은 설정이 여러 곳에 있을 때 무엇이 이기는지 말할 수 있습니다.',
    '생존 확인과 준비 확인을 나눠 쓰는 까닭을 말할 수 있습니다.',
    '배포 중에 요청이 끊기지 않게 하는 설정을 설명할 수 있습니다.',
  ],
  minutes: 13,
  prerequisites: '3장(스프링 IoC와 DI)',
  Note,
  questions: [
    {
      id: 'config-precedence',
      level: 'practical',
      frequent: true,
      question:
        '스프링 부트에서 환경별 설정은 어떻게 관리하나요? 같은 설정이 여러 곳에 있으면 무엇이 적용되나요?',
      answer: `공통 값은 application.yml에, 환경마다 다른 값은 application-prod.yml 같은 프로필 파일이나 환경 변수에 둡니다. 비밀값은 저장소에 넣지 않고 환경 변수나 시크릿 매니저로 넣습니다.

우선순위는 명령줄 인자, 환경 변수, jar 밖의 설정 파일, jar 안의 설정 파일 순입니다. 같은 위치라면 프로필 파일이 공통 파일을 덮습니다.

jar 밖의 공통 파일이 jar 안의 프로필 파일을 이긴다는 점을 자주 놓칩니다. 값이 이상하면 어느 곳에서 온 것인지부터 확인합니다.`,
      keywords: [
        '프로필',
        '명령줄 > 환경 변수 > 바깥 파일 > 안쪽 파일',
        '비밀값 분리',
        '바깥이 안쪽을 이김',
      ],
      followUps: ['fail-fast-config'],
      sources: [
        {
          title: 'Spring Boot — 외부 설정',
          url: 'https://docs.spring.io/spring-boot/reference/features/external-config.html',
        },
      ],
    },
    {
      id: 'executable-jar',
      level: 'basic',
      frequent: true,
      question: '스프링 부트의 jar는 어떻게 톰캣 없이도 실행되나요?',
      answer: `내장 톰캣이 라이브러리로 함께 들어 있기 때문입니다. main 메서드가 스프링 컨테이너를 만들면서 톰캣을 띄웁니다.

jar 안에는 내 클래스와 라이브러리 jar들이 있고, 스프링이 넣어 준 실행기가 이 속의 jar들을 읽어 줍니다. 매니페스트의 Main-Class가 실행기이고 Start-Class가 내 클래스입니다.

서버마다 톰캣 버전이 다른 문제가 없어지고 컨테이너로 옮기기 쉽습니다. 이미지를 만들 때는 잘 안 바뀌는 라이브러리와 내 코드를 다른 레이어로 나눠 배포를 빠르게 합니다.`,
      keywords: ['내장 톰캣', 'BOOT-INF/lib', 'JarLauncher', 'war와의 차이', '레이어 분리'],
      sources: [
        {
          title: 'Spring Boot — 실행 가능한 jar',
          url: 'https://docs.spring.io/spring-boot/reference/../specification/executable-jar/index.html',
        },
      ],
    },
    {
      id: 'liveness-vs-readiness',
      level: 'practical',
      frequent: true,
      question: 'liveness와 readiness의 차이는 무엇인가요? liveness에 DB 확인을 넣어도 되나요?',
      answer: `liveness는 프로세스가 회복할 수 없는 상태인지 묻고, 실패하면 다시 시작합니다. readiness는 지금 요청을 받을 수 있는지 묻고, 실패하면 트래픽만 끊습니다.

liveness에 DB 확인을 넣으면 안 됩니다. DB가 잠시 멈췄을 때 모든 인스턴스가 한꺼번에 재시작되어 장애가 커집니다. 재시작한다고 DB가 돌아오지도 않습니다.

readiness에 넣는 것도 신중해야 합니다. 모든 인스턴스가 함께 빠지면 DB가 필요 없는 요청까지 실패합니다. 앱이 막 켜져 준비 중이거나 종료 중인 것을 알리는 데 주로 씁니다.`,
      keywords: ['재시작 / 트래픽 차단', 'DB는 제외', '동시 재시작', '종료 중에는 준비 안 됨'],
      sources: [
        {
          title: 'Spring Boot — 쿠버네티스 확인',
          url: 'https://docs.spring.io/spring-boot/reference/actuator/endpoints.html#actuator.endpoints.kubernetes-probes',
        },
      ],
    },
    {
      id: 'spring-graceful',
      level: 'practical',
      frequent: true,
      question: '배포할 때 처리 중이던 요청은 어떻게 되나요?',
      answer: `SIGTERM을 받으면 새 요청을 받지 않고 처리 중인 요청이 끝나기를 기다린 뒤 종료하게 합니다. 스프링 부트는 3.4부터 이 동작이 기본이고, 그 전에는 server.shutdown을 graceful로 설정합니다. 기본으로 30초까지 기다립니다.

쿠버네티스의 종료 유예 시간도 기본 30초이므로 앱의 대기 시간보다 길게 둡니다. 종료 신호와 라우팅 제거가 동시에 일어나므로 잠깐 기다렸다가 종료를 시작하게 하기도 합니다.

30초를 넘는 작업은 강제로 끊길 수 있으니 큐나 배치로 옮기고 다시 해도 안전하게 만듭니다.`,
      keywords: ['SIGTERM', '새 요청 거부', '30초', '유예 시간 맞추기', '긴 작업은 분리'],
      sources: [
        {
          title: 'Spring Boot — 우아한 종료',
          url: 'https://docs.spring.io/spring-boot/reference/web/graceful-shutdown.html',
        },
      ],
    },
    {
      id: 'actuator-security',
      level: 'advanced',
      question: '액추에이터를 운영에서 쓸 때 조심할 점은 무엇인가요?',
      answer: `민감한 정보가 많으므로 필요한 엔드포인트만 엽니다. 기본으로 웹에는 health만 열려 있습니다. 모두 열면 환경 값과 힙 덤프가 노출되어, 메모리에 있던 비밀번호나 토큰까지 샐 수 있습니다.

관리용 포트를 따로 두어 내부망에서만 접근하게 하고, 스프링 시큐리티로 인증을 붙입니다. health의 상세 정보도 인증된 사용자에게만 보여 줍니다.

지표는 Prometheus 같은 수집기가 내부에서 가져가게 합니다.`,
      keywords: ['필요한 것만', 'heapdump, env', '별도 포트', '인증', '상세 정보 숨기기'],
      sources: [
        {
          title: 'Spring Boot — 엔드포인트 노출',
          url: 'https://docs.spring.io/spring-boot/reference/actuator/endpoints.html#actuator.endpoints.exposing',
        },
      ],
    },
    {
      id: 'fail-fast-config',
      level: 'advanced',
      question: '설정값이 빠졌을 때 어떻게 동작하게 만드는 것이 좋나요?',
      answer: `실행할 때 바로 실패하게 합니다. 배포 단계에서 드러나면 새 버전이 트래픽을 받지 않으므로 사용자는 모릅니다. 그대로 켜지면 그 설정을 처음 쓰는 요청에서 실패합니다.

값을 @ConfigurationProperties로 묶고 @Validated와 제약 애너테이션을 붙이면 시작할 때 검사합니다. 기간이나 크기도 타입으로 바꿔 줍니다.

필수 값에 임시 기본값을 두지 않습니다. 특히 비밀 키의 기본값은 그대로 운영에 나갈 수 있습니다.`,
      keywords: ['시작할 때 실패', '@ConfigurationProperties', '@Validated', '위험한 기본값'],
      sources: [
        {
          title: 'Spring Boot — 타입이 있는 설정',
          url: 'https://docs.spring.io/spring-boot/reference/features/external-config.html#features.external-config.typesafe-configuration-properties',
        },
      ],
    },
  ],
};
