import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const SRE_MONITORING = {
  title: 'Google SRE — 분산 시스템 모니터링(황금 신호)',
  url: 'https://sre.google/sre-book/monitoring-distributed-systems/',
};
const SRE_SLO = {
  title: 'Google SRE — Service Level Objectives',
  url: 'https://sre.google/sre-book/service-level-objectives/',
};
const OTEL = {
  title: 'OpenTelemetry — 관측 가능성 입문',
  url: 'https://opentelemetry.io/docs/concepts/observability-primer/',
};

export const monitoring: Chapter = {
  slug: 'monitoring',
  order: 7,
  title: '모니터링과 로그 — 자동차 계기판과 블랙박스',
  summary: '지표·로그·추적으로 서비스를 지켜보고, 알림과 SLO로 장애에 대비하기',
  importance: 'frequent',
  goals: [
    '지표, 로그, 추적이 각각 무엇이고 어떻게 함께 쓰는지 설명할 수 있습니다.',
    '무엇을 지표로 보고 무엇으로 알림을 보낼지 말할 수 있습니다.',
    '좋은 로그를 남기는 방법과 피해야 할 것을 말할 수 있습니다.',
  ],
  minutes: 15,
  prerequisites: '4장(확장)을 읽으면 더 쉽습니다',
  Note,
  deep: {
    summary: '평균 낸 p99가 얼마나 틀리는지, 꼬리표 하나로 그래프가 몇 배가 되는지 세어 봤습니다.',
    minutes: 6,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'how-monitor',
      level: 'basic',
      frequent: true,
      question: '운영 중인 서비스는 어떻게 모니터링하나요?',
      answer: `지표, 로그, 추적 세 가지를 갖춥니다. 지표는 초당 요청 수, 오류율, 응답 시간 백분위수, CPU·메모리·DB 연결 같은 숫자를 시계열로 모아 대시보드와 알림에 씁니다. 로그는 개별 사건을 구조화해 중앙에 모아 원인 분석에 쓰고, 분산 추적은 요청이 여러 서비스를 거치는 경로와 구간별 시간을 보여 줍니다.

여기에 외부에서 주기적으로 접속해 보는 가용성 검사와 예외를 모아 보여 주는 오류 추적을 더합니다. 이상은 지표 기반 알림으로 알아채고, 추적으로 위치를 좁히고, 로그로 원인을 확인합니다.`,
      keywords: [
        '지표·로그·추적',
        '대시보드와 알림',
        '구조화된 중앙 로그',
        '분산 추적',
        '외부 가용성 검사·오류 추적',
      ],
      followUps: ['golden-signals', 'logging-practice'],
      sources: [SRE_MONITORING, OTEL],
    },
    {
      id: 'golden-signals',
      level: 'basic',
      question: '어떤 지표부터 봐야 하나요? (네 가지 황금 신호)',
      answer: `구글 SRE가 제시한 네 가지 황금 신호부터 봅니다. 지연(응답 시간), 트래픽(요청량), 오류(실패 비율), 포화(CPU·메모리·연결·큐처럼 자원이 얼마나 찼는지)입니다.

응답 시간은 평균이 아니라 p95·p99 같은 백분위수로 봅니다. 평균은 일부 사용자의 매우 느린 경험을 가려 버리기 때문입니다. 또 성공 요청과 실패 요청의 지연을 나눠 봐야, 빠르게 실패하는 오류가 평균을 좋아 보이게 만드는 착시를 피할 수 있습니다.`,
      keywords: ['지연·트래픽·오류·포화', '평균 대신 p95·p99', '성공/실패 지연 분리'],
      sources: [SRE_MONITORING],
    },
    {
      id: 'logging-practice',
      level: 'basic',
      frequent: true,
      question: '로그는 어떻게 남겨야 하나요?',
      answer: `JSON 같은 구조화된 형식으로 시간, 수준, 요청 ID, 사용자 ID, 메시지, 관련 값을 칸으로 남겨 검색과 집계가 쉽게 합니다. 요청마다 요청 ID를 붙여 한 요청의 로그를 이어 볼 수 있게 하고, debug·info·warn·error 수준을 의미에 맞게 씁니다.

서버는 언제든 사라질 수 있으므로 로그를 중앙 저장소로 보내고, 보관 기간을 정해 비용을 관리합니다. 비밀번호, 토큰, 카드 번호 같은 민감 정보는 남기지 않거나 가립니다. 보안상 중요한 사건(로그인 실패, 권한 거부)은 별도 보안 로그로 남겨 추적합니다.`,
      keywords: [
        '구조화(JSON)',
        '요청 ID',
        '로그 수준 구분',
        '중앙 수집·보관 기간',
        '민감 정보 제외',
        '보안 로그',
      ],
      sources: [OTEL],
    },
    {
      id: 'alerting',
      level: 'practical',
      question: '알림은 어떤 기준으로 보내야 하나요?',
      answer: `사용자가 겪는 증상을 기준으로, 사람이 당장 행동해야 할 때만 보냅니다. CPU 사용률 같은 원인 지표보다 오류율이나 응답 시간처럼 사용자 경험에 직결된 지표로 알리면, 사용자가 괜찮은데 깨우는 일을 줄일 수 있습니다.

알림마다 무엇을 해야 하는지 대응 문서를 붙이고, 행동할 것이 없는 알림은 없앱니다. 급한 정도를 나눠 즉시 호출, 업무 시간 처리, 기록만으로 구분합니다. 알림이 너무 많으면 사람들이 무시하게 되는 알림 피로가 생겨 진짜 장애를 놓치기 때문입니다.`,
      keywords: [
        '증상 기준(오류율·지연)',
        '행동할 수 있을 때만',
        '대응 문서(런북)',
        '급한 정도 구분',
        '알림 피로 방지',
      ],
      sources: [SRE_MONITORING],
    },
    {
      id: 'incident-debug',
      level: 'practical',
      question: '"서비스가 느리다"는 보고를 받으면 어떻게 원인을 찾나요?',
      answer: `먼저 지표로 범위를 확인합니다. 언제부터인지, 모든 요청인지 특정 API나 사용자만인지, 오류율과 p99 지연, 트래픽 변화, 최근 배포 여부를 봅니다. 최근 배포와 시점이 겹치면 롤백을 먼저 고려합니다.

그다음 분산 추적으로 느린 요청이 어느 구간에서 시간을 쓰는지 좁힙니다. DB, 외부 API, 특정 서비스 중 어디인지 알면, 그 구간의 로그와 지표(느린 쿼리, 연결 풀 고갈, CPU 포화 등)로 원인을 확인합니다. 해결 후에는 비난 없는 회고로 재발 방지책과 빠진 모니터링을 정리합니다.`,
      keywords: [
        '지표로 범위·시점 확인',
        '최근 배포면 롤백 우선',
        '추적으로 느린 구간',
        '로그·하위 지표로 원인',
        '회고와 재발 방지',
      ],
      sources: [SRE_MONITORING, OTEL],
    },
    {
      id: 'slo-error-budget',
      level: 'advanced',
      question: 'SLI, SLO, SLA와 에러 예산은 무엇인가요?',
      answer: `SLI는 서비스 품질을 재는 지표(성공한 요청 비율, 300ms 안에 응답한 비율 등)이고, SLO는 그 지표에 대한 내부 목표(30일간 99.9%)입니다. SLA는 고객과 맺은 계약으로, 지키지 못하면 보상 같은 결과가 따르므로 보통 SLO보다 느슨하게 잡습니다.

에러 예산은 SLO가 허용하는 실패의 양입니다. 99.9%라면 한 달에 약 43분입니다. 예산이 남아 있으면 배포 속도를 높이고, 다 써 가면 배포를 늦추고 안정화에 집중하는 식으로, 개발 속도와 안정성 사이의 결정을 숫자로 합니다. 100%를 목표로 하지 않는 것은 사용자가 느끼지 못하는 개선에 비용이 끝없이 들기 때문입니다.`,
      keywords: [
        'SLI = 품질 지표',
        'SLO = 내부 목표',
        'SLA = 고객 계약(더 느슨)',
        '에러 예산 = 허용 실패량',
        '속도 vs 안정성을 숫자로',
        '100%는 목표 아님',
      ],
      sources: [SRE_SLO],
    },
  ],
};
