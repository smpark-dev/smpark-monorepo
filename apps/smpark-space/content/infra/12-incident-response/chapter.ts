import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

export const incidentResponse: Chapter = {
  slug: 'incident-response',
  order: 12,
  title: '장애가 났을 때 — 불부터 끄는 소방대',
  summary: '처음 5분, 완화와 해결, 롤백이 안 되는 때, 역할 나누기, RTO와 RPO, 포스트모템',
  importance: 'frequent',
  goals: [
    '장애 알림을 받고 처음 5분에 무엇을 볼지 말할 수 있습니다.',
    '완화와 해결을 나누고 완화 방법을 고를 수 있습니다.',
    '내 장애 경험을 1분 안에 순서대로 말할 수 있습니다.',
  ],
  minutes: 14,
  prerequisites: '6장(무중단 배포), 7장(모니터링)',
  Note,
  deep: {
    summary:
      '본문의 결제 장애를 그대로 일으켜 보고, 서버를 늘리는 것이 왜 부채질인지와 되살리는 시간을 쟀습니다.',
    minutes: 6,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'incident-first-steps',
      level: 'basic',
      frequent: true,
      question: '서비스 장애 알림을 받으면 무엇부터 하나요?',
      answer: `먼저 영향 범위를 봅니다. 어떤 기능이 얼마나 실패하는지 지표로 확인합니다. 이어서 최근에 바뀐 것, 곧 배포와 설정과 트래픽을 보고 문제가 시작된 시각과 겹치는지 견줍니다.

배포와 겹치고 되돌릴 수 있으면 원인을 다 알기 전에 롤백합니다. 동시에 지금 아는 만큼 팀에 알리고, 다음 소식을 언제 줄지 말합니다.

멈춘 것을 확인한 뒤에 로그와 덤프로 원인을 찾습니다. 재시작하면 사라지는 기록은 먼저 남겨 둡니다.`,
      keywords: ['영향 범위', '최근 변경', '롤백 먼저', '아는 만큼 공유', '기록 보존'],
      followUps: ['mitigate-vs-resolve'],
      sources: [
        { title: 'Google SRE — 장애 관리', url: 'https://sre.google/sre-book/managing-incidents/' },
      ],
    },
    {
      id: 'mitigate-vs-resolve',
      level: 'practical',
      frequent: true,
      question: '완화와 해결은 어떻게 다른가요?',
      answer: `완화는 사용자의 피해를 멈추는 것이고, 해결은 원인을 없애는 것입니다. 롤백, 기능 끄기, 트래픽 줄이기, 다른 지역으로 돌리기가 완화입니다.

원인을 찾아 고치고 배포하는 데는 시간이 걸리므로 완화를 먼저 합니다. 완화는 원인을 정확히 몰라도 할 수 있습니다.

다만 재시작처럼 증상을 숨기는 완화는 다시 터질 수 있습니다. 근거를 남겨 두고 해결까지 이어 가야 합니다.`,
      keywords: [
        '피해 멈추기',
        '원인 제거',
        '롤백, 플래그, 부하 덜기',
        '원인을 몰라도 가능',
        '숨은 원인',
      ],
      sources: [
        {
          title: 'Google SRE — 효과적인 문제 해결',
          url: 'https://sre.google/sre-book/effective-troubleshooting/',
        },
      ],
    },
    {
      id: 'rollback-fails',
      level: 'practical',
      frequent: true,
      question: '롤백으로 해결되지 않는 장애는 어떤 것이 있나요?',
      answer: `DB 구조를 옛 코드와 맞지 않게 바꾼 경우, 이미 잘못된 데이터가 쌓인 경우, 메일이나 결제처럼 밖으로 나간 경우, 앱처럼 사용자 기기에 배포된 경우입니다. 원인이 우리 배포가 아닌 외부 장애나 트래픽 급증일 때도 그렇습니다.

그래서 스키마는 새것을 더하고 옮긴 뒤 옛것을 지우는 순서로 나눠 바꿔, 언제든 코드를 한 단계 되돌릴 수 있게 합니다. 위험한 기능은 플래그로 서버에서 끌 수 있게 둡니다.

되돌릴 수 없으면 작은 수정으로 앞으로 고쳐 나가고, 잘못된 데이터는 범위를 먼저 정한 뒤 바로잡습니다.`,
      keywords: ['스키마 변경', '쌓인 데이터', '외부로 나간 것', '확장 후 축소', '기능 플래그'],
      sources: [
        { title: 'Google SRE — 데이터 무결성', url: 'https://sre.google/sre-book/data-integrity/' },
      ],
    },
    {
      id: 'rto-rpo',
      level: 'basic',
      frequent: true,
      question: 'RTO와 RPO의 차이는 무엇인가요?',
      answer: `RTO는 장애가 난 뒤 얼마 안에 서비스를 다시 켤지에 대한 목표 시간이고, RPO는 데이터를 얼마 치까지 잃어도 되는지에 대한 목표입니다.

하루 한 번 백업하면 RPO는 최대 24시간입니다. 이것을 분 단위로 줄이려면 변경 기록을 계속 보관해 시점 복구를 하거나 복제본을 둡니다. RTO를 줄이려면 대기 서버와 자동 전환이 필요합니다.

짧을수록 비용이 커지므로 서비스마다 멈췄을 때의 손실에 맞춰 정하고, 실제 복구 훈련으로 지킬 수 있는지 확인합니다.`,
      keywords: ['회복 시간', '데이터 손실 범위', '백업 간격', '대기 서버', '복구 훈련'],
      sources: [
        {
          title: 'AWS — 재해 복구 목표',
          url: 'https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/disaster-recovery-dr-objectives.html',
        },
      ],
    },
    {
      id: 'tell-incident',
      level: 'practical',
      frequent: true,
      question: '겪었던 장애와 대응 과정을 말해 주세요.',
      answer: `어떻게 알았는지, 영향이 얼마였는지, 무엇으로 먼저 멈췄는지, 원인을 어떻게 찾았는지, 다시 나지 않게 무엇을 바꿨는지를 순서대로 말합니다.

예를 들면 배포 5분 뒤 오류 알림을 받고 시각이 겹쳐 먼저 롤백해 7분 만에 멈췄습니다. 이후 외부 호출 동안 DB 커넥션을 쥐고 있던 것이 원인임을 확인해 트랜잭션 밖으로 옮기고, 커넥션 대기 시간에 알림을 걸었습니다.

내 실수였다면 숨기지 않고, 같은 실수를 해도 사고가 되지 않게 무엇을 바꿨는지를 강조합니다. 겪어 보지 않았다면 그렇게 말하고 이 순서로 하겠다고 답합니다.`,
      keywords: ['감지', '영향', '완화', '원인과 근거', '재발 방지'],
      followUps: ['good-action-items'],
      sources: [
        {
          title: 'Google SRE — 포스트모템 문화',
          url: 'https://sre.google/sre-book/postmortem-culture/',
        },
      ],
    },
    {
      id: 'good-action-items',
      level: 'advanced',
      question: '포스트모템의 할 일은 어떻게 정해야 하나요?',
      answer: `사람의 주의가 아니라 구조를 바꾸는 것으로 정합니다. 더 조심하겠다는 항목 대신, 같은 실수를 해도 막히거나 빨리 드러나게 하는 일을 적습니다. 배포를 일부 사용자부터 열기, 자동 롤백, 빠진 알림 추가가 예입니다.

시간 순서에서 감지까지, 판단까지, 회복까지 걸린 시간을 나눠 보면 어디를 줄일지 보입니다.

담당자와 기한을 정하고 보통의 업무처럼 추적합니다. 너무 많이 적으면 아무것도 끝나지 않으므로 효과가 큰 것 몇 개를 고릅니다.`,
      keywords: ['구조를 바꾸기', '감지, 판단, 회복 시간', '담당자와 기한', '몇 개만'],
      sources: [
        {
          title: 'Google SRE — 포스트모템 예시',
          url: 'https://sre.google/sre-book/example-postmortem/',
        },
      ],
    },
    {
      id: 'scale-in-incident',
      level: 'advanced',
      question: '트래픽이 몰려 느려졌을 때 서버를 늘리면 해결되나요?',
      answer: `막힌 곳이 웹 서버라면 도움이 됩니다. 그러나 DB나 외부 API가 막혔다면 서버를 늘릴수록 그쪽으로 가는 연결과 요청이 늘어 더 나빠질 수 있습니다.

그래서 CPU, 커넥션 풀 대기, DB 부하, 외부 응답 시간을 보고 막힌 곳을 먼저 정합니다. DB가 막혔다면 무거운 쿼리를 끊고, 캐시를 쓰고, 덜 중요한 기능을 끄거나 요청을 거절해 핵심을 살립니다.

클라이언트의 재시도가 부하를 키우기도 합니다. 간격을 늘리고 무작위로 흩어 다시 보내게 합니다.`,
      keywords: ['막힌 곳 먼저', 'DB 커넥션', '부하 덜어 내기', '재시도 폭풍', '지수 백오프'],
      sources: [
        {
          title: 'Google SRE — 과부하 다루기',
          url: 'https://sre.google/sre-book/handling-overload/',
        },
      ],
    },
  ],
};
