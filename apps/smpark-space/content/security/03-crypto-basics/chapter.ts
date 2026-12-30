import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const CRYPTO_STORAGE = {
  title: 'OWASP Cheat Sheet — Cryptographic Storage',
  url: 'https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html',
};
const RFC2104 = { title: 'RFC 2104 — HMAC', url: 'https://www.rfc-editor.org/rfc/rfc2104' };
const RFC7518 = {
  title: 'RFC 7518 — JSON Web Algorithms(JWT 알고리즘)',
  url: 'https://www.rfc-editor.org/rfc/rfc7518',
};
const NIST_GCM = {
  title: 'NIST SP 800-38D — GCM',
  url: 'https://csrc.nist.gov/pubs/sp/800/38/d/final',
};
const MDN_SUBTLE = {
  title: 'MDN — SubtleCrypto',
  url: 'https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto',
};

export const cryptoBasics: Chapter = {
  slug: 'crypto-basics',
  order: 3,
  title: '해시, 암호화, 서명 — 편지를 지키는 네 가지 도구',
  summary:
    '해시와 암호화의 차이, 대칭키와 공개키, 인증 암호화, HMAC과 전자 서명, 자주 하는 암호 실수',
  importance: 'core',
  goals: [
    '해시와 암호화, 인코딩의 차이를 설명할 수 있습니다.',
    '대칭키와 공개키 암호화의 차이와 함께 쓰는 이유를 말할 수 있습니다.',
    'HMAC과 전자 서명의 차이와 쓰임을 설명할 수 있습니다.',
  ],
  minutes: 16,
  prerequisites: '네트워크 4장(HTTPS와 TLS), 2장(비밀번호 저장)',
  Note,
  deep: {
    summary: '네 도구를 일부러 잘못 써서, 열쇠 없이 읽히고 금액이 바뀌는 모습을 봅니다.',
    minutes: 13,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'hash-vs-encryption',
      level: 'basic',
      frequent: true,
      must: true,
      question: '해시와 암호화의 차이는? Base64는 암호화인가요?',
      answer: `해시는 임의 길이의 데이터를 고정 길이의 값으로 바꾸는 단방향 함수로, 결과에서 원래 데이터를 되돌릴 수 없고 키가 없어 누구나 같은 입력으로 같은 값을 계산할 수 있습니다. 그래서 내용을 숨기는 것이 아니라 데이터가 바뀌지 않았는지 확인하는 무결성 검사에 씁니다.

암호화는 키를 사용해 데이터를 알아볼 수 없게 바꾸고, 올바른 키가 있으면 다시 원래 데이터로 복호화할 수 있는 양방향 변환으로, 기밀성을 지키기 위해 씁니다. Base64는 바이너리를 문자로 표현하는 인코딩일 뿐 키가 없어 누구나 되돌릴 수 있으므로 보안 기능이 없습니다.`,
      keywords: [
        '해시 = 단방향·고정 길이',
        '키 없음·무결성 확인',
        '암호화 = 키로 양방향',
        '기밀성',
        'Base64 = 인코딩, 보안 아님',
      ],
      followUps: ['symmetric-vs-public', 'hmac-vs-signature'],
      sources: [CRYPTO_STORAGE],
    },
    {
      id: 'symmetric-vs-public',
      level: 'basic',
      frequent: true,
      question: '대칭키 암호화와 공개키 암호화의 차이는?',
      answer: `대칭키 암호화는 암호화와 복호화에 같은 키를 쓰는 방식으로, AES처럼 빠르고 대량 데이터에 적합하지만 통신 상대에게 키를 안전하게 전달하는 문제가 있습니다. 공개키 암호화는 누구에게나 공개하는 공개 키와 본인만 가지는 개인 키 한 쌍을 쓰는 방식으로, 키 전달 문제를 해결하고 전자 서명에도 쓰이지만 계산이 느립니다.

그래서 실제로는 두 방식을 함께 씁니다. TLS처럼 공개키 방식으로 상대를 확인하고 대칭키를 안전하게 합의한 뒤, 실제 데이터는 빠른 대칭키로 암호화합니다. 애플리케이션에서 데이터를 암호화할 때는 AES-GCM 같은 인증 암호화를 쓰고, 암호화할 때마다 새 nonce를 사용해야 합니다.`,
      keywords: [
        '대칭 = 같은 키, 빠름, 키 전달 문제',
        '공개키 = 공개·개인 키 쌍, 느림',
        '키 교환·서명',
        '함께 사용(TLS)',
        'AES-GCM·nonce 재사용 금지',
      ],
      sources: [CRYPTO_STORAGE, NIST_GCM],
    },
    {
      id: 'hmac-vs-signature',
      level: 'practical',
      frequent: true,
      question: 'HMAC과 전자 서명의 차이는? 각각 어디에 쓰나요?',
      answer: `HMAC은 비밀 키와 메시지를 함께 해시해 만든 인증 코드로, 같은 키를 가진 쪽만 같은 값을 만들 수 있어 메시지가 그 상대에게서 왔고 바뀌지 않았음을 확인합니다. 빠르지만 검증하는 쪽도 같은 키를 가져야 하므로 검증자가 서명을 만들 수도 있어, 웹훅 검증, 서명된 쿠키, HS256 JWT처럼 양쪽이 서로 신뢰하는 관계에서 씁니다.

전자 서명은 개인 키로 서명하고 공개 키로 누구나 검증하는 방식이라, 검증하는 쪽은 서명을 위조할 수 없고 서명자가 서명했다는 것을 부인하기도 어렵습니다. 여러 서비스가 검증해야 하는 RS256·ES256 JWT나 OIDC ID 토큰, TLS 인증서, 소프트웨어 배포 서명에 씁니다. 두 방식 모두 내용을 숨기지 않으므로 기밀성이 필요하면 암호화를 함께 써야 합니다.`,
      keywords: [
        'HMAC = 공유 비밀 키',
        '출처·무결성 확인',
        '검증자도 생성 가능',
        '웹훅·쿠키·HS256',
        '서명 = 개인 키 서명·공개 키 검증',
        '위조 불가·RS256·인증서',
        '내용은 숨기지 않음',
      ],
      sources: [RFC2104, RFC7518],
    },
    {
      id: 'webhook-verify',
      level: 'practical',
      question: '외부 서비스의 웹훅 요청이 진짜인지 어떻게 검증하나요?',
      answer: `웹훅 주소는 외부에 공개되어 있어 누구나 가짜 요청을 보낼 수 있으므로, 보내는 쪽과 미리 공유한 비밀 키로 요청 본문의 HMAC을 계산해 헤더의 서명 값과 비교합니다. 이때 파싱하기 전의 원본 본문 바이트로 계산해야 하고, 문자열 비교 연산자가 아니라 상수 시간 비교 함수로 비교해 응답 시간으로 서명을 추측하는 공격을 막습니다.

또 서명에 타임스탬프를 포함시키고 일정 시간이 지난 요청은 거부해 같은 요청을 다시 보내는 재전송 공격을 막으며, 이벤트 id로 이미 처리한 웹훅은 건너뛰어 중복 전달에 대비합니다. 비밀 키는 비밀 관리 서비스에 두고 주기적으로 교체합니다.`,
      keywords: [
        '공개 주소 = 위조 가능',
        '공유 키로 HMAC 계산',
        '원본 본문 사용',
        '상수 시간 비교',
        '타임스탬프로 재전송 방지',
        '이벤트 id 중복 처리·키 교체',
      ],
      sources: [RFC2104],
    },
    {
      id: 'crypto-mistakes',
      level: 'advanced',
      question: '애플리케이션에서 암호 기능을 쓸 때 자주 하는 실수는?',
      answer: `Base64나 단순 해시를 암호화로 착각하거나, MD5와 SHA-1처럼 충돌이 발견된 해시를 보안 용도로 쓰는 실수가 있습니다. 키가 필요한 무결성 확인에 sha256(키+메시지) 같은 직접 만든 방식을 쓰면 길이 확장 공격에 약하므로 HMAC을 써야 합니다. 암호화에서는 ECB 모드나 인증 없는 CBC처럼 위조를 감지하지 못하는 방식, 같은 키로 nonce를 재사용하는 것이 위험하며 AES-GCM 같은 인증 암호화를 새 nonce와 함께 써야 합니다.

검증 쪽에서는 서명이나 토큰을 일반 비교 연산자로 비교해 타이밍 공격을 허용하거나, JWT 헤더의 alg 값을 그대로 믿어 none이나 알고리즘 바꿔치기 공격을 당하는 실수가 있으므로 서버가 허용할 알고리즘을 고정합니다. 또 Math.random 같은 예측 가능한 난수로 토큰을 만들지 말고 암호학적 난수를 쓰며, 키를 코드에 넣지 않고 암호 기능은 직접 조합하지 않고 검증된 라이브러리를 씁니다.`,
      keywords: [
        'Base64·단순 해시 ≠ 암호화',
        'MD5·SHA-1 금지',
        '직접 만든 키 해시 → HMAC',
        'ECB·인증 없는 CBC·nonce 재사용',
        '상수 시간 비교',
        'JWT alg 고정',
        '암호학적 난수·검증된 라이브러리',
      ],
      sources: [CRYPTO_STORAGE, MDN_SUBTLE, RFC7518],
    },
  ],
};
