import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const PW_CS = {
  title: 'OWASP Cheat Sheet — Password Storage',
  url: 'https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html',
};
const AUTH_CS = {
  title: 'OWASP Cheat Sheet — Authentication',
  url: 'https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html',
};
const NIST = {
  title: 'NIST SP 800-63B — Authentication and Authenticator Management',
  url: 'https://pages.nist.gov/800-63-4/sp800-63b.html',
};
const RFC9106 = { title: 'RFC 9106 — Argon2', url: 'https://www.rfc-editor.org/rfc/rfc9106' };

export const passwordAuth: Chapter = {
  slug: 'password-auth',
  order: 2,
  title: '비밀번호 저장과 로그인 보안 — 과일을 갈아 주스만 보관하기',
  summary:
    '암호화가 아닌 해시로 저장하는 이유, 솔트, Argon2id·bcrypt 같은 느린 해시, 무차별 대입·크리덴셜 스터핑 방어, 비밀번호 정책, 다중 인증',
  importance: 'core',
  goals: [
    '비밀번호를 해시로 저장해야 하는 이유와 솔트의 역할을 설명할 수 있습니다.',
    '일반 해시 대신 느린 해시를 써야 하는 이유를 말할 수 있습니다.',
    '로그인 공격 종류와 대응, 다중 인증의 효과를 설명할 수 있습니다.',
  ],
  minutes: 16,
  prerequisites: '네트워크 5장(쿠키, 세션, 토큰)',
  Note,
  deep: {
    summary: '해시마다 걸리는 시간을 재고, 저장된 글자를 잘라 읽고, 시간으로 새는 아이디를 봅니다.',
    minutes: 12,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'how-store-password',
      level: 'basic',
      frequent: true,
      must: true,
      question: '비밀번호는 데이터베이스에 어떻게 저장해야 하나요?',
      answer: `비밀번호는 평문은 물론 되돌릴 수 있는 암호화로도 저장하지 않고, 되돌릴 수 없는 단방향 해시로 저장합니다. 암호화는 키가 함께 유출되면 모든 비밀번호가 풀리지만, 해시는 저장값에서 원래 비밀번호를 계산해 낼 수 없습니다. 로그인할 때는 입력한 비밀번호를 같은 방식으로 해시해 저장된 값과 비교합니다.

이때 사용자마다 다른 무작위 솔트를 섞고, Argon2id, scrypt, bcrypt처럼 계산 비용을 조절할 수 있는 비밀번호 전용 해시 함수를 검증된 라이브러리로 사용합니다. 서버도 원래 비밀번호를 알 수 없으므로 비밀번호 찾기는 원문을 알려 주는 것이 아니라 재설정 방식이어야 합니다.`,
      keywords: [
        '평문·암호화 금지',
        '단방향 해시',
        '입력값을 해시해 비교',
        '사용자별 솔트',
        'Argon2id·scrypt·bcrypt',
        '찾기 대신 재설정',
      ],
      followUps: ['why-salt', 'why-slow-hash'],
      sources: [PW_CS],
    },
    {
      id: 'why-salt',
      level: 'basic',
      frequent: true,
      question: '솔트(salt)는 왜 필요한가요?',
      answer: `솔트 없이 해시하면 같은 비밀번호는 항상 같은 해시값이 됩니다. 그래서 공격자는 흔한 비밀번호들의 해시를 미리 계산해 둔 레인보우 테이블로 유출된 해시를 바로 찾아낼 수 있고, 같은 해시를 가진 사용자들이 같은 비밀번호를 쓴다는 것도 알 수 있습니다.

솔트는 사용자마다 다른 무작위 값을 비밀번호와 함께 해시하는 것으로, 같은 비밀번호라도 저장값이 달라져 미리 계산한 표가 쓸모없어지고, 공격자는 사용자마다 따로 계산해야 합니다. 솔트는 비밀일 필요가 없어 해시값과 함께 저장하며, 충분히 길고 예측할 수 없는 값을 사용자마다 새로 만들어야 합니다. 비밀번호 해시 라이브러리는 솔트 생성과 저장을 자동으로 처리합니다.`,
      keywords: [
        '같은 비밀번호 = 같은 해시',
        '레인보우 테이블',
        '동일 비밀번호 노출',
        '사용자별 무작위 값',
        '사전 계산 무력화',
        '비밀 아님·함께 저장',
      ],
      sources: [PW_CS],
    },
    {
      id: 'why-slow-hash',
      level: 'practical',
      frequent: true,
      question:
        'SHA-256으로 비밀번호를 해시하면 안 되는 이유는? bcrypt와 Argon2는 무엇이 다른가요?',
      answer: `SHA-256은 데이터 무결성 확인을 위해 빠르게 계산되도록 설계된 해시라서, GPU로 초당 수십억 번 계산할 수 있습니다. 해시가 유출되면 솔트가 있어도 흔한 비밀번호와 사전 단어를 매우 빠르게 대입해 찾아낼 수 있습니다.

비밀번호 전용 해시는 의도적으로 느리게 만들어 공격자의 시도 속도를 크게 줄입니다. bcrypt는 비용 인자로 반복 횟수를 조절하며 오래 검증되어 널리 쓰이지만, 입력의 72바이트까지만 사용하고 메모리 사용량은 작습니다. Argon2id는 계산 시간과 함께 메모리 사용량과 병렬성을 조절할 수 있어, 메모리가 제한된 GPU나 전용 하드웨어 공격에 더 강하며 OWASP가 우선 권장합니다. 어떤 함수든 서버에서 적당한 시간이 걸리도록 비용을 설정하고 하드웨어 발전에 맞춰 올리며, 로그인 성공 시 새 설정으로 다시 해시해 점진적으로 갱신합니다.`,
      keywords: [
        'SHA-256 = 빠른 범용 해시',
        'GPU 대량 대입',
        '느린 해시로 시도 속도 감소',
        'bcrypt = 비용 인자·72바이트 제한',
        'Argon2id = 시간·메모리·병렬성 조절',
        '비용 상향·로그인 시 재해시',
      ],
      sources: [PW_CS, RFC9106],
    },
    {
      id: 'login-attacks',
      level: 'practical',
      question: '무차별 대입과 크리덴셜 스터핑 공격은 어떻게 막나요?',
      answer: `무차별 대입은 한 계정에 여러 비밀번호를 계속 시도하는 공격이고, 크리덴셜 스터핑은 다른 사이트에서 유출된 아이디와 비밀번호 조합을 그대로 여러 계정에 시도하는 공격입니다. 크리덴셜 스터핑은 계정마다 시도 횟수가 적어 계정별 제한만으로는 잘 막히지 않습니다.

계정과 IP, 기기 기준으로 로그인 시도 횟수를 제한하고 실패가 반복되면 대기 시간을 늘리며, 의심스러우면 추가 확인을 요구합니다. 가입과 변경 시 유출된 비밀번호 목록과 대조해 막고, 새로운 기기나 지역에서의 로그인처럼 이상한 패턴을 탐지해 알립니다. 로그인 실패 메시지는 아이디와 비밀번호 중 무엇이 틀렸는지 구분하지 않아 계정 존재 여부를 숨기고, 가장 효과적인 방어로 다중 인증을 적용합니다.`,
      keywords: [
        '무차별 대입 = 한 계정 반복',
        '크리덴셜 스터핑 = 유출 조합 재사용',
        '계정·IP·기기별 제한·점진적 대기',
        '유출 비밀번호 대조',
        '이상 로그인 탐지',
        '동일 실패 메시지·다중 인증',
      ],
      sources: [AUTH_CS],
    },
    {
      id: 'password-policy-mfa',
      level: 'advanced',
      question: '요즘 권장하는 비밀번호 정책은? 다중 인증은 왜 효과적인가요?',
      answer: `NIST SP 800-63B 같은 최신 기준은 대문자, 숫자, 특수문자 조합 강제와 주기적인 비밀번호 변경 강제를 권하지 않습니다. 이런 규칙은 사용자가 예측 가능한 패턴으로 비밀번호를 만들거나 조금씩만 바꾸게 해 실제 보안을 높이지 못하기 때문입니다. 대신 충분한 최소 길이를 요구하고 긴 비밀번호와 붙여 넣기를 허용하며, 유출되었거나 흔한 비밀번호 목록과 대조해 거부하고, 유출이 의심될 때만 변경을 요구하도록 권합니다.

다중 인증은 비밀번호처럼 아는 것에 인증 앱이나 보안 키처럼 가진 것, 생체 정보 같은 다른 종류의 요소를 더하므로, 비밀번호가 유출되거나 추측되어도 다른 요소 없이는 로그인할 수 없습니다. 특히 WebAuthn 기반의 보안 키와 패스키는 등록된 도메인에서만 동작해 가짜 사이트로 유도하는 피싱에도 강하며, SMS 인증은 번호 탈취 위험이 있어 더 강한 방식을 우선합니다.`,
      keywords: [
        '조합 규칙·주기적 변경 강제 비권장',
        '최소 길이·긴 비밀번호 허용',
        '유출·흔한 비밀번호 차단',
        '유출 의심 시에만 변경',
        'MFA = 다른 종류의 요소',
        '패스키·보안 키 = 피싱 저항, SMS는 약함',
      ],
      sources: [NIST, AUTH_CS],
    },
  ],
};
