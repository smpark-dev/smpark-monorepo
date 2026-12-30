import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const PG_ORDERING = {
  title: 'PostgreSQL 문서 — 인덱스와 ORDER BY',
  url: 'https://www.postgresql.org/docs/current/indexes-ordering.html',
};
const PG_EXPLAIN = {
  title: 'PostgreSQL 문서 — EXPLAIN 읽기',
  url: 'https://www.postgresql.org/docs/current/using-explain.html',
};
const LUKE_NULLS = {
  title: 'Use The Index, Luke — ASC, DESC와 NULLS LAST',
  url: 'https://use-the-index-luke.com/sql/sorting-grouping/order-by-asc-desc-nulls-last',
};
const LUKE_TOP_N = {
  title: 'Use The Index, Luke — 앞의 몇 줄만 묻는 조회',
  url: 'https://use-the-index-luke.com/sql/partial-results/top-n-queries',
};

export const sortingSlowQuery: Chapter = {
  slug: 'sorting-slow-query',
  order: 12,
  title: '정렬과 느린 조회 고치기 — 키 순서로 줄 세우기',
  summary:
    '인덱스 순서와 빈 값·동점, 상위 N 정렬, 지연 조인, 계산한 값으로 정렬하기, 식은 캐시, 고친 뒤 옛 결과와 견주기',
  importance: 'frequent',
  goals: [
    '인덱스가 있는데도 정렬이 느린 까닭을 세 가지로 말할 수 있습니다.',
    '느린 목록을 재고, 고치고, 답이 같은지 확인하는 순서를 설명할 수 있습니다.',
    '"처음만 느리고 새로 고치면 빠르다"의 까닭을 쪽수로 설명할 수 있습니다.',
  ],
  minutes: 18,
  prerequisites: '1장(인덱스), 5장(조인과 쿼리 최적화)',
  Note,
  deep: {
    summary:
      '주문 300만 건으로 정렬 문장을 하나씩 바꿔 가며 읽은 쪽수를 재고, 고친 조회를 서른여섯 가지 경우로 옛 조회와 견줬습니다.',
    minutes: 15,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'slow-list',
      level: 'practical',
      frequent: true,
      question: '정렬해서 보여 주는 목록이 느립니다. 어떻게 고치겠습니까?',
      answer: `먼저 EXPLAIN (ANALYZE, BUFFERS)로 어디에서 많이 읽는지 봅니다. 스무 건을 보여 주려고 수백만 건을 읽고 세우고 있다면 그것이 까닭입니다.

ORDER BY와 같은 순서의 인덱스가 있으면 세우지 않고 위에서 스무 줄만 읽습니다. 칸의 차례, 방향, 빈 값의 자리까지 맞춰야 합니다.

인덱스를 둘 수 없는 정렬이면 번호만 먼저 스무 개 고른 뒤 다른 표를 붙이고, 볼 기간을 좁힙니다. 목록 위의 전체 건수를 세는 조회가 진짜 범인일 때도 많으니 함께 봅니다. 고친 뒤에는 옛 조회와 답이 같은지 견주고 운영에서 다시 잽니다.`,
      keywords: [
        'BUFFERS로 읽은 양',
        '정렬 순서와 같은 인덱스',
        '먼저 고르고 나중에 붙이기',
        '범위 좁히기',
        '전체 건수',
        '전후 대조',
      ],
      followUps: ['index-but-sort', 'verify-same-result'],
      sources: [PG_ORDERING, LUKE_TOP_N],
    },
    {
      id: 'index-but-sort',
      level: 'practical',
      frequent: true,
      question: '정렬 칸에 인덱스가 있는데 실행 계획에 Sort가 나옵니다. 왜 그럴까요?',
      answer: `인덱스에 적힌 순서와 ORDER BY가 원하는 순서가 다르기 때문입니다.

가장 흔한 것은 복합 인덱스에서 칸의 차례가 다르거나, 한 칸만 방향이 반대인 경우입니다. 인덱스는 거꾸로 읽을 수 있어서 모든 칸을 함께 뒤집는 것은 됩니다.

놓치기 쉬운 것은 빈 값입니다. PostgreSQL은 DESC일 때 NULL이 앞에 오는데, 조회에 NULLS LAST를 붙이면 인덱스와 어긋납니다. 인덱스도 NULLS LAST로 만들거나 조회를 맞춥니다.

정렬 칸을 함수나 계산으로 감쌌을 때, 그리고 읽을 줄이 아주 많아 DB가 처음부터 읽는 편이 싸다고 본 때도 Sort가 나옵니다.`,
      keywords: [
        '칸의 차례',
        '한쪽만 반대 방향',
        'NULLS FIRST와 LAST',
        '계산으로 감싼 칸',
        '거꾸로 읽기는 가능',
      ],
      followUps: ['slow-list', 'sort-by-computed'],
      sources: [PG_ORDERING, LUKE_NULLS],
    },
    {
      id: 'top-n',
      level: 'basic',
      question: 'LIMIT 20을 붙이면 정렬이 왜 빨라지나요?',
      answer: `전부 세우지 않아도 되기 때문입니다. DB는 지금까지 본 것 가운데 앞의 스무 줄만 힙에 들고 다니며, 새 줄이 그 안의 꼴찌보다 앞이면 바꿉니다. 300만 줄을 세우려면 디스크까지 써야 하지만 스무 줄은 수십 KB면 됩니다.

다만 모든 줄을 보기는 해야 합니다. 정렬 순서와 맞는 인덱스가 있으면 그것조차 하지 않고 스무 줄에서 멈춥니다.

OFFSET이 크면 이득이 사라집니다. 20만 번째부터 스무 줄이면 앞의 20만 줄도 들고 있어야 합니다.`,
      keywords: [
        '상위 N만 유지',
        '힙',
        '디스크 정렬을 피함',
        '전부 보기는 함',
        '큰 OFFSET은 이득 없음',
      ],
      followUps: ['slow-list'],
      sources: [LUKE_TOP_N, PG_EXPLAIN],
    },
    {
      id: 'tie-breaker',
      level: 'practical',
      question: '쪽을 넘기는데 같은 항목이 두 번 나옵니다. 데이터는 안 바뀌었습니다. 왜 그런가요?',
      answer: `정렬 칸의 값이 같은 줄들의 순서를 정해 주지 않았기 때문입니다. DB는 동점의 순서를 약속하지 않고, 쪽마다 따로 정렬하므로 조회할 때마다 달라질 수 있습니다. 두 번 나온 만큼 다른 줄은 빠집니다.

ORDER BY 끝에 번호처럼 겹치지 않는 칸을 붙이면 됩니다. 인덱스에도 같은 순서로 넣습니다. 커서로 쪽을 나눌 때도 정렬 값과 번호를 함께 씁니다.`,
      keywords: [
        '동점',
        '순서를 약속하지 않음',
        '유일한 칸을 끝에',
        '중복과 누락',
        '커서에도 필요',
      ],
      followUps: ['index-but-sort'],
      sources: [
        {
          title: 'PostgreSQL 문서 — LIMIT과 OFFSET',
          url: 'https://www.postgresql.org/docs/current/queries-limit.html',
        },
      ],
    },
    {
      id: 'sort-by-computed',
      level: 'practical',
      question: '계산한 값이나 다른 표의 값으로 정렬해야 합니다. 어떻게 빠르게 하나요?',
      answer: `무엇으로 세우는지에 따라 다릅니다.

같은 줄의 칸으로 계산한 값이면 그 식으로 인덱스를 만듭니다. 지금 시각과의 차이처럼 계속 바뀌는 값은 인덱스로 만들 수 없는데, 원래 칸으로 세운 것과 순서가 같으면 계산을 걷어 냅니다.

다른 표의 값이면 그 표의 인덱스에서 출발해 딸린 줄을 찾아가게 합니다. 양쪽에 알맞은 인덱스가 필요합니다.

두 표의 값을 섞거나 여러 줄을 더한 값은 미리 계산해 적어 두거나, 기간처럼 범위를 먼저 좁힙니다. 미리 적어 두면 빠르지만 다음 계산까지 옛 값을 보여 줍니다.`,
      keywords: [
        '식 인덱스',
        '계산을 걷어 내기',
        '출발하는 표 바꾸기',
        '요약 표',
        '범위 좁히기',
        '옛 값을 보여 주는 대가',
      ],
      followUps: ['slow-list'],
      sources: [
        {
          title: 'PostgreSQL 문서 — 식 인덱스',
          url: 'https://www.postgresql.org/docs/current/indexes-expressional.html',
        },
        PG_ORDERING,
      ],
    },
    {
      id: 'slow-only-first',
      level: 'practical',
      frequent: true,
      question: '처음 열 때만 느리고 새로 고치면 빠릅니다. 왜 그런가요?',
      answer: `처음에는 필요한 쪽을 디스크에서 읽고, 두 번째에는 메모리에 남아 있는 것을 쓰기 때문입니다. 메모리에는 DB의 버퍼 풀과 운영체제의 페이지 캐시가 있습니다.

고쳐진 것이 아닙니다. 다른 조회가 메모리를 밀어내면 다시 느려지고, 가끔 여는 화면은 늘 처음입니다.

그래서 시간 대신 읽은 쪽수를 봅니다. 쪽수는 메모리에 있든 없든 같습니다. 읽을 줄이 표 곳곳에 흩어져 있으면 줄 수에 비해 쪽수가 크게 늘어납니다. 커버링 인덱스로 본문을 안 펴거나, 미리 세어 두거나, 범위를 좁혀 읽을 쪽을 줄입니다.`,
      keywords: [
        '디스크와 메모리',
        '버퍼 풀과 페이지 캐시',
        '쪽수는 그대로',
        '흩어진 줄',
        '읽을 쪽 줄이기',
      ],
      followUps: ['fast-in-dev'],
      sources: [PG_EXPLAIN],
    },
    {
      id: 'fast-in-dev',
      level: 'practical',
      question: '개발 DB에서는 빨랐는데 운영에서는 느립니다. 무엇이 다를까요?',
      answer: `데이터의 양과 흩어진 정도, 그리고 메모리가 다릅니다. 개발 DB는 작아서 모두 메모리에 있고, 방금 넣어 가지런합니다. 운영은 표가 메모리보다 크고, 오래 고치며 줄이 흩어지고 빈자리가 생깁니다.

통계도 달라 실행 계획이 다를 수 있습니다. 앱과 DB 사이의 거리도 달라서, 조회 수가 많은 코드는 운영에서만 느려집니다.

그래서 운영과 비슷한 크기로 시험하고, 시간보다 읽은 쪽수와 조회 수를 봅니다. 운영에서는 시간 제한을 걸고 읽기 조회만 재서 계획을 견줍니다.`,
      keywords: [
        '데이터 양',
        '메모리에 다 들어감',
        '흩어짐과 빈자리',
        '통계와 계획',
        '왕복 거리',
        '쪽수로 비교',
      ],
      followUps: ['slow-only-first', 'verify-same-result'],
      sources: [PG_EXPLAIN],
    },
    {
      id: 'verify-same-result',
      level: 'practical',
      question: '고친 쿼리가 옛 쿼리와 같은 답을 내는지 어떻게 확인했나요?',
      answer: `둘을 함께 돌려 결과를 견줍니다. 조회가 갈라지는 곳, 곧 조건의 있고 없음, 정렬 칸과 방향, 첫 쪽과 뒤쪽을 서로 곱해 경우를 만들고 번호 목록이 순서까지 같은지 기계로 봅니다.

빈 값, 동점, 결과가 없는 조건을 꼭 넣습니다. 첫 화면만 눈으로 보면 놓치는 것이 대부분 여기에 있습니다.

순서가 상관없으면 EXCEPT ALL을 양쪽으로 돌려 둘 다 비는지 봅니다. 한쪽만 하면 모자란 줄이 안 보입니다. 배포 뒤에는 운영에서 같은 조건으로 다시 재고, 문제가 있으면 코드를 되돌립니다.`,
      keywords: [
        '옛 것과 새 것을 함께',
        '경우를 곱하기',
        '빈 값·동점·마지막 쪽',
        'EXCEPT ALL 양쪽',
        '운영에서 다시 재기',
      ],
      followUps: ['tie-breaker'],
      sources: [
        {
          title: 'PostgreSQL 문서 — UNION, INTERSECT, EXCEPT',
          url: 'https://www.postgresql.org/docs/current/queries-union.html',
        },
      ],
    },
    {
      id: 'count-is-slow',
      level: 'practical',
      question: '목록은 빠른데 "전체 몇 건"을 세느라 느립니다. 어떻게 하나요?',
      answer: `목록은 인덱스에서 스무 줄만 읽고 멈추지만, 개수는 조건에 맞는 줄을 끝까지 세어야 해서 데이터가 늘수록 느려집니다.

먼저 정확한 수가 필요한지 묻습니다. 다음 쪽이 있는지만 알면 되면 한 줄을 더 가져와 봅니다. "1,000건 이상"처럼 정한 만큼만 세거나, 통계의 어림값을 보여 줄 수도 있습니다.

정확해야 하면 미리 세어 둔 표를 읽거나, 인덱스만 읽고 셀 수 있게 합니다. 목록과 개수를 따로 불러 목록부터 보여 주는 것도 체감에 도움이 됩니다.`,
      keywords: [
        '끝까지 세어야 함',
        '한 줄 더 가져오기',
        '상한까지만 세기',
        '어림값',
        '미리 세기',
        '목록 먼저 보여 주기',
      ],
      followUps: ['slow-list'],
      sources: [
        {
          title: 'PostgreSQL 위키 — 개수 세기',
          url: 'https://wiki.postgresql.org/wiki/Slow_Counting',
        },
      ],
    },
    {
      id: 'dynamic-order-by',
      level: 'advanced',
      question: '정렬 기준을 사용자에게서 받을 때 SQL 인젝션은 어떻게 막나요?',
      answer: `바인딩으로는 막을 수 없습니다. 바인딩은 값만 넘길 수 있고 칸 이름이나 ASC, DESC는 넘길 수 없습니다. ORDER BY에 값으로 넘기면 모든 줄이 같은 값이 되어 오류 없이 정렬만 안 됩니다.

그래서 고를 수 있는 이름을 코드에 적어 두고, 받은 글자는 그 표에서 찾는 데만 씁니다. 없으면 기본 정렬을 쓰거나 400으로 거절합니다.

그대로 이어 붙이면 결과에 값이 안 보여도 위험합니다. 정렬 자리에 조건식을 넣어 줄의 순서로 예, 아니요를 알아낼 수 있습니다. 허용 목록은 느린 정렬이 함부로 들어오는 것도 막아 줍니다.`,
      keywords: [
        '값만 바인딩 가능',
        '허용 목록',
        '기본 정렬 또는 400',
        '순서로 새는 정보',
        '느린 정렬 차단',
      ],
      followUps: ['index-but-sort'],
      sources: [
        {
          title: 'OWASP — SQL Injection Prevention',
          url: 'https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html',
        },
      ],
    },
  ],
};
