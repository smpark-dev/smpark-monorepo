import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const PG_POPULATE = {
  title: 'PostgreSQL 문서 — 많은 자료를 처음 넣을 때',
  url: 'https://www.postgresql.org/docs/current/populate.html',
};
const PG_COPY = {
  title: 'PostgreSQL 문서 — COPY',
  url: 'https://www.postgresql.org/docs/current/sql-copy.html',
};
const PG_COMPARE = {
  title: 'PostgreSQL 문서 — IS DISTINCT FROM',
  url: 'https://www.postgresql.org/docs/current/functions-comparison.html',
};
const PG_INSERT = {
  title: 'PostgreSQL 문서 — INSERT와 ON CONFLICT',
  url: 'https://www.postgresql.org/docs/current/sql-insert.html',
};
const PG_MVCC = {
  title: 'PostgreSQL 문서 — MVCC',
  url: 'https://www.postgresql.org/docs/current/mvcc-intro.html',
};
const NODE_LOOP = {
  title: 'Node.js — 이벤트 루프를 막지 않기',
  url: 'https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop',
};
const NODE_STREAM = {
  title: 'Node.js 문서 — Stream',
  url: 'https://nodejs.org/api/stream.html',
};
const BULLMQ_STALLED = {
  title: 'BullMQ 문서 — 멈춘 일(stalled jobs)',
  url: 'https://docs.bullmq.io/guide/workers/stalled-jobs',
};
const RFC_CSV = {
  title: 'RFC 4180 — CSV 형식',
  url: 'https://www.rfc-editor.org/rfc/rfc4180',
};

export const bulkData: Chapter = {
  slug: 'bulk-data',
  order: 16,
  title: '대량 데이터 넣고 고치기 — 영업 중인 가게의 가격표 갈기',
  summary:
    '스테이징 표와 COPY, 바뀐 것만 고치기, 빈칸의 뜻, 미리 보기, 트랜잭션 나누기, 되돌릴 길 남기기',
  importance: 'good',
  goals: [
    '수십만 줄짜리 파일을 빠르고 안전하게 넣는 순서를 말할 수 있습니다.',
    '운영 중인 표를 대량으로 고칠 때 무엇이 위험하고 어떻게 줄이는지 설명할 수 있습니다.',
    '중간에 멈추거나 잘못 넣었을 때 무엇을 준비해 두어야 하는지 압니다.',
  ],
  minutes: 18,
  prerequisites: '7장(빈 값), 8장(잠금), 11장(죽은 줄)',
  Note,
  deep: {
    summary:
      '10만 줄을 다섯 가지로 넣어 보고, 30만 줄짜리 표를 다섯 가지로 고치고, 중간에 끊고, 되돌린 뒤 처음과 견줬습니다.',
    minutes: 15,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'load-large-file',
      level: 'practical',
      frequent: true,
      question: '10만 줄짜리 파일을 받아 DB에 넣어야 합니다. 어떻게 하시겠어요?',
      answer: `먼저 서비스가 쓰는 표가 아니라 잠깐 쓰는 스테이징 표에 COPY로 통째로 넣습니다. 한 줄씩 INSERT하면 줄마다 왕복하느라 느리고, 중간에 틀린 줄이 나오면 반만 들어간 상태가 됩니다.

스테이징 표에서 형식을 검사하고, 지금 값과 견줘 달라진 줄만 골라 본 표에 반영합니다. 몇 줄이 바뀌는지 먼저 보고 평소와 크게 다르면 멈춥니다.

파일은 통째로 메모리에 올리지 않고 흘려 읽습니다. 시간이 오래 걸리면 요청 안에서 끝내지 않고 접수만 한 뒤 뒤에서 처리합니다.`,
      keywords: [
        '스테이징 표',
        'COPY, LOAD DATA',
        '왕복 줄이기',
        '형식 검사',
        '달라진 줄만',
        '흘려 읽기',
      ],
      followUps: ['why-one-by-one-slow', 'bulk-update-live', 'big-file-memory'],
      sources: [PG_POPULATE, PG_COPY],
    },
    {
      id: 'why-one-by-one-slow',
      level: 'basic',
      question: '한 줄씩 INSERT하면 왜 느린가요? 어떻게 줄이나요?',
      answer: `두 가지를 줄마다 되풀이하기 때문입니다.

첫째는 왕복입니다. 문장을 보내고 답을 기다리는 일을 줄 수만큼 합니다. 앱과 DB가 떨어져 있을수록 이 시간이 대부분입니다. 둘째는 커밋입니다. 자동 커밋이면 한 줄마다 디스크에 적혔는지 확인합니다.

한 트랜잭션으로 묶으면 커밋이 한 번이 되고, 여러 줄을 한 문장으로 묶으면 왕복이 줄어듭니다. COPY는 왕복이 거의 없습니다. 다만 한 문장에 넣는 값의 수에는 한도가 있어 천 줄 안팎으로 나눕니다.`,
      keywords: ['네트워크 왕복', '줄마다 커밋', '여러 줄 INSERT', 'COPY', '1,000줄 안팎'],
      followUps: ['load-large-file'],
      sources: [PG_POPULATE],
    },
    {
      id: 'bulk-update-live',
      level: 'practical',
      frequent: true,
      question: '운영 중인 표의 수십만 줄을 고쳐야 합니다. 무엇을 조심하시겠어요?',
      answer: `세 가지를 봅니다.

첫째는 남을 막지 않는 것입니다. 고친 줄은 트랜잭션이 끝날 때까지 잠기므로, 뜻이 있는 단위로 나눠 짧게 끝맺습니다. 정말로 달라진 줄만 고치면 잠기는 줄도, 일지도, 죽은 줄도 줄어듭니다.

둘째는 틀렸을 때입니다. 몇 줄이 어떻게 바뀌는지 먼저 보고, 고치기 전 값을 따로 남겨 되돌릴 길을 만듭니다.

셋째는 멈췄을 때입니다. 다시 돌려도 결과가 같게 만들어 이어서 할 수 있게 합니다. 사용자가 적은 시간에 하고, 끝나면 통계를 새로 냅니다.`,
      keywords: [
        '트랜잭션을 나눠 짧게',
        '달라진 줄만',
        '미리 보기',
        '옛 값 남기기',
        '다시 돌려도 같게',
        'ANALYZE',
      ],
      followUps: ['split-transaction', 'undo-bulk', 'same-value-update'],
      sources: [PG_MVCC],
    },
    {
      id: 'same-value-update',
      level: 'advanced',
      question: '값이 그대로인 줄까지 UPDATE하면 무엇이 문제인가요?',
      answer: `PostgreSQL은 같은 값으로 고쳐도 새 줄을 쓰고 옛 줄을 죽은 줄로 남깁니다. 그만큼 표와 인덱스가 커지고, 일지가 늘어 복제 서버와 백업으로도 갑니다. 고친 줄은 모두 잠깁니다.

"고친 시각"도 모두 오늘이 되어, 정말로 무엇이 바뀌었는지 알 수 없게 됩니다.

그래서 다를 때만 고친다는 조건을 붙입니다. UPSERT에도 붙일 수 있습니다. MySQL은 값이 같으면 쓰지는 않지만 줄을 읽고 잠그는 것은 같습니다.`,
      keywords: ['새 줄과 죽은 줄', '표와 인덱스가 커짐', '일지와 복제', 'IS DISTINCT FROM 조건'],
      followUps: ['compare-null', 'bulk-update-live'],
      sources: [PG_MVCC, PG_INSERT],
    },
    {
      id: 'compare-null',
      level: 'basic',
      question: '두 표를 견줘 달라진 줄을 찾을 때 <>만 쓰면 안 되는 까닭은요?',
      answer: `한쪽이 NULL이면 <>의 결과가 참이 아니라 NULL이라서, WHERE에서 빠지기 때문입니다. 값이 없다가 생긴 줄과 있다가 없어진 줄을 모두 놓칩니다. 오류가 나지 않아 알아채기 어렵습니다.

PostgreSQL에서는 IS DISTINCT FROM을 씁니다. 빈 값도 하나의 값처럼 견줘 늘 참이나 거짓을 돌려줍니다. MySQL에서는 NOT (a <=> b)로 적습니다.

파일에서 온 자료는 NULL과 빈 글자가 섞여 있을 수 있으니 견주기 전에 하나로 맞춥니다.`,
      keywords: ['NULL과의 비교는 NULL', 'WHERE에서 빠진다', 'IS DISTINCT FROM', '<=>', '빈 글자'],
      followUps: ['same-value-update', 'missing-rows'],
      sources: [PG_COMPARE, RFC_CSV],
    },
    {
      id: 'missing-rows',
      level: 'practical',
      question: '새로 받은 파일에 없는 줄은 지워야 할까요?',
      answer: `바로 지우지 않습니다. 정말로 없어진 것인지, 파일이 잘렸거나 일부만 온 것인지 파일만 보고는 알 수 없기 때문입니다.

먼저 몇 줄이나 빠졌는지 셉니다. 평소와 비슷한 비율이면 "없어짐" 표시와 날짜를 남기고 화면에서만 숨깁니다. 비율이 갑자기 크면 반영을 멈추고 파일을 다시 받습니다.

칸이 비어 있을 때도 같습니다. 지우라는 뜻인지 모른다는 뜻인지 자료를 준 쪽에 확인하고, 모르면 지금 값을 지킵니다.`,
      keywords: ['없어짐과 잘림', '비율로 멈추기', '삭제 대신 표시', '모름이면 지금 값'],
      followUps: ['preview-race'],
      sources: [PG_POPULATE],
    },
    {
      id: 'preview-race',
      level: 'advanced',
      question: '몇 줄이 바뀌는지 보여 주고 확인을 받았는데, 넣기 전에 누가 그 값을 고쳤다면요?',
      answer: `보여 줄 때의 옛 값을 함께 저장해 두고, 넣을 때 "지금 값이 그 옛 값 그대로일 때만" 고칩니다. 달라진 줄은 건너뛰고 몇 줄을 건너뛰었는지 알려 줍니다. 버전 번호로 확인하는 낙관적 잠금과 같은 방법입니다.

확인받은 뒤에 차이를 다시 계산하는 방법도 있지만, 그러면 사람이 본 숫자와 들어간 숫자가 달라집니다. 확인을 받는 뜻이 없어지므로, 계산은 한 번만 하고 그 결과를 넣습니다.

이 조건은 같은 작업을 두 번 돌렸을 때도 지켜 줍니다. 두 번째에는 옛 값이 아니라서 0줄이 됩니다.`,
      keywords: ['옛 값 확인', '낙관적 잠금', '보여 준 차이 그대로', '건너뛴 줄 알리기', '멱등'],
      followUps: ['undo-bulk'],
      sources: [PG_COMPARE],
    },
    {
      id: 'split-transaction',
      level: 'advanced',
      question: '대량 수정을 여러 트랜잭션으로 나누면 무엇을 얻고 무엇을 잃나요?',
      answer: `얻는 것은 둘입니다. 잠금이 짧아져 다른 사람이 덜 기다리고, 중간에 멈춰도 끝난 데까지는 남아 이어서 할 수 있습니다.

잃는 것은 "모두 아니면 전무"입니다. 도는 동안 일부는 새 값, 일부는 옛 값으로 보이고, 멈추면 그 상태로 남습니다.

그래서 지역이나 분류처럼 섞여 보여도 말이 되는 단위로 나누고, 어디까지 끝났는지 적어 두고, 다시 돌려도 결과가 같게 만듭니다. 합계가 늘 맞아야 하는 값처럼 잠깐도 섞이면 안 되는 것은 나누지 않습니다.`,
      keywords: ['짧은 잠금', '이어서 하기', '원자성을 잃는다', '뜻이 있는 단위', '진행 기록'],
      followUps: ['bulk-update-live', 'preview-race'],
      sources: [PG_MVCC],
    },
    {
      id: 'undo-bulk',
      level: 'practical',
      question: '어제 대량으로 고친 값이 틀렸다는 연락이 왔습니다. 어떻게 되돌리시겠어요?',
      answer: `백업을 통째로 되살리면 어제부터 들어온 다른 변경까지 사라집니다. 그래서 고칠 때 옛 값과 새 값을 작업 번호와 함께 남겨 두고, 그것으로 되돌립니다.

되돌릴 때는 지금 값이 우리가 넣은 새 값 그대로인 줄만 고칩니다. 그 뒤에 사람이 다시 고친 값은 건드리지 않습니다. 새로 넣은 줄은 지우고, 지운 줄은 줄 전체를 남겨 두었어야 되살릴 수 있습니다.

남겨 둔 것이 없다면 백업을 다른 곳에 되살려 필요한 줄만 옮깁니다. 되돌리는 문장은 넣기 전에 연습용 DB에서 돌려 봅니다.`,
      keywords: [
        '옛 값 보관',
        '작업 번호',
        '뒤에 고친 것은 지키기',
        '백업은 다른 곳에 되살리기',
        '되돌리기 연습',
      ],
      followUps: ['preview-race', 'split-transaction'],
      sources: [PG_POPULATE],
    },
    {
      id: 'big-file-memory',
      level: 'practical',
      question: '큰 파일을 처리하는 동안 서버가 다른 요청에 답하지 못합니다. 왜 그럴까요?',
      answer: `두 가지를 의심합니다. 파일을 통째로 메모리에 올려 메모리가 모자라거나, 큰 계산이 요청을 처리하는 줄을 붙잡고 있는 것입니다. Node.js처럼 한 줄로 일하는 서버에서는 계산이 끝날 때까지 다른 요청이 모두 기다립니다.

파일은 스트림으로 조금씩 읽어 처리하고, 사이사이 다른 일을 할 틈을 줍니다. 계산이 무거우면 별도 프로세스나 워커로 떼어 냅니다.

대기열의 일꾼도 같은 문제를 겪습니다. 살아 있다는 신호를 못 보내면 큐가 죽은 줄 알고 같은 일을 다른 일꾼에게 또 줍니다. 그래서 두 번 해도 괜찮게 만들어 둡니다.`,
      keywords: ['스트림', '이벤트 루프 막힘', '별도 프로세스', '일꾼의 잠금 갱신', '두 번 실행'],
      followUps: ['load-large-file'],
      sources: [NODE_LOOP, NODE_STREAM, BULLMQ_STALLED],
    },
  ],
};
