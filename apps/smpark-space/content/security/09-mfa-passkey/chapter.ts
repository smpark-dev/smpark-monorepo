import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const RFC6238 = { title: 'RFC 6238 — TOTP', url: 'https://www.rfc-editor.org/rfc/rfc6238' };
const NIST = {
  title: 'NIST SP 800-63B — Authentication and Authenticator Management',
  url: 'https://pages.nist.gov/800-63-4/sp800-63b.html',
};
const MFA_CS = {
  title: 'OWASP Cheat Sheet — Multifactor Authentication',
  url: 'https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html',
};
const AUTH_CS = {
  title: 'OWASP Cheat Sheet — Authentication',
  url: 'https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html',
};
const MDN_PASSKEYS = {
  title: 'MDN — Passkeys',
  url: 'https://developer.mozilla.org/en-US/docs/Web/Security/Authentication/Passkeys',
};
const WEBAUTHN = {
  title: 'W3C — Web Authentication',
  url: 'https://www.w3.org/TR/webauthn-3/',
};

export const mfaPasskey: Chapter = {
  slug: 'mfa-passkey',
  order: 9,
  title: '다중 인증과 패스키 — 초소의 암구호',
  summary:
    '인증 앱의 여섯 자리가 인터넷 없이도 맞는 원리, 재사용과 찍기 막기, 비밀키와 복구 코드 보관, 끌 때 다시 확인하기, 피싱에 강한 패스키',
  importance: 'good',
  goals: [
    '인증 앱의 번호가 어떻게 만들어지고 왜 서버와 맞는지 설명할 수 있습니다.',
    '두 번째 인증을 구현할 때 빠뜨리기 쉬운 것을 다섯 가지 이상 말할 수 있습니다.',
    '패스키가 가짜 사이트에 강한 까닭을 주소와 서명으로 설명할 수 있습니다.',
  ],
  minutes: 17,
  prerequisites: '보안 2장(비밀번호 저장), 3장(해시, 암호화, 서명)',
  Note,
  deep: {
    summary:
      '여섯 자리를 코드로 직접 만들고, 같은 번호를 동시에 보내 보고, 진짜 주소와 가짜 주소에서 패스키로 로그인해 봅니다.',
    minutes: 14,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'totp-offline',
      level: 'basic',
      frequent: true,
      question: '인증 앱은 인터넷이 없어도 어떻게 서버와 같은 번호를 만드나요?',
      answer: `처음 등록할 때 QR 코드로 비밀키를 한 번 나눠 갖고, 그 뒤로는 휴대폰과 서버가 각자 계산하기 때문입니다. 현재 시각을 30초로 나눈 값과 비밀키를 HMAC에 넣고, 나온 값의 일부를 여섯 자리 숫자로 바꿉니다. 비밀키와 시각이 같으면 결과도 같으니 통신할 필요가 없습니다. 이 규칙이 TOTP라는 표준이라 어느 회사의 인증 앱이든 같은 번호가 나옵니다.

시계가 조금 어긋날 수 있어 서버는 보통 앞뒤 한 칸의 번호도 받아 줍니다. 그만큼 번호 하나가 통하는 시간이 90초로 늘어나므로, 한 번 쓴 번호는 다시 받지 않게 따로 막아야 합니다.`,
      keywords: ['비밀키를 한 번 공유', '30초 단위의 시각', 'HMAC', '각자 계산', '앞뒤 한 칸 허용'],
      followUps: ['totp-pitfalls', 'mfa-secret-storage'],
      sources: [RFC6238],
    },
    {
      id: 'mfa-methods',
      level: 'basic',
      question: '문자 메시지, 인증 앱, 패스키는 무엇이 다른가요?',
      answer: `셋 다 비밀번호에 "가진 것"을 더하지만 뚫리는 방식이 다릅니다. 문자는 통신사를 속여 전화번호를 옮겨 가는 심 스와핑에 약합니다. 인증 앱은 번호를 휴대폰 안에서 만들어 통신사를 거치지 않지만, 가짜 사이트에 속아 직접 입력하면 그대로 넘어갑니다.

패스키는 사용자가 읽고 옮겨 적는 값이 없습니다. 브라우저가 지금 주소를 확인한 뒤 기기가 서명하므로 가짜 사이트에서는 서명 자체가 만들어지지 않습니다. 그래서 피싱까지 막으려면 패스키나 보안 키가 필요합니다. 다만 문자라도 없는 것보다는 훨씬 낫습니다.`,
      keywords: ['심 스와핑', '기기에서 생성', '옮겨 적는 값은 피싱에 약함', '주소에 묶인 서명'],
      followUps: ['passkey-vs-password', 'passkey-phishing'],
      sources: [MFA_CS, NIST],
    },
    {
      id: 'passkey-vs-password',
      level: 'basic',
      frequent: true,
      question: '패스키는 비밀번호와 무엇이 다른가요?',
      answer: `비밀번호는 사용자와 서버가 같은 비밀을 두고 견주는 방식이고, 패스키는 비밀을 건네지 않고 서명으로 증명하는 방식입니다. 등록할 때 기기가 사이트마다 열쇠 한 쌍을 만들어 개인키는 기기에 두고 공개키만 서버에 줍니다. 로그인할 때 서버가 무작위 문제를 내면 기기가 지문이나 화면 잠금으로 주인을 확인하고 개인키로 서명합니다.

그래서 서버의 DB가 새어 나가도 공개키로는 로그인할 수 없고, 사이트마다 열쇠가 달라 한곳에서 샌 것을 다른 곳에 쓸 수도 없습니다. 지문 정보는 기기 밖으로 나가지 않습니다.`,
      keywords: [
        '공개키·개인키',
        '무작위 문제에 서명',
        '서버에는 공개키만',
        '사이트마다 다른 열쇠',
        '생체 정보는 기기 안에',
      ],
      followUps: ['passkey-phishing', 'add-passkey'],
      sources: [MDN_PASSKEYS],
    },
    {
      id: 'totp-pitfalls',
      level: 'practical',
      frequent: true,
      question: '인증 앱 방식(TOTP)을 직접 붙일 때 빠뜨리기 쉬운 것은 무엇인가요?',
      answer: `번호가 맞는지만 확인하고 끝내는 것입니다. 첫째, 재사용을 막아야 합니다. 사용자마다 마지막으로 받아 준 칸을 적고 그보다 큰 칸만 받되, 확인과 기록을 한 문장으로 묶어 동시에 온 요청도 하나만 통과시킵니다. 둘째, 계정마다 틀린 횟수를 셉니다. 여섯 자리는 백만 가지뿐이라 제한이 없으면 한 시간 안에도 맞힐 수 있습니다.

셋째, 비밀키는 암호화해 저장합니다. 넷째, 켤 때 번호를 한 번 맞혀야 활성화해서 QR 코드를 안 찍은 사용자가 잠기지 않게 합니다. 다섯째, 비밀번호만 맞은 상태에는 세션을 주지 않습니다. 여섯째, 끄거나 바꿀 때 서버에서 다시 확인하고, 휴대폰을 잃을 때를 위한 복구 코드를 줍니다.`,
      keywords: [
        '쓴 번호 재사용 막기',
        '원자적 확인·기록',
        '계정별 시도 제한',
        '비밀키 암호화',
        '확인 뒤 활성화',
        '복구 코드',
      ],
      followUps: ['mfa-secret-storage', 'mfa-pending-state', 'disable-mfa'],
      sources: [RFC6238, NIST, MFA_CS],
    },
    {
      id: 'mfa-secret-storage',
      level: 'practical',
      question: 'TOTP의 비밀키는 비밀번호처럼 해시로 저장하면 되나요? 복구 코드는요?',
      answer: `비밀키는 해시하면 안 됩니다. 서버도 번호를 계산하려면 원래 값이 있어야 하기 때문입니다. 그래서 되돌릴 수 있는 암호화를 하고, 열쇠는 DB가 아닌 비밀 관리 서비스나 KMS에 둡니다. DB만 새어 나갔을 때 두 번째 인증까지 함께 무너지는 것을 막기 위해서입니다.

복구 코드는 입력된 값과 견주기만 하면 되므로 해시로 저장합니다. 무작위로 만든 값이라 충분히 길면 빠른 해시로도 되지만, 짧으면 유출됐을 때 모두 대입해 볼 수 있습니다. NIST는 64비트 이상을 요구합니다. 한 번 쓴 코드는 바로 못 쓰게 합니다.`,
      keywords: [
        '계산하려면 원래 값 필요',
        '암호화, 열쇠는 DB 밖',
        '복구 코드는 해시',
        '64비트 이상',
        '한 번만 사용',
      ],
      followUps: ['lost-device'],
      sources: [NIST],
    },
    {
      id: 'mfa-pending-state',
      level: 'practical',
      question: '비밀번호는 맞았지만 두 번째 인증을 아직 안 한 사용자는 어떤 상태로 두어야 하나요?',
      answer: `아직 로그인하지 않은 상태로 둡니다. 흔한 실수는 비밀번호가 맞는 순간 로그인 세션을 만들고 화면만 번호 입력으로 보내는 것입니다. 그러면 다른 주소로 바로 들어가거나 API를 직접 불러 두 번째 인증을 건너뛸 수 있습니다.

그래서 번호 확인 API에만 쓸 수 있고 몇 분이면 끝나는 임시 토큰을 주고, 번호까지 맞으면 그때 세션을 새로 만듭니다. 임시 토큰으로도 틀린 횟수를 세고, 한 번 성공하면 버립니다. 세션에 "두 번째 인증을 통과했다"를 적어 두고 API마다 확인하는 방법도 있는데, 빠뜨린 API 하나가 구멍이 되므로 앞의 방법이 더 안전합니다.`,
      keywords: [
        '세션을 미리 주지 않기',
        '용도가 정해진 임시 토큰',
        '짧은 만료',
        '통과 뒤 세션 새로 만들기',
      ],
      followUps: ['totp-pitfalls', 'disable-mfa'],
      sources: [AUTH_CS, MFA_CS],
    },
    {
      id: 'disable-mfa',
      level: 'practical',
      question: '로그인한 사용자가 두 번째 인증을 끄려고 합니다. 서버는 무엇을 확인해야 하나요?',
      answer: `로그인되어 있다는 것만으로 허락하지 않고 그 자리에서 다시 인증받습니다. 훔친 세션이나 자리를 비운 컴퓨터일 수 있기 때문입니다. 비밀번호나 지금 쓰는 두 번째 인증을 요청에 함께 받아 서버가 확인하고, 틀린 횟수도 제한합니다. 화면에서만 비밀번호를 묻고 서버가 확인하지 않으면 API를 직접 부르는 사람은 막지 못합니다.

바뀌면 감사 로그에 남기고 본인에게 메일로 알립니다. 비밀번호 변경, 메일 주소 변경, 새 인증 수단 등록도 똑같이 다룹니다. 특히 이미 켜져 있을 때 비밀키를 새로 등록하는 길은 끄고 켜는 것과 같으므로 함께 막습니다.`,
      keywords: ['재인증', '서버에서 확인', '시도 제한', '본인 알림', '감사 로그'],
      followUps: ['lost-device'],
      sources: [MFA_CS, AUTH_CS],
    },
    {
      id: 'lost-device',
      level: 'practical',
      question: '휴대폰을 잃어버려 로그인하지 못하는 사용자는 어떻게 도와주나요?',
      answer: `잃어버리기 전에 준비하게 하는 것이 먼저입니다. 두 번째 인증을 켤 때 복구 코드를 주고 저장했는지 확인하며, 인증 수단을 둘 이상 등록하도록 권합니다. 복구 코드는 하나씩 한 번만 쓸 수 있고, 쓰면 본인에게 알립니다.

준비가 없었던 사용자는 본인 확인을 더 엄격하게 합니다. 고객센터에서 말로만 확인하고 꺼 주면 그곳이 가장 약한 문이 됩니다. 등록된 여러 경로로 확인하고, 바로 풀지 않고 며칠 기다리는 동안 기존 연락처로 알려 본인이 취소할 수 있게 합니다. 풀어 준 일은 누가 왜 했는지 남깁니다.`,
      keywords: [
        '복구 코드',
        '인증 수단을 둘 이상',
        '고객센터가 약한 고리',
        '대기 시간과 알림',
        '처리 기록',
      ],
      followUps: ['add-passkey'],
      sources: [NIST, MFA_CS],
    },
    {
      id: 'passkey-phishing',
      level: 'advanced',
      question: '사용자가 가짜 사이트에 속았는데도 패스키가 안전한 까닭은 무엇인가요?',
      answer: `주소를 확인하는 것이 사람이 아니라 브라우저이기 때문입니다. 패스키는 만들어질 때 사이트 이름에 묶입니다. 가짜 주소의 페이지가 진짜 사이트의 패스키를 요청하면 브라우저가 현재 주소와 맞지 않는다며 거절하고, 가짜 주소의 이름으로 요청하면 거기에 등록된 패스키가 없어 줄 것이 없습니다.

서명에는 서버가 낸 무작위 문제와 브라우저가 적은 현재 주소가 함께 들어갑니다. 서버는 문제가 방금 낸 것인지, 주소가 허용한 목록에 정확히 있는지, 서명이 맞는지를 모두 봅니다. 문제를 확인하지 않으면 예전 서명을 다시 쓸 수 있고, 주소를 확인하지 않으면 뚫린 하위 주소에서 받은 서명이 통과할 수 있습니다.`,
      keywords: [
        '사이트 이름에 묶인 열쇠',
        '브라우저가 주소 확인',
        '한 번 쓰는 문제',
        'origin 정확히 비교',
        '하위 도메인 주의',
      ],
      followUps: ['add-passkey'],
      sources: [WEBAUTHN, MDN_PASSKEYS],
    },
    {
      id: 'add-passkey',
      level: 'advanced',
      question: '비밀번호와 인증 앱을 쓰는 서비스에 패스키를 어떻게 도입하시겠어요?',
      answer: `갈아타지 않고 더하는 순서로 갑니다. 먼저 두 번째 인증 자리에서 인증 앱과 패스키를 고를 수 있게 하고, 로그인한 사용자가 재인증을 거쳐 패스키를 등록하게 합니다. 한 사람이 여러 개를 등록할 수 있어야 하고, 이름과 마지막 사용 시각을 보여 주며 지울 수 있게 합니다. 복구 코드는 그대로 둡니다.

익숙해지면 패스키만으로 로그인하는 길을 엽니다. 이때는 본인 확인(지문이나 화면 잠금)을 거쳤는지를 서버가 꼭 확인해야 다중 인증으로 볼 수 있습니다. 서명 검증은 검증된 라이브러리를 씁니다. 도메인을 바꾸면 기존 패스키를 못 쓰게 되므로 사이트 이름은 처음에 신중히 정합니다. 관리자처럼 중요한 계정은 약한 수단을 남겨 두지 않습니다.`,
      keywords: [
        '점진적 추가',
        '여러 개 등록·관리',
        '복구 수단 유지',
        '본인 확인 깃발 검사',
        '사이트 이름 변경 불가',
        '약한 길 닫기',
      ],
      followUps: ['passkey-phishing', 'lost-device'],
      sources: [WEBAUTHN, MDN_PASSKEYS],
    },
  ],
};
