import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

export const aiAssistedDev: Chapter = {
  slug: 'ai-assisted-dev',
  order: 6,
  title: 'AI와 함께 개발하기 — 손이 빠른 새 동료',
  summary: '맡길 일 고르기, 잘 부탁하기, 확인하기, 없는 패키지와 책임',
  importance: 'frequent',
  goals: [
    'AI 도구를 어떻게 쓰는지 묻는 질문에 내 기준으로 답할 수 있습니다.',
    'AI가 쓴 코드를 확인하는 방법을 말할 수 있습니다.',
    '없는 패키지를 노리는 공격을 설명할 수 있습니다.',
  ],
  minutes: 7,
  Note,
  questions: [
    {
      id: 'how-you-use-ai',
      level: 'basic',
      frequent: true,
      must: true,
      question: '개발할 때 AI 도구를 어떻게 활용하시나요?',
      answer: `틀렸을 때 제가 알아볼 수 있는 일에 먼저 씁니다. 테스트의 뼈대, 반복되는 코드, 처음 보는 코드의 설명, 오류 원인의 후보 찾기 같은 일입니다. 인증과 결제, 데이터 변경은 설계를 제가 정하고 도움만 받습니다.

부탁할 때는 목표와 제약, 끝난 기준을 적고, 큰일은 계획부터 받아 고칩니다. 결과는 작은 단위로 받아 읽고 테스트로 확인합니다.

올린 코드의 책임은 저에게 있으므로 설명할 수 없는 코드는 올리지 않습니다. 실제로 AI의 답이 틀렸던 것을 어떻게 알아챘는지 겪은 일을 하나 덧붙이면 좋습니다.`,
      keywords: ['틀렸을 때 알아볼 수 있는 일', '끝난 기준', '작은 단위', '검증', '책임'],
      followUps: ['verify-ai-code'],
      sources: [{ title: 'DORA — AI 보조 개발 연구', url: 'https://dora.dev/ai/' }],
    },
    {
      id: 'verify-ai-code',
      level: 'practical',
      frequent: true,
      question: 'AI가 만든 코드를 어떻게 검증하나요?',
      answer: `먼저 작은 단위로 받아 모든 줄을 읽습니다. 왜 필요한지 설명할 수 없는 줄은 묻거나 뺍니다. 쓰인 함수와 옵션이 지금 버전에 있는지 공식 문서로 확인합니다.

테스트는 경계와 실패하는 경우를 직접 정합니다. AI가 쓴 테스트는 코드를 일부러 틀리게 고쳤을 때 실패하는지 확인합니다. 구현을 그대로 베낀 테스트는 늘 통과하기 때문입니다.

권한 검사, 입력 검증, 동시성처럼 정상 화면에서는 드러나지 않는 부분을 따로 살피고, 린트와 보안 검사, 다른 사람의 리뷰를 똑같이 거칩니다.`,
      keywords: [
        '작은 단위',
        '모든 줄 설명',
        '공식 문서',
        '테스트를 일부러 깨 보기',
        '권한과 동시성',
      ],
      sources: [
        {
          title: 'OWASP — 코드 리뷰 안내서',
          url: 'https://owasp.org/www-project-code-review-guide/',
        },
      ],
    },
    {
      id: 'ai-package-risk',
      level: 'advanced',
      question: 'AI가 추천한 라이브러리를 설치할 때 무엇을 조심해야 하나요?',
      answer: `존재하지 않는 이름을 지어낼 수 있습니다. 공격자가 자주 지어내는 이름을 미리 등록해 악성 코드를 넣어 두는 것을 슬롭스쿼팅이라고 합니다. 설치 스크립트가 돌면 설치만으로도 피해를 볼 수 있습니다.

설치 전에 공식 저장소와 이름의 철자, 만든 사람, 내려받은 횟수, 등록일을 확인합니다. 꼭 필요한지도 봅니다.

잠금 파일을 커밋하고 CI에서는 그대로만 설치하며, 취약점 검사를 돌립니다. 자동으로 명령을 실행하는 도구라면 설치 전에 사람이 승인하게 합니다.`,
      keywords: ['환각된 이름', '슬롭스쿼팅', '설치 스크립트', '출처 확인', '잠금 파일', '승인'],
      sources: [
        {
          title: 'USENIX Security 2025 — 패키지 환각 연구',
          url: 'https://www.usenix.org/conference/usenixsecurity25/presentation/spracklen',
        },
      ],
    },
  ],
};
