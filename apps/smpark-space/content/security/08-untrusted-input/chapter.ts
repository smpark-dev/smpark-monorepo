import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

export const untrustedInput: Chapter = {
  slug: 'untrusted-input',
  order: 8,
  title: '파일과 주소를 받을 때 — 물품 보관소의 직원',
  summary: '파일 업로드, 경로 조작, 오픈 리다이렉트, 느린 정규식(ReDoS), 허용 목록',
  importance: 'good',
  goals: [
    '파일 올리기를 여러 겹으로 막는 방법을 말할 수 있습니다.',
    '경로 조작과 오픈 리다이렉트의 흔한 잘못된 방어를 짚을 수 있습니다.',
    '짧은 글 하나가 서버를 멈추는 까닭을 설명할 수 있습니다.',
  ],
  minutes: 13,
  prerequisites: '1장(접근 제어와 인젝션), 4장(XSS와 CSRF)',
  Note,
  questions: [
    {
      id: 'file-upload-security',
      level: 'practical',
      frequent: true,
      question: '파일 업로드 기능을 안전하게 만들려면 무엇을 해야 하나요?',
      answer: `크기를 먼저 제한하고, 확장자와 Content-Type이 아니라 파일 앞부분의 매직 넘버로 종류를 확인해 허용한 것만 받습니다. 이미지는 다시 인코딩해 저장하면 숨은 내용과 위치 정보가 사라집니다.

이름은 서버가 새로 짓고, 원래 이름은 표시용으로만 보관합니다. 실행되지 않는 별도 저장소에 두고 서비스와 다른 도메인으로 내보냅니다.

내려줄 때는 nosniff를 붙이고, 볼 필요 없는 파일은 첨부로 받게 합니다. 한 가지 확인은 뚫릴 수 있으므로 여러 겹을 둡니다. 저장소로 바로 올리는 구조라면 격리 구역에 받은 뒤 검사한 것만 공개합니다.`,
      keywords: ['크기 제한', '매직 넘버', '새 이름', '별도 도메인', '다시 인코딩', '격리 구역'],
      followUps: ['svg-upload'],
      sources: [
        {
          title: 'OWASP — 파일 업로드 안내서',
          url: 'https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html',
        },
      ],
    },
    {
      id: 'path-traversal',
      level: 'basic',
      frequent: true,
      question: '경로 조작 공격이란 무엇이고 어떻게 막나요?',
      answer: `파일 이름에 상위 폴더를 뜻하는 표시를 넣어 정해진 폴더 밖의 파일을 읽거나 쓰게 하는 공격입니다. 설정 파일이나 비밀번호가 샐 수 있습니다.

위험한 글자를 지우는 방식은 인코딩이나 겹쳐 쓰기로 비켜 갈 수 있습니다. 파일 이름 대신 식별자를 받고 실제 경로는 DB에서 찾는 것이 가장 좋습니다.

이름을 받아야 한다면 절대 경로로 바꾼 뒤 기준 폴더와 구분자로 시작하는지 확인합니다. 구분자를 빼면 이름이 비슷한 옆 폴더가 통과합니다. 심볼릭 링크가 있을 수 있으면 실제 경로로 풀어 확인합니다.`,
      keywords: [
        '상위 폴더로 이동',
        '지우기는 우회됨',
        '식별자로 찾기',
        '절대 경로 비교',
        '구분자까지 비교',
      ],
      sources: [
        {
          title: 'OWASP — Path Traversal',
          url: 'https://owasp.org/www-community/attacks/Path_Traversal',
        },
      ],
    },
    {
      id: 'open-redirect',
      level: 'practical',
      frequent: true,
      question: '로그인 후 원래 페이지로 돌려보낼 때 무엇을 조심해야 하나요?',
      answer: `돌아갈 주소를 그대로 쓰면 오픈 리다이렉트가 됩니다. 우리 사이트의 주소로 시작하는 링크가 피싱 사이트로 데려가므로 속기 쉽습니다. OAuth의 돌아올 주소라면 인가 코드가 샐 수도 있습니다.

슬래시로 시작하는지만 보면 부족합니다. 슬래시 두 개로 시작하면 다른 서버로 가고, 브라우저는 역슬래시도 슬래시로 읽습니다.

브라우저와 같은 URL 파서로 해석해 출처가 우리와 같은지 확인하고, 경로와 쿼리만 씁니다. 갈 곳이 정해져 있으면 이름만 받아 서버의 목록에서 주소를 찾습니다.`,
      keywords: ['피싱', '슬래시 두 개', 'URL 파서로 해석', '출처 비교', '허용 목록'],
      sources: [
        {
          title: 'OWASP — 검증되지 않은 리다이렉트 안내서',
          url: 'https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html',
        },
      ],
    },
    {
      id: 'redos',
      level: 'advanced',
      question: '정규식 때문에 서버가 멈출 수 있다는데, 왜 그런가요?',
      answer: `많은 정규식 엔진은 맞지 않으면 되돌아가 다른 방법으로 나눠 봅니다. 반복 안에 반복이 있으면 나누는 방법의 수가 글자 수에 따라 지수로 늘어, 30자 정도의 입력으로도 수십 초가 걸릴 수 있습니다.

Node.js는 자바스크립트를 스레드 하나로 실행하므로 그동안 모든 요청이 멈춥니다. 자바에서도 요청 스레드와 CPU를 붙잡습니다.

입력 길이를 제한하고, 겹친 반복을 없애고, 사용자가 만든 정규식에는 역추적하지 않는 RE2 같은 엔진을 씁니다. 정적 분석으로 위험한 패턴을 미리 찾을 수도 있습니다.`,
      keywords: ['역추적', '겹친 반복', '지수로 증가', '이벤트 루프 정지', '길이 제한', 'RE2'],
      sources: [
        {
          title: 'OWASP — ReDoS',
          url: 'https://owasp.org/www-community/attacks/Regular_expression_Denial_of_Service_-_ReDoS',
        },
      ],
    },
    {
      id: 'svg-upload',
      level: 'advanced',
      question: '이미지만 받는데도 SVG는 왜 위험한가요?',
      answer: `SVG는 XML 문서라 스크립트를 담을 수 있습니다. img 태그로 표시하면 스크립트가 실행되지 않지만, 파일 주소를 직접 열면 문서로 열려 그 도메인의 권한으로 실행됩니다.

서비스와 같은 도메인에서 내보냈다면 저장형 XSS가 됩니다.

필요 없으면 SVG를 받지 않습니다. 받아야 하면 PNG로 바꾸거나 검증된 도구로 정화하고, 별도 도메인에서 스크립트를 막는 CSP나 첨부 헤더를 붙여 내보냅니다.`,
      keywords: ['XML 문서', 'img에서는 막힘', '직접 열면 실행', '저장형 XSS', '별도 도메인과 CSP'],
      sources: [
        {
          title: 'MDN — 이미지로 쓰는 SVG',
          url: 'https://developer.mozilla.org/en-US/docs/Web/SVG/Guides/SVG_as_an_image',
        },
      ],
    },
    {
      id: 'allowlist-vs-blocklist',
      level: 'basic',
      frequent: true,
      question: '입력 검증에서 허용 목록이 차단 목록보다 나은 이유는 무엇인가요?',
      answer: `차단 목록은 나쁜 것을 모두 알아야 합니다. 인코딩, 대소문자, 새로운 문법처럼 하나만 빠뜨려도 뚫립니다. 허용 목록은 필요한 것만 적으므로 모르는 것은 저절로 막힙니다.

예를 들어 파일은 PNG와 JPEG만, 정렬 기준은 정해 둔 컬럼 이름만, 돌아갈 주소는 우리 출처만 허용합니다.

자유로운 글처럼 허용 목록을 만들기 어려운 값은 검증보다 쓰는 곳에서 막습니다. SQL은 매개변수로 넘기고 화면에는 이스케이프해 내보냅니다.`,
      keywords: [
        '빠뜨리면 뚫림',
        '모르는 것은 차단',
        '파일 종류, 정렬 컬럼, 주소',
        '쓰는 곳에서 방어',
      ],
      sources: [
        {
          title: 'OWASP — 입력 검증 안내서',
          url: 'https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html',
        },
      ],
    },
  ],
};
