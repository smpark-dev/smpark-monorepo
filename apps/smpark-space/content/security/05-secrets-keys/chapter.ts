import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const SECRETS_CS = {
  title: 'OWASP Cheat Sheet — Secrets Management',
  url: 'https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html',
};
const AWS_KMS = {
  title: 'AWS KMS — Cryptography essentials(봉투 암호화)',
  url: 'https://docs.aws.amazon.com/kms/latest/developerguide/kms-cryptography.html',
};
const AWS_SM = {
  title: 'AWS Secrets Manager — 소개',
  url: 'https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html',
};
const GH_SECRET_SCAN = {
  title: 'GitHub — About secret scanning',
  url: 'https://docs.github.com/en/code-security/secret-scanning/introduction/about-secret-scanning',
};
const GH_ACTIONS_SECRETS = {
  title: 'GitHub Actions — Using secrets',
  url: 'https://docs.github.com/en/actions/security-for-github-actions/security-guides/using-secrets-in-github-actions',
};
const CRYPTO_STORAGE = {
  title: 'OWASP Cheat Sheet — Cryptographic Storage',
  url: 'https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html',
};

export const secretsKeys: Chapter = {
  slug: 'secrets-keys',
  order: 5,
  title: '비밀값과 키 관리 — 건물 열쇠 관리',
  summary:
    '비밀값을 코드에서 분리하는 이유, 비밀 관리 서비스와 서버 역할 권한, KMS와 봉투 암호화, 키 교체와 유출 대응',
  importance: 'frequent',
  goals: [
    '비밀값을 두면 안 되는 곳과 두는 곳을 말할 수 있습니다.',
    'KMS와 봉투 암호화가 무엇을 지키는지 설명할 수 있습니다.',
    '비밀값이 유출됐을 때의 대응 순서를 말할 수 있습니다.',
  ],
  minutes: 13,
  prerequisites: '3장(해시, 암호화, 서명), 배포·인프라 3장(CI/CD)',
  Note,
  deep: {
    summary:
      '지운 비밀번호를 깃에서 다시 꺼내고, 봉투 암호화를 직접 만들어 키 교체가 얼마나 빠른지 쟀습니다.',
    minutes: 7,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'where-secrets',
      level: 'basic',
      frequent: true,
      question: 'API 키나 DB 비밀번호 같은 비밀값은 어디에 보관하나요?',
      answer: `비밀값을 소스 코드나 설정 파일에 넣어 커밋하면 저장소에 접근할 수 있는 모든 사람이 보고 커밋 기록에 계속 남으며, 공개 저장소라면 자동 수집 봇이 곧바로 가져갑니다. Docker 이미지나 프론트엔드 번들에 넣어도 받은 사람 누구나 꺼낼 수 있습니다.

그래서 코드와 분리해 실행 환경에서 주입합니다. 로컬 개발은 gitignore한 .env 파일과 값이 빠진 예시 파일을 쓰고, CI는 GitHub Actions Secrets 같은 CI 비밀값 저장소를, 운영은 AWS Secrets Manager나 Vault 같은 비밀 관리 서비스를 씁니다. 서버는 클라우드 IAM 역할 같은 자기 신원으로 필요한 비밀만 읽을 수 있게 최소 권한을 주고, 비밀값이 로그에 찍히지 않도록 주의합니다.`,
      keywords: [
        '코드·저장소·이미지·프론트엔드 금지',
        '커밋 기록에 남음',
        '실행 환경에서 주입',
        '.env는 gitignore',
        'CI 비밀값·비밀 관리 서비스',
        'IAM 역할·최소 권한·로그 주의',
      ],
      followUps: ['leaked-secret', 'envelope'],
      sources: [SECRETS_CS, GH_ACTIONS_SECRETS],
    },
    {
      id: 'leaked-secret',
      level: 'practical',
      frequent: true,
      question: '비밀값이 GitHub에 커밋되었다면 어떻게 대응하나요?',
      answer: `가장 먼저 해당 키를 즉시 폐기하고 새로 발급해 교체합니다. 공개된 순간 이미 복사되었다고 가정해야 하므로, 커밋 기록을 지우는 것보다 키를 무효화하는 것이 우선입니다. 그다음 해당 키의 사용 기록을 확인해 공격자가 이미 사용했는지, 어떤 데이터에 접근했는지 조사하고 필요하면 추가 조치를 합니다.

이후 git filter-repo 같은 도구로 기록에서 제거하지만, 이미 포크나 복제되었을 수 있어 이것만으로는 안전하지 않습니다. 재발을 막기 위해 gitleaks 같은 커밋 전 비밀값 검사, GitHub의 secret scanning과 push protection을 켜고, 비밀값을 코드에서 분리하는 구조를 팀 규칙으로 정합니다.`,
      keywords: [
        '즉시 폐기·재발급이 최우선',
        '이미 복사됐다고 가정',
        '사용 기록 조사',
        '기록 삭제는 보조',
        'pre-commit 검사·secret scanning·push protection',
      ],
      sources: [GH_SECRET_SCAN, SECRETS_CS],
    },
    {
      id: 'envelope',
      level: 'practical',
      question: 'KMS와 봉투 암호화(envelope encryption)는 무엇이고 왜 쓰나요?',
      answer: `KMS는 암호 키를 안전하게 생성하고 보관하며, 키를 외부로 꺼내지 않고 암호화와 복호화를 대신 수행하고 모든 사용을 기록하는 서비스입니다. 봉투 암호화는 실제 데이터는 데이터 키로 암호화하고, 그 데이터 키는 KMS의 마스터 키로 암호화해 암호화된 데이터와 함께 저장하는 방식입니다.

데이터를 복호화할 때는 암호화된 데이터 키를 KMS에 보내 평문 데이터 키를 받고, 그것으로 데이터를 풉니다. 이렇게 하면 마스터 키는 KMS 밖으로 나오지 않아 데이터베이스가 통째로 유출되어도 KMS 권한 없이는 풀 수 없고, 대량 데이터는 로컬에서 빠른 대칭키로 처리하면서 KMS 호출은 키에 대해서만 하므로 성능도 유지됩니다. 또 마스터 키 교체와 권한 회수, 사용 감사를 중앙에서 할 수 있습니다.`,
      keywords: [
        'KMS = 키 생성·보관·대리 연산·기록',
        '데이터 키로 데이터 암호화',
        '마스터 키로 데이터 키 암호화',
        '마스터 키는 밖으로 안 나옴',
        'DB 유출에도 보호',
        '성능·중앙 관리',
      ],
      sources: [AWS_KMS, CRYPTO_STORAGE],
    },
    {
      id: 'key-rotation',
      level: 'advanced',
      question: '키나 비밀값을 서비스 중단 없이 교체하려면 어떻게 설계하나요?',
      answer: `교체 중에는 옛 키와 새 키가 함께 쓰이는 시간이 있으므로, 처음부터 여러 키를 동시에 받아들일 수 있게 설계합니다. 새 키를 추가해 검증 쪽이 두 키를 모두 받게 한 뒤, 발급이나 암호화 쪽을 새 키로 전환하고, 옛 키로 만든 토큰이나 세션이 모두 만료되면 옛 키를 폐기하는 순서로 진행합니다.

JWT 서명 키라면 토큰 헤더의 kid로 어떤 키인지 구분하고 JWKS에 두 공개 키를 함께 공개해 두며, 암호화 키라면 암호문에 키 버전을 함께 저장해 복호화 시 맞는 키를 고르고 필요하면 새 키로 재암호화합니다. DB 비밀번호는 두 사용자 계정을 번갈아 쓰거나 비밀 관리 서비스의 자동 교체 기능을 사용합니다. 교체 절차를 자동화하고 정기적으로 실행해 두면 유출 시에도 빠르게 대응할 수 있습니다.`,
      keywords: [
        '여러 키 동시 수용',
        '추가 → 전환 → 만료 후 폐기',
        'JWT kid·JWKS에 두 키',
        '암호문에 키 버전',
        'DB 계정 교대·자동 교체',
        '절차 자동화·정기 실행',
      ],
      sources: [SECRETS_CS, AWS_SM],
    },
  ],
};
