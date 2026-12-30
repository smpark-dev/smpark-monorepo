import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const FOWLER_CI = {
  title: 'Martin Fowler — Continuous Integration',
  url: 'https://martinfowler.com/articles/continuousIntegration.html',
};
const FOWLER_CD = {
  title: 'Martin Fowler — Continuous Delivery',
  url: 'https://martinfowler.com/bliki/ContinuousDelivery.html',
};
const GH_ACTIONS = {
  title: 'GitHub Actions 이해하기',
  url: 'https://docs.github.com/ko/actions/about-github-actions/understanding-github-actions',
};

export const ciCd: Chapter = {
  slug: 'ci-cd',
  order: 3,
  title: 'CI/CD — 새 메뉴가 손님상에 오르기까지',
  summary: '작게 자주 합치고 매번 자동 검사하기, 같은 결과물을 스테이징과 운영에 내보내기',
  importance: 'core',
  goals: [
    'CI와 CD가 무엇이고 왜 쓰는지 설명할 수 있습니다.',
    '지속적 전달과 지속적 배포의 차이를 말할 수 있습니다.',
    '환경을 나누고 비밀값을 관리하는 방법을 말할 수 있습니다.',
  ],
  minutes: 19,
  prerequisites: '2장(Docker)을 읽으면 더 쉽습니다',
  Note,
  deep: {
    summary:
      '검사대의 칸이 하나씩 없을 때 무슨 일이 나는지 일으켜 보고, 100만 줄짜리 표를 바꿔 봅니다.',
    minutes: 13,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'what-ci-cd',
      level: 'basic',
      frequent: true,
      must: true,
      question: 'CI/CD란 무엇이고, 왜 쓰나요?',
      answer: `CI(지속적 통합)는 개발자들이 변경을 작게 자주 메인 브랜치에 합치고, 합칠 때마다 빌드와 테스트를 자동으로 돌려 통합 문제를 일찍 찾는 방식입니다. CD는 그렇게 검증된 결과물을 언제든 배포할 수 있는 상태로 유지하거나(지속적 전달), 자동으로 운영까지 배포하는 것(지속적 배포)입니다.

사람이 기억하고 손으로 하던 검사와 배포를 자동화하므로 실수가 줄고, 변경이 작아 문제 원인을 찾고 되돌리기 쉬우며, 배포가 잦고 예측 가능해져 사용자에게 더 빨리 가치를 전달할 수 있습니다.`,
      keywords: [
        'CI = 작게 자주 통합 + 자동 빌드·테스트',
        'CD = 전달(배포 가능 상태) / 배포(자동)',
        '자동화로 실수 감소',
        '작은 변경 = 쉬운 원인 파악·롤백',
      ],
      followUps: ['delivery-vs-deployment', 'pipeline-stages'],
      sources: [FOWLER_CI, FOWLER_CD],
    },
    {
      id: 'delivery-vs-deployment',
      level: 'basic',
      question: '지속적 전달(Delivery)과 지속적 배포(Deployment)는 어떻게 다른가요?',
      answer: `둘 다 메인 브랜치를 언제든 배포 가능한 상태로 유지하고 배포 과정을 자동화한다는 점은 같습니다.

지속적 전달은 운영 배포 직전에 사람의 승인 단계를 둡니다. 출시 시점을 사업적으로 정하거나 규제상 승인이 필요할 때 맞습니다. 지속적 배포는 자동 검사를 통과한 변경을 사람 개입 없이 운영까지 내보냅니다. 테스트와 모니터링, 빠른 롤백 체계를 충분히 믿을 수 있어야 가능합니다.`,
      keywords: [
        '공통: 언제든 배포 가능, 자동화',
        '전달: 사람 승인 후 배포',
        '배포: 자동으로 운영까지',
        '자동 배포엔 테스트·모니터링·롤백 신뢰 필요',
      ],
      sources: [FOWLER_CD],
    },
    {
      id: 'pipeline-stages',
      level: 'basic',
      question: 'CI 파이프라인에는 보통 어떤 단계가 들어가나요?',
      answer: `잠금 파일 그대로 의존성을 설치하고, 린트와 타입 검사로 코드 규칙·실수를 잡고, 단위·통합 테스트로 기능이 깨지지 않았는지 확인하고, 실제로 배포 가능한 결과물이 만들어지는지 빌드합니다. 의존성 취약점 검사나 이미지 보안 검사를 더하기도 합니다.

PR마다 이 단계를 돌리고, 하나라도 실패하면 머지를 막아 메인 브랜치가 항상 통과 상태로 유지되게 합니다. 느린 단계는 캐시와 병렬 실행으로 줄여, 결과를 빨리 받게 하는 것도 중요합니다.`,
      keywords: [
        '의존성 설치(lock)',
        '린트·타입 검사',
        '테스트',
        '빌드',
        '보안 검사',
        '실패 시 머지 차단',
        '캐시·병렬화',
      ],
      sources: [GH_ACTIONS, FOWLER_CI],
    },
    {
      id: 'build-once',
      level: 'practical',
      question: '스테이징과 운영에 같은 빌드 결과물을 써야 하는 이유는?',
      answer: `스테이징에서 검증한 것과 운영에 나가는 것이 정확히 같아야 검증이 의미가 있기 때문입니다. 운영 배포 때 다시 빌드하면 그 사이 의존성의 새 버전이 들어오거나 빌드 환경이 달라져, 스테이징에서 확인하지 않은 결과물이 나갈 수 있습니다.

그래서 한 번 빌드한 이미지에 커밋 해시 같은 변하지 않는 태그를 붙여 레지스트리에 올리고, 스테이징과 운영은 같은 태그를 씁니다. 환경마다 다른 값(DB 주소, 키)은 이미지에 넣지 않고 실행할 때 환경 변수로 주입합니다. 롤백도 이전 태그로 바꾸기만 하면 됩니다.`,
      keywords: [
        '검증한 것 = 배포하는 것',
        '재빌드 시 차이 발생',
        '불변 태그(커밋 해시)',
        '환경 차이는 환경 변수',
        '이전 태그로 롤백',
      ],
      sources: [
        FOWLER_CD,
        { title: '12 Factor App — 설정', url: 'https://12factor.net/ko/config' },
      ],
    },
    {
      id: 'secrets',
      level: 'practical',
      frequent: true,
      question: 'API 키나 비밀번호 같은 비밀값은 어떻게 관리하나요?',
      answer: `코드, Git 저장소, 컨테이너 이미지에 넣지 않습니다. 한 번 커밋되면 기록에 남고, 이미지에 들어가면 레지스트리 접근자가 꺼낼 수 있기 때문입니다.

CI에서는 GitHub Actions Secrets 같은 저장소에 두고 필요한 단계에서만 꺼내며 로그에는 가려지게 합니다. 운영 서버는 클라우드 비밀 관리 서비스나 환경 변수로 실행 시 주입합니다. 환경별로 다른 키를 쓰고, 키마다 필요한 최소 권한만 주며, 주기적으로 교체하고, 유출되면 즉시 폐기·재발급합니다. 로컬 .env 파일은 .gitignore로 제외합니다.`,
      keywords: [
        '코드·Git·이미지에 넣지 않음',
        'CI 비밀 저장소(로그 마스킹)',
        '실행 시 주입',
        '환경별 분리·최소 권한',
        '주기적 교체·유출 시 폐기',
      ],
      sources: [
        {
          title: 'GitHub — Actions에서 비밀값 쓰기',
          url: 'https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets',
        },
      ],
    },
    {
      id: 'pr-vs-deploy-pipeline',
      level: 'advanced',
      question: 'PR 검사 파이프라인과 배포 파이프라인을 왜 나누나요?',
      answer: `PR 검사는 아직 검증되지 않은 코드를 대상으로 하므로, 비밀값 없이 린트·테스트·빌드만 돌게 만듭니다. 외부 기여자의 PR에서도 안전하게 돌 수 있고, 악의적인 코드가 배포 키에 닿는 것을 막습니다.

배포 파이프라인은 리뷰와 검사를 통과해 브랜치에 합쳐진 뒤에만 실행되고, 이때만 서버 접속 키나 레지스트리 토큰 같은 비밀값을 씁니다. 운영 배포에는 환경 보호 규칙이나 승인 단계를 둘 수 있습니다. 이렇게 나누면 검사 → 합치기 → 배포 순서가 강제되고, 권한이 필요한 작업의 범위가 좁아집니다.`,
      keywords: [
        'PR 검사는 비밀값 없이',
        '검증 안 된 코드와 비밀값 분리',
        '배포는 머지 후에만',
        '환경 보호·승인 단계',
        '권한 범위 축소',
      ],
      sources: [GH_ACTIONS],
    },
    {
      id: 'pipeline-file',
      level: 'practical',
      frequent: true,
      question:
        '직접 만든 CI/CD 파이프라인을 설명해 주세요. 배포가 동시에 두 번 돌면 어떻게 되나요?',
      answer: `PR이 올라오면 린트, 타입 검사, 테스트가 나란히 돕니다. 의존성은 잠금 파일 그대로 설치하고, 받은 것은 캐시해 둡니다.

main에 합쳐진 뒤에만 배포 작업이 돕니다. 검사가 모두 통과해야 하고, 운영 환경에는 승인을 걸 수 있습니다. 이미지는 한 번만 만들어 커밋 번호를 붙이고, 스테이징에서 확인한 그것을 그대로 운영에 올립니다.

겹치는 배포는 concurrency 그룹으로 막습니다. 그러지 않으면 먼저 시작한 옛 버전이 늦게 끝나면서 새 버전을 덮을 수 있습니다.

권한은 기본을 읽기로 두고, 배포 작업에만 OIDC로 잠깐 쓰는 권한을 받게 합니다. 저장소에 오래가는 열쇠를 두지 않으려는 것입니다.`,
      keywords: [
        'PR 검사와 배포 분리',
        'needs, if',
        'concurrency',
        '한 번만 빌드',
        'OIDC, 최소 권한',
      ],
      sources: [
        {
          title: 'GitHub — Workflow syntax',
          url: 'https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax',
        },
        {
          title: 'GitHub — OpenID Connect',
          url: 'https://docs.github.com/en/actions/concepts/security/openid-connect',
        },
      ],
    },
  ],
};
