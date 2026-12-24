import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

export const iacGitops: Chapter = {
  slug: 'iac-gitops',
  order: 13,
  title: '코드로 만드는 인프라(IaC)와 GitOps — 아파트 설계 도면',
  summary: '테라폼의 plan과 apply, 상태 파일, 드리프트, GitOps와 Argo CD',
  importance: 'good',
  goals: [
    '인프라를 코드로 적어 얻는 것과 드는 비용을 말할 수 있습니다.',
    'plan에서 무엇을 먼저 봐야 하는지 말할 수 있습니다.',
    '밀어 넣는 배포와 가져오는 배포의 차이를 설명할 수 있습니다.',
  ],
  minutes: 11,
  prerequisites: '3장(CI/CD), 8장(쿠버네티스)',
  Note,
  questions: [
    {
      id: 'why-iac',
      level: 'basic',
      frequent: true,
      question: 'IaC란 무엇이고 왜 쓰나요?',
      answer: `서버, 네트워크, 데이터베이스 같은 인프라를 코드로 적고 그 코드로 만들고 바꾸는 방법입니다. 콘솔에서 직접 만들면 누가 왜 바꿨는지 남지 않고, 같은 환경을 다시 만들기 어렵습니다.

코드로 두면 변경 이력이 남고, 적용 전에 리뷰하며, 스테이징과 운영을 같은 정의로 만들 수 있습니다. 장애로 잃어도 다시 만들 수 있습니다.

대신 상태 파일 관리와 배우는 비용이 생깁니다. 서버 한 대짜리 서비스라면 도커 컴포즈 파일과 설치 스크립트를 저장소에 두는 것으로 충분할 수 있습니다.`,
      keywords: ['이력', '리뷰', '재현', '선언형', '비용'],
      followUps: ['terraform-state'],
      sources: [
        { title: 'Terraform — 소개', url: 'https://developer.hashicorp.com/terraform/intro' },
      ],
    },
    {
      id: 'terraform-plan-review',
      level: 'practical',
      frequent: true,
      question: '테라폼 변경을 팀에서 안전하게 적용하려면 어떻게 하나요?',
      answer: `풀 리퀘스트마다 CI가 plan을 돌려 결과를 보여 주고, 리뷰어가 코드와 계획을 함께 봅니다. 합쳐진 뒤 저장해 둔 계획을 CI가 apply합니다. 개인 노트북에서는 적용하지 않습니다.

계획에서는 삭제와 교체를 먼저 봅니다. 작은 속성 변경도 교체를 일으켜 데이터베이스가 사라질 수 있습니다. 중요한 자원에는 prevent_destroy와 클라우드의 삭제 보호를 함께 켭니다.

운영과 스테이징의 상태를 나누고, 스테이징에 먼저 적용합니다.`,
      keywords: ['PR에서 plan', 'destroy와 교체 확인', 'CI에서 apply', '삭제 보호', '환경 분리'],
      sources: [
        {
          title: 'Terraform — plan',
          url: 'https://developer.hashicorp.com/terraform/cli/commands/plan',
        },
        {
          title: 'Terraform — lifecycle',
          url: 'https://developer.hashicorp.com/terraform/language/meta-arguments/lifecycle',
        },
      ],
    },
    {
      id: 'terraform-state',
      level: 'practical',
      frequent: true,
      question: '테라폼의 상태 파일은 무엇이고 어떻게 관리해야 하나요?',
      answer: `코드에 적은 자원과 실제로 만들어진 자원의 대응을 적어 둔 파일입니다. 이것이 없으면 테라폼은 이미 있는 자원을 모르고 새로 만들려고 합니다.

팀에서는 원격 저장소에 두고 잠금을 켜서 두 사람이 동시에 적용하지 못하게 합니다. 버전 관리를 켜 두면 망가졌을 때 되돌릴 수 있습니다.

비밀번호 같은 값이 평문으로 들어갈 수 있으므로 Git에 올리지 않고, 암호화하고 접근을 제한합니다.`,
      keywords: ['코드와 실제의 대응', '원격 저장', '잠금', '버전', '비밀값'],
      sources: [
        {
          title: 'Terraform — 상태',
          url: 'https://developer.hashicorp.com/terraform/language/state',
        },
      ],
    },
    {
      id: 'config-drift',
      level: 'practical',
      frequent: true,
      question: '누군가 콘솔에서 직접 설정을 바꾸면 어떤 문제가 생기나요?',
      answer: `코드와 실제가 어긋나는 드리프트가 됩니다. 다음에 테라폼을 적용하면 직접 바꾼 내용이 되돌아가므로, 급하게 막은 설정이 풀려 장애가 다시 날 수 있습니다.

정기적으로 plan을 돌려 차이를 찾고 알립니다. detailed-exitcode 옵션을 쓰면 차이가 있을 때 종료 코드가 2라 자동화하기 쉽습니다.

평소에는 사람의 운영 쓰기 권한을 줄이고 CI로만 바꾸게 합니다. 긴급히 직접 고쳤다면 바로 코드에 반영합니다.`,
      keywords: ['드리프트', '적용하면 되돌아감', '정기 plan', '쓰기 권한 제한', '코드에 반영'],
      sources: [
        {
          title: 'Terraform — 드리프트 다루기',
          url: 'https://developer.hashicorp.com/terraform/tutorials/state/resource-drift',
        },
      ],
    },
    {
      id: 'gitops-pull',
      level: 'advanced',
      question: 'GitOps는 CI에서 바로 배포하는 것과 무엇이 다른가요?',
      answer: `CI가 배포하면 밖에서 클러스터로 밀어 넣으므로 CI가 운영 접근 권한을 가져야 합니다. GitOps는 클러스터 안의 도구가 Git을 지켜보다가 바뀌면 가져와 적용합니다. 밖에 운영 권한을 줄 필요가 없습니다.

도구가 실제 상태와 Git을 계속 비교하므로 누가 직접 바꾼 것도 알아차리고, 설정에 따라 되돌립니다. 배포 이력이 곧 Git 이력이고 되돌리기도 Git으로 합니다.

CI는 이미지를 만들고 설정 저장소의 태그를 바꾸는 데서 끝납니다. 비밀값은 Git에 평문으로 둘 수 없어 외부 시크릿 저장소 등을 함께 써야 합니다.`,
      keywords: ['당기는 방식', 'CI에 운영 권한 없음', '계속 비교', 'Git이 정답', '비밀값은 따로'],
      sources: [
        { title: 'Argo CD — 개요', url: 'https://argo-cd.readthedocs.io/en/stable/' },
        { title: 'OpenGitOps — 원칙', url: 'https://opengitops.dev/' },
      ],
    },
  ],
};
