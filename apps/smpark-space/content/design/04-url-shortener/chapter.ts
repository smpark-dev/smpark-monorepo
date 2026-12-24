import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const RFC9110_3XX = {
  title: 'RFC 9110 — Redirection 3xx',
  url: 'https://www.rfc-editor.org/rfc/rfc9110#name-redirection-3xx',
};
const BASE62 = { title: 'Wikipedia — Base62', url: 'https://en.wikipedia.org/wiki/Base62' };
const SNOWFLAKE = {
  title: 'Wikipedia — Snowflake ID',
  url: 'https://en.wikipedia.org/wiki/Snowflake_ID',
};
const RFC9562 = {
  title: 'RFC 9562 — UUID(UUIDv7 포함)',
  url: 'https://www.rfc-editor.org/rfc/rfc9562',
};

export const urlShortener: Chapter = {
  slug: 'url-shortener',
  order: 4,
  title: '설계 예제: URL 단축기 — 안내 데스크의 짧은 번호',
  summary:
    '요구사항과 어림 계산, 겹치지 않는 짧은 키 만들기(Base62·해시·무작위), API와 데이터 모델, 301과 302, 캐시와 확장',
  importance: 'frequent',
  goals: [
    'URL 단축기의 요구사항을 정하고 규모를 어림 계산할 수 있습니다.',
    '짧은 키를 만드는 방법들의 장단점을 비교할 수 있습니다.',
    '301과 302 리다이렉트의 차이를 트레이드오프로 설명할 수 있습니다.',
  ],
  minutes: 14,
  prerequisites: '3장(시스템 설계 면접 접근법)',
  Note,
  deep: {
    summary:
      '짧은 번호가 언제 처음 겹치는지, 캐시를 얼마나 두면 되는지, 301이 정말 통계를 놓치는지 확인했습니다.',
    minutes: 6,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'redirect-301-302',
      level: 'basic',
      frequent: true,
      question: 'URL 단축기에서 301과 302 리다이렉트 중 무엇을 쓰나요?',
      answer: `301 Moved Permanently는 영구 이동을 뜻해 브라우저가 결과를 캐시하고, 이후 같은 짧은 링크를 열 때 단축 서버를 거치지 않고 바로 원래 주소로 갈 수 있습니다. 서버 부하와 응답 시간이 줄지만, 이후 클릭이 서버에 오지 않아 클릭 통계를 정확히 셀 수 없고 목적지를 바꾸기 어렵습니다.

302 Found는 임시 이동이라 브라우저가 기본적으로 매번 단축 서버에 요청하므로, 모든 클릭을 기록할 수 있고 목적지를 바꾸거나 만료시킬 수 있지만 서버 부하는 그대로입니다. 그래서 클릭 통계나 링크 관리가 중요한 서비스는 302를, 부하를 줄이는 것이 우선이고 링크가 바뀌지 않는다면 301을 선택합니다.`,
      keywords: [
        '301 = 영구·브라우저 캐시',
        '부하 감소·통계 누락·변경 어려움',
        '302 = 임시·매번 서버 경유',
        '정확한 통계·변경 가능·부하 유지',
        '요구사항으로 선택',
      ],
      sources: [RFC9110_3XX],
    },
    {
      id: 'design-shortener',
      level: 'practical',
      frequent: true,
      question: 'URL 단축 서비스를 설계해 보세요.',
      answer: `먼저 핵심 기능을 긴 주소로 짧은 링크 만들기와 짧은 링크로 원래 주소 리다이렉트로 정하고, 만료와 별칭, 통계는 선택 기능으로 둡니다. 하루 새 링크 1,000만 개, 읽기와 쓰기 비율 100대 1, 5년 보관을 가정하면 쓰기는 초당 약 100, 읽기는 초당 약 1만이고, 5년 동안 약 183억 건, 몇 TB 규모가 되어 읽기 최적화가 핵심임을 알 수 있습니다.

키는 분산 id 생성기나 서버별로 미리 나눠 받은 id 범위로 겹치지 않는 숫자를 만들어 Base62로 변환하고, 7글자면 약 3.5조 개를 표현할 수 있습니다. 저장은 키를 기본 키로 하는 키-값 형태로 하고, 상태 없는 API 서버를 로드밸런서 뒤에 여러 대 두며, 인기 링크는 Redis 캐시에 둡니다. 저장소는 키 해시로 샤딩하거나 키-값 데이터베이스를 쓰고, 클릭 통계는 메시지 큐로 비동기 집계해 리다이렉트를 늦추지 않습니다. 남용을 막기 위해 생성에 처리율 제한과 위험 주소 검사를 둡니다.`,
      keywords: [
        '기능: 생성·리다이렉트',
        '어림 계산(쓰기 100, 읽기 1만 QPS)',
        '읽기 최적화가 핵심',
        '고유 id + Base62(7글자 ≈ 3.5조)',
        '캐시·상태 없는 서버·샤딩',
        '통계는 큐·생성 처리율 제한',
      ],
      followUps: ['key-generation', 'redirect-301-302'],
      sources: [BASE62],
    },
    {
      id: 'key-generation',
      level: 'practical',
      question: '짧은 키를 겹치지 않게 만드는 방법에는 무엇이 있나요?',
      answer: `첫째는 겹치지 않는 숫자 id를 만들어 Base62로 바꾸는 방법입니다. 충돌이 없고 단순하지만, 순서대로 증가하면 다음 링크를 추측할 수 있어 섞기를 더하고, 여러 서버가 하나의 자동 증가에 기대면 병목이 되므로 서버별 id 범위 할당이나 Snowflake 같은 분산 id 생성 방식을 씁니다.

둘째는 긴 주소를 해시해 앞 몇 글자를 쓰는 방법으로, 같은 주소에 같은 키를 줄 수 있지만 다른 주소가 같은 앞부분을 가질 수 있어 충돌을 확인하고 다른 값을 덧붙여 재시도해야 합니다. 셋째는 무작위 문자열을 뽑아 없으면 쓰는 방법으로 추측하기 어렵지만 저장할 때마다 중복을 확인해야 하고 데이터가 많아질수록 충돌이 늘어납니다. 어떤 방법이든 키 컬럼에 유일 제약을 두어 마지막에 중복을 막습니다.`,
      keywords: [
        '고유 id + Base62 = 충돌 없음',
        '순차 추측 → 섞기',
        '분산 id(범위 할당·Snowflake)',
        '해시 앞부분 = 충돌 처리 필요',
        '무작위 = 중복 확인 필요',
        '유일 제약',
      ],
      sources: [SNOWFLAKE, RFC9562, BASE62],
    },
    {
      id: 'hot-link',
      level: 'advanced',
      question: '링크 하나에 요청이 갑자기 몰리면 어디가 먼저 문제가 되고, 어떻게 버티나요?',
      answer: `캐시를 여러 대로 나눠도 키 하나는 한 대에만 있으므로, 인기 링크 하나에 요청이 몰리면 그 캐시 서버가 먼저 한계에 닿습니다(핫 키). 캐시가 비는 순간에는 많은 요청이 동시에 DB로 몰리는 문제도 생깁니다.

먼저 API 서버의 메모리에 몇 초 동안 담아 요청을 서버 수만큼 나눠 받습니다. 링크는 거의 바뀌지 않아 잠깐 옛 값을 주는 것을 받아들일 수 있습니다. 캐시가 비었을 때는 키마다 한 요청만 DB에 다녀오게 하고 나머지는 그 결과를 기다리게 합니다. 만료 시각을 조금씩 흩어 여러 키가 한꺼번에 비지 않게 하고, 클릭 통계는 큐로 넘겨 리다이렉트를 늦추지 않습니다.`,
      keywords: [
        '핫 키 = 한 캐시 서버에 집중',
        '서버 메모리에 짧게 캐시',
        '키마다 한 요청만 DB로',
        '만료 시각 흩기',
        '통계는 비동기',
      ],
      sources: [RFC9110_3XX],
    },
  ],
};
