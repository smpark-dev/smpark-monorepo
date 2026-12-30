import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const FOWLER_BG = {
  title: 'Martin Fowler — Blue Green Deployment',
  url: 'https://martinfowler.com/bliki/BlueGreenDeployment.html',
};
const FOWLER_CANARY = {
  title: 'Martin Fowler — Canary Release',
  url: 'https://martinfowler.com/bliki/CanaryRelease.html',
};
const K8S_DEPLOY = {
  title: 'Kubernetes — Deployment(롤링 업데이트)',
  url: 'https://kubernetes.io/docs/concepts/workloads/controllers/deployment/',
};
const K8S_PROBES = {
  title: 'Kubernetes — Liveness·Readiness·Startup 프로브',
  url: 'https://kubernetes.io/docs/concepts/configuration/liveness-readiness-startup-probes/',
};

export const zeroDowntime: Chapter = {
  slug: 'zero-downtime',
  order: 6,
  title: '무중단 배포 — 영업 중에 가게 인테리어 바꾸기',
  summary: '롤링·블루-그린·카나리, 서버를 잘 끄고 잘 켜기, DB 구조 변경까지',
  importance: 'frequent',
  goals: [
    '무중단 배포가 가능하려면 무엇이 먼저 갖춰져야 하는지 말할 수 있습니다.',
    '롤링, 블루-그린, 카나리 배포의 차이와 장단점을 비교할 수 있습니다.',
    '우아한 종료와 준비 상태 확인이 왜 필요한지 설명할 수 있습니다.',
  ],
  minutes: 17,
  prerequisites: '3장(CI/CD), 네트워크 9장(로드밸런서)을 읽으면 더 쉽습니다',
  Note,
  deep: {
    summary: '서버 네 대를 다섯 가지 방법으로 바꾸면서 실패한 요청을 하나하나 셌습니다.',
    minutes: 6,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'zero-downtime-how',
      level: 'basic',
      frequent: true,
      must: true,
      question: '무중단 배포는 어떻게 하나요?',
      answer: `로드밸런서 뒤에 서버를 여러 대 두고, 일부를 새 버전으로 바꾸는 동안 나머지가 요청을 처리하게 합니다. 이를 위해 서버는 세션 같은 상태를 자기 메모리에 두지 않고 공유 저장소에 두는 무상태로 만듭니다.

방식으로는 서버를 차례로 바꾸는 롤링, 새 환경을 통째로 띄워 한 번에 전환하는 블루-그린, 일부 트래픽에만 먼저 내보내는 카나리가 있습니다. 어떤 방식이든 꺼지는 서버는 처리 중인 요청을 마치고 종료하고, 켜지는 서버는 준비가 끝난 뒤에 요청을 받도록 헬스 체크를 설정해야 합니다.`,
      keywords: [
        '로드밸런서 + 여러 대',
        '무상태 서버',
        '롤링·블루-그린·카나리',
        '우아한 종료',
        '준비 상태 확인',
      ],
      followUps: ['bluegreen-vs-canary', 'graceful-shutdown'],
      sources: [K8S_DEPLOY, FOWLER_BG],
    },
    {
      id: 'bluegreen-vs-canary',
      level: 'basic',
      frequent: true,
      question: '롤링, 블루-그린, 카나리 배포는 어떻게 다른가요?',
      answer: `롤링은 서버를 한두 대씩 차례로 새 버전으로 교체합니다. 추가 자원이 적게 들지만 배포 중 두 버전이 함께 요청을 받고, 롤백도 다시 차례로 해야 합니다.

블루-그린은 현재 환경(블루) 옆에 같은 규모의 새 환경(그린)을 띄워 확인한 뒤 트래픽을 한 번에 전환합니다. 버전이 섞이지 않고 롤백이 스위치 하나로 빠르지만, 전환 동안 자원이 두 배 필요합니다.

카나리는 새 버전을 일부 트래픽에만 보내 지표를 보며 비율을 늘립니다. 문제가 생겨도 영향이 일부 사용자에 그치지만, 비율 라우팅과 버전별 모니터링이 필요하고 시간이 더 걸립니다.`,
      keywords: [
        '롤링: 차례 교체, 자원 적음, 버전 혼재',
        '블루-그린: 통째로 전환, 빠른 롤백, 자원 2배',
        '카나리: 일부 먼저, 영향 최소, 모니터링 필요',
      ],
      sources: [FOWLER_BG, FOWLER_CANARY, K8S_DEPLOY],
    },
    {
      id: 'deploy-failure',
      level: 'basic',
      question: '배포 후에 문제가 생기면 어떻게 대응하나요?',
      answer: `먼저 사용자 영향을 줄이는 것이 우선이라, 원인을 찾기 전에 이전 버전으로 롤백합니다. 이전 이미지 태그로 되돌리거나, 블루-그린이면 트래픽을 블루로, 카나리면 비율을 0으로 돌립니다. 기능 플래그로 문제 기능만 끌 수도 있습니다.

그다음 로그·지표·에러 추적으로 원인을 찾고, 수정은 다시 정상 파이프라인을 거쳐 배포합니다. 이를 위해 배포 직후 오류율과 응답 시간을 지켜보고, 기준을 넘으면 자동으로 롤백하게 해 두기도 합니다. DB 구조 변경처럼 되돌리기 어려운 변경은 처음부터 이전 버전과 호환되게 나눠 배포합니다.`,
      keywords: [
        '먼저 롤백(영향 최소화)',
        '이전 태그·블루로 전환·카나리 0%·기능 플래그',
        '원인 분석은 나중에',
        '지표 기반 자동 롤백',
        'DB 변경은 호환되게',
      ],
      sources: [
        FOWLER_BG,
        {
          title: 'Martin Fowler — Feature Toggles',
          url: 'https://martinfowler.com/articles/feature-toggles.html',
        },
      ],
    },
    {
      id: 'graceful-shutdown',
      level: 'practical',
      question: '우아한 종료(graceful shutdown)와 준비 상태 확인(readiness)은 왜 필요한가요?',
      answer: `배포나 축소로 서버를 끌 때 바로 프로세스를 죽이면 처리 중이던 요청이 실패합니다. 우아한 종료는 종료 신호(SIGTERM)를 받으면 로드밸런서에서 빠지고 새 요청을 받지 않으면서, 진행 중인 요청을 끝까지 처리하고 DB 연결 등을 정리한 뒤 종료하는 것입니다.

반대로 새로 켜진 서버는 프로세스가 떴어도 DB 연결이나 캐시 준비가 끝나지 않았을 수 있습니다. 준비 상태 확인(readiness check)은 준비가 끝난 뒤에만 "요청 받을 수 있음"으로 답하게 해서, 로드밸런서가 그때부터 트래픽을 보내게 합니다. 살아 있는지 확인하는 liveness와는 목적이 다릅니다.`,
      keywords: [
        'SIGTERM 처리',
        '새 요청 중단·진행 중 요청 마무리',
        '연결 정리 후 종료',
        'readiness = 요청 받을 준비',
        'liveness와 구분',
      ],
      sources: [K8S_PROBES],
    },
    {
      id: 'feature-flag',
      level: 'practical',
      question: '기능 플래그(feature flag)는 왜 쓰나요?',
      answer: `코드 배포와 기능 공개를 분리하기 위해서입니다. 새 기능 코드를 꺼진 상태로 미리 배포해 두고, 설정만 바꿔 원하는 시점에 켜거나, 일부 사용자에게만 켜서 시험할 수 있습니다.

문제가 생기면 재배포 없이 플래그만 꺼서 빠르게 대응할 수 있고, 오래 걸리는 기능도 메인 브랜치에 작게 자주 합칠 수 있어 CI와 잘 맞습니다. 대신 플래그가 쌓이면 코드 분기가 복잡해지므로, 역할을 다한 플래그는 정기적으로 지워야 합니다.`,
      keywords: [
        '배포와 공개 분리',
        '시점·대상 제어',
        '재배포 없이 끄기',
        '작게 자주 합치기',
        '오래된 플래그 정리',
      ],
      sources: [
        {
          title: 'Martin Fowler — Feature Toggles',
          url: 'https://martinfowler.com/articles/feature-toggles.html',
        },
      ],
    },
    {
      id: 'expand-contract',
      level: 'advanced',
      question: 'DB 구조를 바꾸는 배포는 어떻게 무중단으로 하나요?',
      answer: `배포 중에는 옛 버전과 새 버전 애플리케이션이 같은 DB를 함께 쓰므로, 컬럼 이름 변경처럼 한 번에 호환성을 깨는 변경을 하면 옛 버전이 바로 실패합니다.

그래서 확장-축소(expand-contract) 방식으로 나눠 배포합니다. 먼저 새 컬럼·테이블을 추가만 하고(확장), 새 버전은 옛 구조와 새 구조에 함께 쓰면서 기존 데이터를 옮기고, 이후 읽기를 새 구조로 전환한 다음, 옛 버전이 완전히 사라진 뒤에 옛 컬럼을 제거합니다(축소). 각 단계가 바로 이전 버전과 함께 동작할 수 있게 하는 것이 핵심이고, 큰 테이블의 데이터 이전은 잠금을 피하도록 나눠서 처리합니다.`,
      keywords: [
        '옛·새 버전이 같은 DB 공유',
        '한 번에 깨는 변경 금지',
        '확장 → 이중 쓰기·이전 → 읽기 전환 → 축소',
        '각 단계가 이전 버전과 호환',
        '대용량은 나눠서',
      ],
      sources: [K8S_DEPLOY],
    },
    {
      id: 'graceful-shutdown-impl',
      level: 'practical',
      frequent: true,
      question: '우아한 종료(graceful shutdown)를 어떻게 구현하나요?',
      answer: `앱은 SIGTERM을 받으면 새 연결을 그만 받고, 처리 중인 요청이 끝나면 DB 연결을 닫고 종료합니다. Node.js에서는 server.close로, 스프링 부트에서는 server.shutdown=graceful로 합니다. 끝나지 않는 요청에 대비해 기다리는 한도를 둡니다.

쿠버네티스에서는 한 가지가 더 필요합니다. 종료 신호와 서비스 목록에서 빼는 일이 동시에 시작돼, 목록에서 빠지기 전에 온 요청이 실패할 수 있습니다. 그래서 preStop에서 몇 초 기다린 뒤 SIGTERM이 가게 합니다.

시간은 합쳐서 셈합니다. preStop과 앱의 정리 시간을 더한 값이 terminationGracePeriodSeconds보다 짧아야 강제 종료를 피합니다.`,
      keywords: [
        'SIGTERM',
        'server.close',
        '한도 시간',
        'preStop',
        'terminationGracePeriodSeconds',
      ],
      sources: [
        {
          title: 'Kubernetes — Pod 종료',
          url: 'https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/#pod-termination',
        },
        {
          title: 'Node.js — server.close',
          url: 'https://nodejs.org/api/http.html#serverclosecallback',
        },
      ],
    },
  ],
};
