import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const FAQ = {
  title: 'Unicode — UTF-8, UTF-16, UTF-32 & BOM FAQ',
  url: 'https://www.unicode.org/faq/utf_bom.html',
};
const RFC = {
  title: 'RFC 3629 — UTF-8',
  url: 'https://www.rfc-editor.org/rfc/rfc3629.html',
};
const STR = {
  title: 'MDN — String',
  url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String',
};
const NORM = {
  title: 'MDN — String.prototype.normalize()',
  url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/normalize',
};
const SEG = {
  title: 'MDN — Intl.Segmenter',
  url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Segmenter',
};
const MYSQL = {
  title: 'MySQL 문서 — The utf8mb4 Character Set',
  url: 'https://dev.mysql.com/doc/refman/8.4/en/charset-unicode-utf8mb4.html',
};
const DEC = {
  title: 'MDN — TextDecoder',
  url: 'https://developer.mozilla.org/en-US/docs/Web/API/TextDecoder',
};

export const characterEncoding: Chapter = {
  slug: 'character-encoding',
  order: 9,
  title: '문자 인코딩 — 전보로 글자 보내기',
  summary: '유니코드와 UTF-8의 차이, 글자가 깨지는 까닭, 글자 수 세기, 정규화, utf8mb4',
  importance: 'good',
  goals: [
    '유니코드와 UTF-8을 구분해 설명할 수 있습니다.',
    '깨진 글자의 모양을 보고 까닭을 짐작할 수 있습니다.',
    '글자 수와 비교가 어긋나는 자리를 알고 막을 수 있습니다.',
  ],
  minutes: 14,
  prerequisites: '네트워크 3장(HTTP)을 읽었다면 좋습니다. 없어도 읽을 수 있습니다.',
  Note,
  questions: [
    {
      id: 'unicode-vs-utf8',
      level: 'basic',
      frequent: true,
      question: '유니코드와 UTF-8의 차이는 무엇인가요?',
      answer: `유니코드는 글자마다 번호를 붙인 목록이고, UTF-8은 그 번호를 바이트로 적는 방법입니다. "가"의 번호는 U+AC00 하나이지만 UTF-8로는 세 바이트, UTF-16으로는 두 바이트가 됩니다.

UTF-8은 번호의 크기에 따라 1바이트에서 4바이트까지 씁니다. 영어는 1, 한글은 3, 이모지는 4바이트입니다. ASCII 글자가 그대로 한 바이트라 옛 문서와 맞는 것이 널리 쓰이는 까닭입니다.`,
      keywords: ['번호 목록', '적는 방법', '1~4바이트', 'ASCII 호환'],
      followUps: ['broken-text'],
      sources: [FAQ, RFC],
    },
    {
      id: 'broken-text',
      level: 'practical',
      frequent: true,
      question: '한글이 깨져 보인다는 문의가 왔습니다. 어떻게 찾겠습니까?',
      answer: `적은 방법과 읽은 방법이 어긋난 자리를 찾습니다. 데이터베이스에 저장된 값을 바이트로 확인해 저장부터 깨졌는지, 보여 줄 때만 깨지는지 먼저 가릅니다. 그다음 파일, 연결 설정, HTTP의 charset을 차례로 봅니다.

모양도 단서입니다. 유럽 글자처럼 보이면 UTF-8을 다른 방식으로 읽은 것이라 되돌릴 수 있습니다. 물음표나 검은 마름모로 저장됐다면 원래 바이트가 사라져 되돌릴 수 없으므로, 더 저장되지 않게 먼저 막습니다.`,
      keywords: ['바이트로 확인', '저장과 표시 구분', 'charset', '되돌릴 수 있는지'],
      sources: [FAQ, DEC],
    },
    {
      id: 'string-length',
      level: 'practical',
      question: '"이름은 10자까지"를 서버와 화면에서 어떻게 세야 하나요?',
      answer: `JavaScript의 length는 UTF-16 칸 수라 이모지가 2 이상으로 셉니다. 데이터베이스는 코드 포인트나 바이트로 셉니다. 사람이 보는 글자 수와 모두 다를 수 있습니다.

무엇을 지키려는지 정하고 양쪽이 같은 방법으로 셉니다. 사람에게 보이는 제한이면 Intl.Segmenter로 보이는 글자를 세고, 저장 크기는 따로 넉넉한 한도로 막습니다. 자를 때도 글자의 경계에서 잘라야 깨지지 않습니다.`,
      keywords: ['UTF-16 칸', '코드 포인트', '보이는 글자', '같은 방법으로', '경계에서 자르기'],
      sources: [STR, SEG],
    },
    {
      id: 'emoji-mysql',
      level: 'basic',
      question: '한글은 저장되는데 이모지만 오류가 납니다. 왜 그런가요?',
      answer: `MySQL의 옛 utf8 설정은 글자마다 3바이트까지만 담습니다. 한글은 3바이트라 들어가지만 이모지는 4바이트라 거절됩니다. 진짜 UTF-8인 utf8mb4로 바꿔야 합니다.

표와 컬럼뿐 아니라 연결의 문자 설정도 함께 맞춥니다. 이미 큰 표라면 바꾸는 동안 표를 다시 쓰고 잠글 수 있어, 멈추지 않는 변경 방법으로 진행합니다.`,
      keywords: ['3바이트 한계', 'utf8mb4', '연결 설정', '큰 표 변경'],
      sources: [MYSQL],
    },
    {
      id: 'normalization-nfc',
      level: 'practical',
      question: '눈으로는 같은 파일 이름인데 검색이 안 됩니다. 왜 그럴 수 있나요?',
      answer: `한글은 한 덩어리로 적을 수도, 자음과 모음을 풀어 적을 수도 있습니다. 화면에서는 같지만 번호의 나열이 달라 같지 않다고 나옵니다. macOS에서 온 파일 이름에서 자주 만납니다.

받을 때 normalize로 NFC로 맞춰 저장하고, 찾는 말도 똑같이 맞춥니다. 아이디나 태그처럼 유일해야 하는 것은 저장하기 전에 맞춘 뒤 유일 제약을 겁니다.`,
      keywords: ['두 가지 적는 법', 'NFC와 NFD', '넣을 때와 찾을 때', '유일 제약 전에'],
      sources: [NORM],
    },
    {
      id: 'chunk-decoding',
      level: 'advanced',
      question: '스트림으로 받은 한글이 가끔 깨집니다. 왜 그런가요?',
      answer: `네트워크는 글자가 아니라 바이트로 끊어 보냅니다. 한글 한 글자의 세 바이트가 두 조각으로 나뉘면, 조각마다 따로 글자로 바꿀 때 끊긴 자리가 깨집니다. 조각의 경계가 우연히 맞으면 괜찮아 가끔만 보입니다.

TextDecoder에 stream 옵션을 주어 남은 바이트를 다음 조각과 잇게 합니다. 또는 모두 모은 뒤 한 번에 바꿉니다. 시험할 때는 일부러 한 바이트씩 끊어 넣어 확인합니다.`,
      keywords: ['바이트로 끊김', '남은 바이트 기억', 'stream 옵션', '한 바이트씩 시험'],
      sources: [DEC, RFC],
    },
  ],
};
