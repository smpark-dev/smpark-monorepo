import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const ANALYSIS = {
  title: 'Elastic 문서 — Text analysis',
  url: 'https://www.elastic.co/docs/manage-data/data-store/text-analysis',
};
const NRT = {
  title: 'Elastic 문서 — Near real-time search',
  url: 'https://www.elastic.co/docs/manage-data/data-store/near-real-time-search',
};
const MAPPING = {
  title: 'Elastic 문서 — Mapping',
  url: 'https://www.elastic.co/docs/manage-data/data-store/mapping',
};
const BM25 = {
  title: 'Elastic 블로그 — The BM25 Algorithm and its Variables',
  url: 'https://www.elastic.co/blog/practical-bm25-part-2-the-bm25-algorithm-and-its-variables',
};
const FTS = {
  title: 'PostgreSQL 문서 — Full Text Search',
  url: 'https://www.postgresql.org/docs/current/textsearch.html',
};
const TRGM = {
  title: 'PostgreSQL 문서 — pg_trgm',
  url: 'https://www.postgresql.org/docs/current/pgtrgm.html',
};

export const searchEngine: Chapter = {
  slug: 'search-engine',
  order: 9,
  title: '검색 엔진 — 냉장고 재료로 요리 찾기',
  summary:
    'LIKE의 한계, 역색인, 분석기와 한국어, 점수(BM25), 원본과 맞추기, 멈추지 않고 다시 만들기',
  importance: 'frequent',
  goals: [
    'LIKE 검색이 느린 까닭과 역색인이 빠른 까닭을 설명할 수 있습니다.',
    '한국어 검색이 어려운 까닭을 예를 들어 말할 수 있습니다.',
    '검색 엔진을 원본 DB와 어떻게 맞출지 설계할 수 있습니다.',
  ],
  minutes: 16,
  prerequisites: '1장(인덱스), 4장(SQL과 NoSQL), 백엔드 5장(메시지 큐)',
  Note,
  deep: {
    summary: '검색 엔진의 카드에 한국어가 어떻게 적히는지 꺼내 보고 점수를 한 줄씩 풀었습니다.',
    minutes: 10,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'like-limit',
      level: 'basic',
      frequent: true,
      question: 'LIKE 검색은 왜 느리고, 무엇이 문제인가요?',
      answer: `B-Tree 인덱스는 앞글자부터 정렬되어 있어, 앞이 정해지지 않은 LIKE 검색은 인덱스로 자리를 찾지 못하고 모두 읽습니다. 앞이 정해진 검색은 인덱스를 쓸 수 있습니다.

느린 것 말고도 낱말의 순서가 다르거나 모양이 바뀌면 못 찾고, 무엇이 더 알맞은지 순위를 매기지 못합니다. 규모가 작으면 LIKE로 충분하고, PostgreSQL이라면 pg_trgm 색인으로 가운데 글자 검색을 빠르게 할 수 있습니다. 다만 세 글자씩 자르는 방법이라 두 글자 낱말에는 통하지 않습니다.`,
      keywords: ['앞글자 정렬', '전체 읽기', '순위 없음', 'pg_trgm은 세 글자부터'],
      followUps: ['inverted-index-how'],
      sources: [TRGM, FTS],
    },
    {
      id: 'inverted-index-how',
      level: 'basic',
      frequent: true,
      question: '역색인은 무엇이고 왜 빠른가요?',
      answer: `문서마다 낱말을 찾는 대신, 낱말마다 그것이 들어 있는 문서의 목록을 미리 만들어 둔 것입니다. 낱말을 찾으면 목록이 바로 나오고, 두 낱말을 모두 찾으면 두 목록에서 겹치는 것을 고릅니다. 전체 문서 수가 아니라 그 낱말이 든 문서 수만큼만 봅니다.

대신 문서를 넣거나 고칠 때 여러 낱말의 목록을 고쳐야 해서 쓰기가 무겁습니다. 그래서 검색 엔진은 바뀐 것을 모아서 반영합니다.`,
      keywords: ['낱말 → 문서 목록', '목록 겹치기', '쓰기는 무거움', '모아서 반영'],
      followUps: ['korean-analysis'],
      sources: [ANALYSIS, NRT],
    },
    {
      id: 'korean-analysis',
      level: 'practical',
      frequent: true,
      question: '한국어 검색은 왜 더 어려운가요?',
      answer: `조사와 어미가 낱말에 붙고 합성어를 붙여 써서, 띄어쓰기로만 자르면 "두부를"과 "두부"가 다른 낱말이 됩니다. 형태소 분석기로 조사를 떼고 합성어를 나눠야 합니다. 사전에 없는 새 이름은 엉뚱하게 잘려 사전에 더해 주거나 n-gram을 함께 씁니다.

n-gram은 사전이 필요 없지만 색인이 커지고 엉뚱한 것까지 맞습니다. 그래서 형태소 분석을 기본으로 두고 n-gram은 낮은 점수로 거들게 합니다. 넣을 때와 찾을 때 같은 방법으로 다듬어야 합니다.`,
      keywords: [
        '조사와 합성어',
        '형태소 분석',
        '사용자 사전',
        'n-gram의 장단점',
        '색인과 검색을 같게',
      ],
      sources: [ANALYSIS],
    },
    {
      id: 'relevance-score',
      level: 'practical',
      question: '검색 결과의 순서는 어떻게 정해지나요?',
      answer: `많이 쓰는 BM25는 드문 낱말이 맞을수록, 글에 자주 나올수록, 글이 짧을수록 높은 점수를 줍니다. 나온 횟수는 늘수록 더해지는 점수가 줄어, 같은 말을 잔뜩 적은 글이 이기지 못합니다.

여기에 제목에서 맞으면 더 높게, 최신이거나 인기 있으면 조금 더 얹습니다. 분류나 가격처럼 맞고 틀림이 분명한 조건은 점수에 넣지 않고 거르기로 처리해 빠르게 합니다.`,
      keywords: ['드문 낱말', '나온 횟수', '글 길이', '가중치', '필터 분리'],
      followUps: ['search-quality'],
      sources: [BM25],
    },
    {
      id: 'search-sync',
      level: 'practical',
      frequent: true,
      question: 'DB와 검색 엔진의 데이터는 어떻게 맞추나요?',
      answer: `DB를 원본으로 두고 검색 엔진은 다시 만들 수 있는 사본으로 봅니다. 코드에서 두 곳에 나란히 쓰면 하나만 성공했을 때 어긋나므로, 아웃박스나 CDC로 DB의 변경을 받아 뒤에서 반영합니다. 순서가 바뀌는 것은 버전 번호를 견줘 더 새것일 때만 넣어 막습니다.

반영이 몇 초 늦으므로 저장 직후의 화면은 원본에서 읽습니다. 가끔 전체를 견줘 빠진 것을 채우고, 처음부터 다시 만드는 작업을 언제든 돌릴 수 있게 둡니다.`,
      keywords: ['원본과 사본', '아웃박스·CDC', '버전 비교', '지연 허용', '전체 재생성'],
      followUps: ['reindex'],
      sources: [NRT],
    },
    {
      id: 'reindex',
      level: 'advanced',
      question: '서비스를 멈추지 않고 색인을 다시 만들려면 어떻게 하나요?',
      answer: `이미 만든 칸의 형식이나 분석기는 바꿀 수 없어 새 색인을 만듭니다. 새 색인을 만들고, 새 변경을 양쪽에 넣기 시작한 다음, 옛 데이터를 뒤에서 옮깁니다. 버전 번호를 써서 옛것이 새것을 덮지 않게 합니다.

앱은 진짜 이름이 아니라 별명을 보게 해 두고, 확인이 끝나면 별명을 새 색인으로 옮깁니다. 문제가 있으면 별명만 되돌립니다. 되돌릴 수 있도록 양쪽에 넣기는 며칠 더 이어 갑니다.`,
      keywords: ['새 색인', '양쪽에 쓰기', '버전으로 보호', '별명 바꾸기', '되돌리기'],
      sources: [MAPPING],
    },
    {
      id: 'search-quality',
      level: 'advanced',
      question: '검색 품질은 어떻게 재고 개선하나요?',
      answer: `보여 준 것 가운데 맞는 비율인 정밀도와, 맞는 것 가운데 보여 준 비율인 재현율로 봅니다. 둘은 밀고 당기므로 서비스에 맞춰 고릅니다. 자주 찾는 말과 기대 결과를 모아 두고 바꿀 때마다 견줍니다.

실제 기록도 봅니다. 결과가 0건인 검색어와, 결과는 있는데 아무도 누르지 않은 검색어를 모으면 동의어와 사전에 더할 것이 나옵니다. 낱말이 겹치지 않는 질문이 많으면 벡터 검색을 함께 씁니다.`,
      keywords: ['정밀도와 재현율', '기준 검색어 모음', '0건 검색어', '동의어', '벡터 검색 병행'],
      sources: [BM25, ANALYSIS],
    },
  ],
};
