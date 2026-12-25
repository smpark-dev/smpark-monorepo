import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const POSTGIS_DATA = {
  title: 'PostGIS 문서 — 공간 데이터 다루기',
  url: 'https://postgis.net/docs/using_postgis_dbmanagement.html',
};
const WORKSHOP_INDEX = {
  title: 'PostGIS 입문 — 공간 인덱스',
  url: 'https://postgis.net/workshops/postgis-intro/indexing.html',
};
const WORKSHOP_GEOG = {
  title: 'PostGIS 입문 — geography',
  url: 'https://postgis.net/workshops/postgis-intro/geography.html',
};
const DWITHIN = {
  title: 'PostGIS 문서 — ST_DWithin',
  url: 'https://postgis.net/docs/ST_DWithin.html',
};

export const spatialData: Chapter = {
  slug: 'spatial-data',
  order: 13,
  title: 'GIS와 공간 데이터 — 전국 도로 지도책',
  summary:
    '점·선·면, 좌표계와 SRID, geometry와 geography, 공간 인덱스(GiST), 근처 찾기, 지도에 폴리곤 그리기와 줄이기',
  importance: 'good',
  goals: [
    '"내 주변 500m"를 데이터베이스가 어떻게 빨리 찾는지 설명할 수 있습니다.',
    '좌표계가 다른 데이터를 받았을 때 무엇을 해야 하는지 말할 수 있습니다.',
    '지도에 점이 수십만 개일 때 덜 보내는 방법을 말할 수 있습니다.',
    '폴리곤을 지도에 그리는 순서와 가볍게 만드는 방법을 말할 수 있습니다.',
  ],
  minutes: 23,
  prerequisites: '1장(인덱스)',
  Note,
  deep: {
    summary:
      '점 하나의 바이트를 열어 보고, 눈금에 따라 달라지는 거리를 재고, 인덱스가 안 쓰이는 까닭과 가게가 빠지는 실수, 폴리곤을 줄이는 과정을 실제 숫자로 봅니다.',
    minutes: 22,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'nearby-search',
      level: 'practical',
      frequent: true,
      question: '"내 주변 500m 가게 찾기"는 어떻게 구현하나요?',
      answer: `가게의 위치를 PostGIS의 점으로 저장하고, 공간 인덱스를 만든 뒤 ST_DWithin으로 찾습니다. 경도와 위도로 저장했다면 미터로 재기 위해 geography를 쓰고, 인덱스도 geography로 만듭니다.

DB는 먼저 500m를 감싸는 네모와 겹치는 것만 인덱스로 고르고, 남은 것만 정확한 거리를 계산합니다.

"가장 가까운 열 곳"처럼 반경을 정하기 어려우면 <-> 정렬과 LIMIT을 씁니다. 가까운 것부터 꺼내다가 열 곳이 차면 멈춥니다. 정렬 기준이 같을 때 순서가 흔들리지 않게 번호를 함께 넣습니다.`,
      keywords: ['ST_DWithin', 'geography 인덱스', '네모로 먼저 거르기', 'KNN <->'],
      followUps: ['gist-two-step', 'spatial-index-unused'],
      sources: [DWITHIN, WORKSHOP_INDEX],
    },
    {
      id: 'srid',
      level: 'basic',
      frequent: true,
      question: 'SRID는 무엇이고, ST_SetSRID와 ST_Transform은 어떻게 다른가요?',
      answer: `SRID는 좌표가 어느 좌표계의 숫자인지 나타내는 번호입니다. 4326은 GPS의 경도와 위도, 3857은 웹 지도의 화면, 5186은 우리나라 공공 데이터에서 자주 보는 미터 좌표계입니다.

ST_SetSRID는 숫자를 그대로 두고 번호만 붙입니다. ST_Transform은 숫자를 다른 좌표계로 다시 계산합니다.

5186으로 받은 데이터를 4326 표에 넣을 때는 ST_Transform을 써야 합니다. SetSRID로 번호만 바꾸면 오류 없이 엉뚱한 곳에 저장됩니다.`,
      keywords: ['좌표계 번호', '4326 / 3857 / 5186', '이름표만', '다시 계산'],
      followUps: ['geometry-vs-geography'],
      sources: [
        {
          title: 'PostGIS 문서 — ST_Transform',
          url: 'https://postgis.net/docs/ST_Transform.html',
        },
        {
          title: 'PostGIS 문서 — ST_SetSRID',
          url: 'https://postgis.net/docs/ST_SetSRID.html',
        },
      ],
    },
    {
      id: 'geometry-vs-geography',
      level: 'basic',
      question: 'PostGIS의 geometry와 geography는 어떻게 다른가요?',
      answer: `geometry는 평평한 종이 위에서, geography는 둥근 지구 위에서 계산합니다. 경도와 위도(4326)로 저장했다면 geometry의 거리는 도로 나오고 geography의 거리는 미터로 나옵니다.

geometry는 계산이 가볍고 쓸 수 있는 함수가 많습니다. geography는 넓은 지역에서도 정확하지만 계산이 무겁고 되는 함수가 적습니다.

도형을 자르고 합치는 일이 많으면 geometry로 저장하고 거리를 잴 때만 바꿉니다. 거리와 반경이 대부분이면 geography로 저장해도 좋습니다. 한 나라 안이라면 그 나라의 미터 좌표계를 쓰는 방법도 있습니다.`,
      keywords: ['평면 / 둥근 지구', '도 / 미터', '함수와 속도', '국내 미터 좌표계'],
      sources: [WORKSHOP_GEOG, POSTGIS_DATA],
    },
    {
      id: 'gist-two-step',
      level: 'practical',
      question: '공간 인덱스는 어떻게 동작하나요? 왜 B-트리로는 어렵나요?',
      answer: `B-트리는 값을 한 줄로 세우는데, 위치는 가로와 세로로 퍼져 있고 땅처럼 넓이가 있는 것도 있어 한 줄로 세울 수 없습니다.

GiST는 모양마다 감싸는 네모를 구하고, 가까운 네모들을 더 큰 네모로 묶어 나무를 만듭니다. 찾을 때는 겹치는 네모로만 내려갑니다.

네모는 대충 거르는 것이라 실제로는 닿지 않는 것도 섞입니다. 그래서 남은 것에만 정확한 계산을 합니다. 점만 있고 화면 네모로만 찾는다면 (위도, 경도) B-트리로도 충분할 때가 있습니다.`,
      keywords: ['감싸는 네모', '겹치는 가지로 내려감', '두 단계', '점만이면 B-트리도'],
      followUps: ['spatial-index-unused'],
      sources: [
        WORKSHOP_INDEX,
        {
          title: 'PostgreSQL 문서 — GiST',
          url: 'https://www.postgresql.org/docs/16/gist.html',
        },
      ],
    },
    {
      id: 'spatial-index-unused',
      level: 'practical',
      question: '공간 인덱스를 만들었는데 반경 검색이 느립니다. 무엇을 의심하나요?',
      answer: `조건에 적은 모양과 인덱스의 모양이 같은지 봅니다. geom으로 인덱스를 만들고 geom::geography나 ST_Transform(geom, …)으로 물으면 인덱스를 쓸 수 없습니다. 같은 식으로 인덱스를 만들거나, 저장한 값은 그대로 두고 찾는 점을 바꿉니다.

ST_Distance(…) < 500처럼 썼는지도 봅니다. 모든 줄의 거리를 재야 하므로 ST_DWithin으로 바꿉니다.

그래도 느리면 네모가 너무 큰 도형이 있는지 봅니다. 길고 비스듬한 도형은 작은 조각으로 나누면 잘 걸러집니다. 확인은 EXPLAIN의 Index Cond와 버린 줄 수로 합니다.`,
      keywords: ['식이 같아야', 'ST_DWithin', '큰 도형 나누기', 'Index Cond'],
      sources: [DWITHIN, WORKSHOP_INDEX],
    },
    {
      id: 'map-many-points',
      level: 'practical',
      frequent: true,
      question: '지도에 점이 수십만 개일 때 어떻게 보여 주나요?',
      answer: `화면에 보이는 네모 안의 것만 받고, 멀리서 볼 때는 묶어서 개수로 보냅니다. 사람은 어차피 수만 개의 점을 구별하지 못하고, 전송과 그리기가 모두 느려지기 때문입니다.

묶는 일은 데이터가 많으면 서버에서 합니다. 행정구역처럼 뜻이 있는 단위나 일정한 칸으로 미리 세어 두면, 화면은 센 표에서 보이는 구역만 읽으면 되어 빠릅니다. 땅처럼 모양이 필요한 것은 벡터 타일로 잘라 보내고 저장해 둡니다.

지도를 끄는 동안에는 멈춘 뒤에 한 번만 요청하고, 늦게 온 옛 응답은 버립니다.`,
      keywords: ['화면 범위', '서버에서 묶기', '벡터 타일', '디바운스', '옛 응답 버리기'],
      followUps: ['cluster-unit'],
      sources: [
        {
          title: 'PostGIS 문서 — ST_AsMVT',
          url: 'https://postgis.net/docs/ST_AsMVT.html',
        },
      ],
    },
    {
      id: 'cluster-unit',
      level: 'practical',
      question: '지도의 점을 행정구역으로 묶는 것과 거리로 묶는 것은 어떻게 다른가요?',
      answer: `행정구역이나 일정한 칸으로 묶으면 점마다 어디에 속하는지가 정해져 있어 개수를 미리 세어 둘 수 있습니다. 화면은 센 표에서 보이는 구역만 읽으므로 점이 늘어도 빠르고, 지도를 옮겨도 숫자가 그대로입니다. 행정구역은 숫자에 뜻도 있어 지역 통계나 목록으로 이어 가기 좋습니다.

거리로 묶으면 실제로 몰린 곳이 드러납니다. 대신 화면 범위가 바뀔 때마다 다시 계산해야 해서 느리고 묶음도 달라집니다. 점이 많지 않거나 화면이 이미 다 받아 둔 경우에 어울립니다.

구역으로 묶을 때의 단점은 경계 양쪽에 몰린 점이 둘로 나뉘는 것, 그리고 다시 셀 때까지 새 점이 반영되지 않는 것입니다.`,
      keywords: ['미리 셀 수 있음', '옮겨도 같은 숫자', '거리는 다시 계산', '경계에서 나뉨'],
      followUps: ['spatial-index-vs-h3'],
      sources: [
        {
          title: 'PostGIS 문서 — ST_ClusterKMeans',
          url: 'https://postgis.net/docs/ST_ClusterKMeans.html',
        },
      ],
    },
    {
      id: 'draw-polygon',
      level: 'basic',
      question: 'DB에 저장한 땅의 모양을 지도 위에 어떻게 그리나요?',
      answer: `서버에서 저장된 모양을 GeoJSON으로 바꿔 보내고, 화면에서 꼭짓점 목록을 지도 도구의 폴리곤에 넘겨 그립니다.

조심할 것은 세 가지입니다. GeoJSON은 경도, 위도 순서인데 지도 도구는 위도, 경도로 받는 것이 많아 순서를 바꿉니다. 조각이 여러 개인 MultiPolygon은 조각마다 그립니다. 첫 번째 테두리 다음에 오는 것은 구멍이므로 칠하지 않습니다.

화면이 바뀌면 예전에 그린 것을 지도에서 떼어 낸 뒤 새로 그립니다. 떼지 않으면 계속 쌓여 느려집니다.`,
      keywords: ['GeoJSON', '경도·위도 순서', 'MultiPolygon과 구멍', '예전 것 떼어 내기'],
      followUps: ['shrink-polygon'],
      sources: [
        {
          title: 'RFC 7946 — GeoJSON',
          url: 'https://www.rfc-editor.org/rfc/rfc7946',
        },
        {
          title: 'PostGIS 문서 — ST_AsGeoJSON',
          url: 'https://postgis.net/docs/ST_AsGeoJSON.html',
        },
      ],
    },
    {
      id: 'shrink-polygon',
      level: 'practical',
      frequent: true,
      question: '폴리곤 데이터가 너무 큽니다. 어떻게 줄이나요?',
      answer: `먼저 화면에 보이는 것만 보냅니다. 그다음 축척에 맞춰 꼭짓점을 솎고, 소수점 자릿수를 대여섯 자리로 줄이고, 마지막에 gzip이나 Brotli로 압축해 보냅니다.

솎기가 압축보다 먼저인 까닭은, 압축은 보내는 양만 줄이고 화면이 그릴 꼭짓점은 줄이지 못하기 때문입니다. 화면의 점 하나보다 작은 굴곡은 솎아도 티가 나지 않습니다.

이웃한 구역은 따로 솎으면 경계에 틈이 생기므로 함께 솎습니다. 자주 바뀌지 않는 모양은 축척별로 미리 만들어 둡니다. 솎은 모양은 보여 주기만 하고 넓이와 거리는 원본으로 잽니다. 도형이 아주 많으면 벡터 타일로 바꿉니다.`,
      keywords: ['보이는 것만', '꼭짓점 솎기', '자릿수', 'gzip / Brotli', '계산은 원본으로'],
      followUps: ['map-many-points'],
      sources: [
        {
          title: 'PostGIS 문서 — ST_CoverageSimplify',
          url: 'https://postgis.net/docs/ST_CoverageSimplify.html',
        },
        {
          title: 'MDN — HTTP 압축',
          url: 'https://developer.mozilla.org/ko/docs/Web/HTTP/Guides/Compression',
        },
      ],
    },
    {
      id: 'contains-vs-covers',
      level: 'advanced',
      question: 'ST_Contains와 ST_Covers는 어떻게 다른가요?',
      answer: `경계선 위에 있는 점을 다루는 법이 다릅니다. ST_Contains는 경계 위의 점을 안에 있다고 보지 않고, ST_Covers는 안에 있다고 봅니다.

지도를 눌러 땅을 찾을 때 ST_Contains를 쓰면 두 땅의 경계를 누른 경우 아무 땅도 나오지 않습니다. ST_Covers를 쓰면 둘 다 나올 수 있으므로 하나를 고르는 규칙을 정합니다.

둘 다 공간 인덱스를 씁니다.`,
      keywords: ['경계 위의 점', '아무것도 안 나옴', '둘 다 나옴', '고르는 규칙'],
      sources: [
        {
          title: 'PostGIS 문서 — ST_Covers',
          url: 'https://postgis.net/docs/ST_Covers.html',
        },
        {
          title: 'PostGIS 문서 — ST_Contains',
          url: 'https://postgis.net/docs/ST_Contains.html',
        },
      ],
    },
    {
      id: 'spatial-index-vs-h3',
      level: 'advanced',
      question: '공간 인덱스와 H3 같은 칸 번호는 언제 각각 쓰나요?',
      answer: `정확한 모양이나 가장 가까운 것을 물으면 공간 인덱스를 씁니다. 땅 안에 있는지, 반경 안에 있는지 같은 질문입니다.

칸마다 세거나 여러 서버로 나눌 때는 H3나 지오해시가 편합니다. 번호가 보통의 값이라 묶어 세기 쉽고, 공간 기능이 없는 저장소에서도 쓸 수 있습니다. 대신 칸의 경계 가까이에서는 옆 칸도 함께 봐야 하고, 정확한 거리는 따로 재야 합니다.

둘 다 유지하면 저장 비용이 두 배이므로, 실제로 쓰이는 횟수를 보고 정합니다.`,
      keywords: ['정확한 모양 / 칸마다 세기', '옆 칸도 확인', '분산 저장', '사용 횟수로 결정'],
      sources: [{ title: 'H3 문서', url: 'https://h3geo.org/docs/' }, WORKSHOP_INDEX],
    },
  ],
};
