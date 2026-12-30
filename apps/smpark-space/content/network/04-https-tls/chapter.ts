import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const RFC_8446 = { title: 'RFC 8446 — TLS 1.3', url: 'https://www.rfc-editor.org/rfc/rfc8446' };
const MDN_TLS = {
  title: 'MDN — 전송 계층 보안(TLS)',
  url: 'https://developer.mozilla.org/ko/docs/Web/Security/Transport_Layer_Security',
};

export const httpsTls: Chapter = {
  slug: 'https-tls',
  order: 4,
  title: 'HTTPS와 TLS — 자물쇠 상자와 신분증',
  summary: '대칭키와 공개키, 인증서와 CA, TLS 핸드셰이크, 자물쇠가 지켜 주지 못하는 것',
  importance: 'core',
  goals: [
    'HTTPS가 무엇을 막아 주는지 세 가지로 말할 수 있습니다.',
    '대칭키와 공개키를 왜 섞어 쓰는지 설명할 수 있습니다.',
    '인증서와 CA가 "진짜 서버"를 어떻게 보증하는지 말할 수 있습니다.',
  ],
  minutes: 19,
  prerequisites: '1장, 2장을 읽으면 더 쉽습니다',
  Note,
  deep: {
    summary: '인증 기관을 직접 만들어 일부러 틀린 인증서를 내밀고, 암호문의 한 비트를 바꿔 봅니다.',
    minutes: 20,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'https-how',
      level: 'basic',
      frequent: true,
      must: true,
      question: 'HTTPS는 어떻게 동작하나요?',
      answer: `HTTPS는 HTTP를 TLS로 암호화한 연결 위에서 주고받는 것입니다. TCP 연결 뒤 TLS 핸드셰이크에서 서버는 인증서를 보여 주고, 브라우저는 그 인증서가 믿을 수 있는 CA의 서명을 받았는지 확인해 진짜 서버인지 검증합니다.

동시에 양쪽은 키 교환으로 그 연결에서만 쓸 세션 키를 각자 계산해 만듭니다. 이후의 HTTP 요청과 응답은 이 세션 키(대칭키)로 암호화되어 오갑니다.

그 결과 중간에서 엿볼 수 없고(기밀성), 몰래 바꾸면 들키며(무결성), 가짜 서버에 속지 않습니다(인증).`,
      keywords: [
        'HTTP + TLS',
        '인증서로 서버 인증',
        '키 교환으로 세션 키',
        '대칭키로 본문 암호화',
        '기밀성·무결성·인증',
      ],
      followUps: ['symmetric-vs-public', 'certificate', 'tls-handshake'],
      sources: [MDN_TLS, RFC_8446],
    },
    {
      id: 'symmetric-vs-public',
      level: 'basic',
      frequent: true,
      question: '대칭키와 공개키 암호는 어떻게 다르고, HTTPS는 왜 둘 다 쓰나요?',
      answer: `대칭키는 잠그고 여는 열쇠가 같아서 빠르지만, 그 열쇠를 상대에게 안전하게 건네기 어렵습니다. 공개키 암호는 공개키와 개인키 한 쌍을 써서 열쇠를 미리 건넬 필요가 없지만, 계산이 무거워 느립니다.

그래서 HTTPS는 연결을 시작할 때만 공개키 방식(키 교환과 서명)으로 안전하게 세션 키를 정하고, 실제 데이터는 그 세션 키로 빠르게 대칭키 암호화합니다. 각 방식의 약점을 서로 메우는 구조입니다.`,
      keywords: [
        '대칭키: 빠름, 열쇠 전달 문제',
        '공개키: 전달 불필요, 느림',
        '시작은 공개키, 데이터는 대칭키',
        '서로의 약점 보완',
      ],
      sources: [
        {
          title: 'MDN — 대칭키 암호화',
          url: 'https://developer.mozilla.org/ko/docs/Glossary/Symmetric-key_cryptography',
        },
        {
          title: 'MDN — 공개키 암호화',
          url: 'https://developer.mozilla.org/ko/docs/Glossary/Public-key_cryptography',
        },
      ],
    },
    {
      id: 'certificate',
      level: 'basic',
      question: '인증서는 무엇을 보증하고, 브라우저는 어떻게 믿나요?',
      answer: `인증서는 "이 도메인의 공개키는 이것"이라는 내용에 CA가 자기 개인키로 서명한 문서입니다. 즉 그 도메인의 주인이 이 공개키를 가졌다는 것을 보증합니다.

브라우저는 CA의 공개키로 서명을 확인합니다. CA의 공개키는 운영체제와 브라우저에 미리 들어 있는 루트 인증서에서 출발해, 루트 → 중간 CA → 사이트 인증서로 이어지는 체인을 따라 검증합니다. 만료됐거나 도메인이 맞지 않거나 체인이 끊기면 경고를 띄웁니다.

주의할 점은 인증서가 "착한 사이트"를 보증하지는 않는다는 것입니다. 피싱 도메인도 자기 도메인의 인증서는 받을 수 있습니다.`,
      keywords: [
        '도메인 ↔ 공개키 보증',
        'CA의 전자 서명',
        '루트 인증서와 인증서 체인',
        '만료·도메인 불일치 경고',
        '착한 사이트 보증은 아님',
      ],
      followUps: ['https-limits'],
      sources: [
        {
          title: 'MDN — 디지털 인증서',
          url: 'https://developer.mozilla.org/ko/docs/Glossary/Digital_certificate',
        },
        { title: "Let's Encrypt — 작동 방식", url: 'https://letsencrypt.org/ko/how-it-works/' },
      ],
    },
    {
      id: 'tls-handshake',
      level: 'practical',
      frequent: true,
      question: 'TLS 핸드셰이크 과정을 설명해 주세요.',
      answer: `TLS 1.3 기준으로, 클라이언트가 ClientHello로 지원하는 암호 방식 목록과 키 교환 재료를 보냅니다. 서버는 ServerHello로 쓸 방식을 고르고 자기 키 교환 재료를 보낸 뒤, 인증서와 지금까지의 대화에 개인키로 서명한 값(CertificateVerify), 그리고 Finished를 보냅니다.

양쪽은 서로의 재료로 같은 세션 키를 각자 계산합니다. 클라이언트는 인증서 체인과 서명을 검증하고 Finished를 보낸 뒤, 이후 데이터를 세션 키로 암호화해 주고받습니다.

TLS 1.2가 왕복 두 번 걸리던 것을 1.3은 한 번으로 줄였고, 키 교환은 전방 비밀성이 있는 (EC)DHE만 허용합니다.`,
      keywords: [
        'ClientHello / ServerHello',
        '키 교환 재료로 세션 키 각자 계산',
        '인증서 + CertificateVerify(서명)',
        'Finished',
        '1.3은 1-RTT',
      ],
      followUps: ['forward-secrecy'],
      sources: [RFC_8446],
    },
    {
      id: 'https-limits',
      level: 'practical',
      question: '주소창에 자물쇠가 보이면 안전한 사이트인가요?',
      answer: `아닙니다. 자물쇠는 브라우저와 그 도메인 사이의 통신이 암호화되어 있고, 상대가 그 도메인의 주인이라는 것만 보장합니다. 이 오해가 많아 크롬은 2023년에 자물쇠 표시를 없앴습니다.

피싱 사이트도 자기 도메인의 인증서를 받아 자물쇠를 띄울 수 있고, 서버 자체가 해킹되거나 서버가 데이터를 잘못 다루는 것은 TLS와 무관합니다. 또 내용은 암호화되지만 접속하는 도메인 이름은 중간에서 알 수 있습니다.

그래서 사용자는 도메인이 맞는지 확인해야 하고, 서버는 TLS와 별개로 인증·인가, 입력 검증 같은 보안을 따로 챙겨야 합니다.`,
      keywords: [
        '자물쇠 = 통신 암호화 + 도메인 확인',
        '피싱 사이트도 HTTPS',
        '서버 보안과는 별개',
        '도메인 이름은 보임',
      ],
      sources: [MDN_TLS],
    },
    {
      id: 'forward-secrecy',
      level: 'advanced',
      question: '전방 비밀성(Forward Secrecy)이란 무엇인가요?',
      answer: `서버의 장기 개인키가 나중에 유출되더라도, 그 전에 오간 대화를 복호화할 수 없게 하는 성질입니다.

예전 RSA 키 전달 방식에서는 클라이언트가 세션 키를 서버 공개키로 암호화해 보냈기 때문에, 누군가 암호문을 저장해 뒀다가 나중에 개인키를 얻으면 과거 세션 키를 모두 풀 수 있었습니다.

(EC)DHE 키 교환은 연결마다 일회용 재료로 세션 키를 계산하고 버리므로, 개인키가 털려도 과거 세션 키를 되살릴 수 없습니다. TLS 1.3은 이 방식만 허용해 전방 비밀성을 기본으로 보장하고, 서버 개인키는 신원을 증명하는 서명에만 씁니다.`,
      keywords: [
        '개인키 유출돼도 과거 대화 안전',
        'RSA 키 전달의 문제',
        '(EC)DHE 일회용 키',
        'TLS 1.3 기본 보장',
        '개인키는 서명에만',
      ],
      sources: [RFC_8446],
    },
  ],
};
