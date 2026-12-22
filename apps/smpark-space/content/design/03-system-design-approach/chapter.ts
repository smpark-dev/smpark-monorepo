import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const SRE_SLO = {
  title: 'Google SRE Book — Service Level Objectives',
  url: 'https://sre.google/sre-book/service-level-objectives/',
};
const SRE_MONITORING = {
  title: 'Google SRE Book — Monitoring Distributed Systems',
  url: 'https://sre.google/sre-book/monitoring-distributed-systems/',
};
const AWS_BUILDERS = {
  title: 'Amazon Builders’ Library',
  url: 'https://aws.amazon.com/builders-library/',
};
const GCP_ARCH = {
  title: 'Google Cloud — Well-Architected Framework',
  url: 'https://cloud.google.com/architecture/framework',
};

export const systemDesignApproach: Chapter = {
  slug: 'system-design-approach',
  order: 3,
  title: '시스템 설계 면접 접근법 — 건축가의 첫 상담',
  summary:
    '요구사항 질문으로 범위 좁히기, 초당 요청·저장 용량 어림 계산, 큰 구성도, 핵심 부분 깊게 파기, 단일 장애 지점·병목·트레이드오프',
  importance: 'core',
  goals: [
    '시스템 설계 면접의 진행 순서를 말할 수 있습니다.',
    '하루 사용량으로 QPS와 저장 용량을 어림 계산할 수 있습니다.',
    '설계의 약점과 트레이드오프를 스스로 짚는 방법을 설명할 수 있습니다.',
  ],
  minutes: 17,
  prerequisites: '배포·인프라 4장(확장), 데이터베이스 6장(복제와 샤딩), 백엔드 2장(캐싱)',
  Note,
  deep: {
    summary: '단축 URL을 설계하며 어림한 숫자를 실제로 재고, 캐시가 정말 필요한지 따져 봅니다.',
    minutes: 13,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'how-approach',
      level: 'basic',
      frequent: true,
      question: '시스템 설계 문제를 받으면 어떤 순서로 접근하나요?',
      answer: `먼저 바로 설계를 시작하지 않고 질문으로 요구사항을 정리합니다. 핵심 기능이 무엇이고 이번 범위에서 뺄 것은 무엇인지, 사용자 수와 활동량, 읽기와 쓰기 비율, 응답 속도와 가용성, 일관성 요구 수준을 묻습니다.

그다음 하루 요청 수와 데이터 크기로 초당 요청 수와 저장 용량을 어림 계산해 규모를 판단하고, 클라이언트, 로드밸런서, 상태 없는 API 서버, 캐시, 데이터베이스, 필요하면 메시지 큐와 객체 저장소로 이루어진 큰 구성도를 그립니다. 이후 문제의 핵심이 되는 한두 부분을 골라 데이터 모델, API, 처리 흐름, 확장 방법을 깊게 설명하고, 마지막에 단일 장애 지점과 병목, 포기한 것과 그 이유, 모니터링을 이야기합니다. 진행하는 동안 면접관과 계속 소통하며 방향을 맞춥니다.`,
      keywords: [
        '요구사항 질문 먼저',
        '기능·규모·성능·가용성·일관성',
        '어림 계산',
        '큰 구성도',
        '핵심 부분 깊게',
        '약점·트레이드오프·모니터링',
        '면접관과 소통',
      ],
      followUps: ['estimation', 'tradeoff'],
      sources: [GCP_ARCH],
    },
    {
      id: 'estimation',
      level: 'basic',
      frequent: true,
      question: '설계 면접에서 어림 계산(back-of-the-envelope)은 어떻게 하나요?',
      answer: `정확한 값보다 자릿수를 맞추는 것이 목적입니다. 하루 활성 사용자 수에 1인당 하루 요청 수를 곱해 하루 요청 수를 구하고, 하루가 약 86,400초이므로 대략 10만으로 나눠 평균 초당 요청 수를 구합니다. 트래픽은 시간대에 따라 몰리므로 최대 초당 요청 수는 평균의 두세 배 정도로 잡습니다.

저장 용량은 하루 생성 건수에 한 건의 크기를 곱하고, 보관 기간을 곱해 구합니다. 이렇게 나온 숫자로 서버 한 대로 충분한지, 캐시가 필요한지, 데이터베이스를 샤딩하거나 분산 저장소를 써야 하는지, 읽기와 쓰기 중 무엇이 병목인지를 판단하고, 계산의 가정도 함께 말해 면접관과 맞춥니다.`,
      keywords: [
        '자릿수가 목적',
        '하루 요청 = 사용자 × 1인당 요청',
        '÷ 약 10만 = 평균 QPS',
        '최대 = 평균 × 2~3',
        '저장 = 건수 × 크기 × 기간',
        '규모 판단·가정 공유',
      ],
      sources: [AWS_BUILDERS],
    },
    {
      id: 'stateless-scale',
      level: 'practical',
      question: '설계에서 API 서버를 상태 없이(stateless) 두는 이유는?',
      answer: `서버가 세션 같은 사용자 상태를 자기 메모리에 들고 있으면, 그 사용자의 요청은 항상 같은 서버로 가야 하고, 서버를 늘리거나 줄이거나 한 대가 죽을 때 상태가 사라집니다. 그래서 로드밸런서가 요청을 자유롭게 나누기 어렵고 수평 확장이 제한됩니다.

상태를 Redis 같은 공용 저장소나 데이터베이스, 클라이언트의 토큰으로 옮기고 서버는 요청마다 필요한 정보를 거기서 읽게 하면, 어느 서버가 요청을 받아도 같은 결과를 낼 수 있습니다. 그러면 트래픽에 따라 서버를 쉽게 늘리고 줄일 수 있고, 한 대가 죽어도 다른 서버가 이어받으며, 배포도 한 대씩 교체하는 방식으로 무중단으로 할 수 있습니다.`,
      keywords: [
        '서버 메모리 상태 = 같은 서버 고정',
        '확장·장애 시 상태 유실',
        '상태를 공용 저장소·DB·토큰으로',
        '어느 서버든 같은 결과',
        '자유로운 확장·장애 대체·무중단 배포',
      ],
      sources: [AWS_BUILDERS],
    },
    {
      id: 'tradeoff',
      level: 'advanced',
      question: '설계의 약점은 어떻게 찾고, 트레이드오프는 어떻게 설명하나요?',
      answer: `먼저 단일 장애 지점을 찾습니다. 한 대뿐인 데이터베이스 주 서버나 로드밸런서처럼 하나가 멈추면 전체가 멈추는 부분이 있는지 보고, 복제와 장애 조치, 다중 가용 영역 같은 대비를 말합니다. 다음으로 트래픽이 열 배가 되면 어디가 먼저 한계에 닿는지, 즉 병목을 찾아 캐시, 읽기 복제본, 샤딩, 비동기 처리 같은 대응을 제시합니다.

트레이드오프는 무엇을 얻고 무엇을 포기했는지를 짝으로 말합니다. 예를 들어 좋아요 수를 최종 일관성으로 두어 쓰기 성능과 가용성을 얻는 대신 잠깐의 불일치를 받아들였다거나, 초기 규모에서는 운영 단순함을 위해 샤딩하지 않고 필요해지면 도입한다고 설명합니다. 그리고 그 판단이 맞는지 확인할 지표와 알림, 예를 들어 지연 시간의 높은 백분위수와 오류율 같은 SLO를 함께 제시합니다.`,
      keywords: [
        '단일 장애 지점 찾기',
        '복제·장애 조치·다중 AZ',
        '10배 트래픽의 병목',
        '캐시·복제본·샤딩·비동기',
        '얻은 것과 포기한 것 짝으로',
        '지표·SLO로 검증',
      ],
      sources: [SRE_SLO, SRE_MONITORING],
    },
  ],
};
