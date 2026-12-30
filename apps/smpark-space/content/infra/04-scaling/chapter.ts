import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const K8S_HPA = {
  title: 'Kubernetes — Horizontal Pod Autoscaler',
  url: 'https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/',
};
const AWS_ASG = {
  title: 'AWS — EC2 Auto Scaling이란',
  url: 'https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html',
};
const TWELVE_PROC = {
  title: '12 Factor App — 프로세스(무상태)',
  url: 'https://12factor.net/ko/processes',
};

export const scaling: Chapter = {
  slug: 'scaling',
  order: 4,
  title: '확장(스케일 업·아웃) — 줄이 길어진 마트 계산대',
  summary: '한 대를 키울까 여러 대로 늘릴까, 자동으로 늘리고 줄이기, 그리고 DB라는 마지막 병목',
  importance: 'core',
  goals: [
    '스케일 업과 스케일 아웃의 차이와 장단점을 말할 수 있습니다.',
    '서버를 여러 대로 늘리려면 코드에서 무엇을 바꿔야 하는지 설명할 수 있습니다.',
    '오토스케일링의 규칙과 한계, DB 병목을 줄이는 순서를 말할 수 있습니다.',
  ],
  minutes: 18,
  prerequisites: '네트워크 5장(세션)·9장(로드밸런서)을 읽으면 더 쉽습니다',
  Note,
  deep: {
    summary:
      '손님을 늘려 가며 줄이 갑자기 길어지는 순간을 재고, 서버를 늘리면 어디가 막히는지 봅니다.',
    minutes: 13,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'up-vs-out',
      level: 'basic',
      frequent: true,
      must: true,
      question: '스케일 업과 스케일 아웃은 어떻게 다른가요?',
      answer: `스케일 업(수직 확장)은 서버 한 대의 CPU·메모리 같은 사양을 높이는 것입니다. 코드 변경 없이 빠르게 할 수 있지만 하드웨어 한계가 있고, 사양이 오를수록 비용이 가파르게 늘며, 그 한 대가 단일 장애점이 됩니다.

스케일 아웃(수평 확장)은 같은 서버를 여러 대로 늘리고 로드밸런서로 나눠 처리하는 것입니다. 이론상 거의 무한히 늘릴 수 있고 한 대가 죽어도 서비스가 유지되지만, 서버가 상태를 갖지 않게(무상태) 설계해야 하고 분산 환경의 복잡도가 생깁니다. 웹·API 서버는 보통 스케일 아웃, DB처럼 나누기 어려운 것은 먼저 스케일 업을 고려합니다.`,
      keywords: [
        '업 = 한 대 사양 증가',
        '쉽지만 한계·비용·단일 장애점',
        '아웃 = 여러 대 + 로드밸런서',
        '무상태 설계 필요',
        '장애 내성',
      ],
      followUps: ['stateless-server', 'autoscaling-rules'],
      sources: [TWELVE_PROC],
    },
    {
      id: 'stateless-server',
      level: 'basic',
      frequent: true,
      question: '서버를 여러 대로 늘리려면(무상태로 만들려면) 무엇을 바꿔야 하나요?',
      answer: `다음 요청이 어느 서버로 갈지 모르므로, 특정 서버의 메모리나 디스크에만 있는 상태를 없애야 합니다.

로그인 세션은 Redis 같은 공유 저장소에 두거나 토큰 방식으로 바꾸고, 업로드 파일은 서버 디스크 대신 S3 같은 객체 저장소에 저장합니다. 서버별 메모리 캐시는 공유 캐시로 옮기거나 달라도 괜찮은 데이터에만 쓰고, 정해진 시각에 도는 배치 작업은 여러 서버에서 중복 실행되지 않도록 한곳에서 관리합니다. 웹소켓처럼 연결이 서버에 붙는 기능은 Pub/Sub으로 서버 간 메시지를 중계합니다.`,
      keywords: [
        '서버 로컬 상태 제거',
        '세션 → Redis·토큰',
        '파일 → 객체 저장소',
        '캐시 → 공유 캐시',
        '크론 중복 방지',
        '웹소켓 → Pub/Sub',
      ],
      sources: [TWELVE_PROC],
    },
    {
      id: 'autoscaling-rules',
      level: 'basic',
      question: '오토스케일링은 어떻게 설정하나요?',
      answer: `기준 지표(평균 CPU 사용률, 서버당 요청 수, 큐 길이 등)와 목표값을 정하고, 최소·최대 인스턴스 수를 둡니다. 최소는 장애 대비로 2대 이상, 최대는 비용 상한 역할을 합니다.

지표가 목표를 넘으면 늘리고 내려가면 줄이되, 너무 자주 오락가락하지 않도록 늘리거나 줄인 뒤 일정 시간 다시 조정하지 않는 쿨다운을 둡니다. 새 인스턴스가 준비되기까지 시간이 걸리므로, 헬스 체크로 준비된 뒤에 트래픽을 받게 하고, 이벤트처럼 예측 가능한 몰림은 예약 확장으로 미리 늘려 둡니다.`,
      keywords: [
        '지표와 목표값',
        '최소(장애 대비)·최대(비용 상한)',
        '쿨다운',
        '준비 시간·헬스 체크',
        '예약 확장',
      ],
      sources: [K8S_HPA, AWS_ASG],
    },
    {
      id: 'db-bottleneck',
      level: 'practical',
      frequent: true,
      question: '앱 서버를 늘렸더니 DB가 병목이 됐습니다. 어떻게 하나요?',
      answer: `먼저 느린 쿼리와 인덱스를 점검해 같은 일을 덜 비싸게 하도록 합니다. 그다음 자주 읽는 결과를 Redis 같은 캐시에 두어 DB까지 가는 요청 자체를 줄입니다.

읽기가 많다면 읽기 복제본을 두고 조회를 그쪽으로 보내고 쓰기만 원본으로 보냅니다(복제 지연은 감안). 앱 서버가 늘면서 연결 수가 폭증하지 않도록 연결 풀과 풀 크기를 관리하고, 메일 발송처럼 즉시 안 해도 되는 작업은 큐로 넘겨 비동기로 처리합니다. 그래도 쓰기나 데이터 양이 한 DB의 한계를 넘으면 샤딩으로 데이터를 나누는데, 복잡도가 가장 크므로 마지막에 고려합니다.`,
      keywords: [
        '쿼리·인덱스 개선',
        '캐시',
        '읽기 복제본(복제 지연)',
        '연결 풀',
        '비동기 큐',
        '샤딩은 마지막',
      ],
      sources: [K8S_HPA],
    },
    {
      id: 'traffic-10x',
      level: 'practical',
      question: '트래픽이 갑자기 10배로 늘면 어떻게 대응하겠나요?',
      answer: `먼저 모니터링으로 어디가 병목인지 확인합니다. CPU, DB, 외부 API, 네트워크 중 어디가 먼저 막히는지에 따라 대응이 다르기 때문입니다.

당장은 오토스케일링 최대치를 올리고 CDN과 캐시로 정적 리소스와 반복 조회를 앞단에서 처리해 원본 부담을 줄입니다. 전체가 무너지지 않도록 요청 제한으로 일부를 429로 거절하고, 무거운 기능은 기능 플래그로 잠시 끕니다. 상황이 안정되면 병목에 맞춰 DB 읽기 복제본·쿼리 개선, 무거운 작업의 비동기화 같은 근본 대책을 세우고, 예측 가능한 몰림이라면 다음부터 미리 확장해 둡니다.`,
      keywords: [
        '병목부터 확인(모니터링)',
        '오토스케일링 상향·CDN·캐시',
        '요청 제한·기능 끄기로 전체 보호',
        '근본 대책(DB·비동기)',
        '예측 가능하면 사전 확장',
      ],
      sources: [AWS_ASG],
    },
    {
      id: 'scale-metrics',
      level: 'advanced',
      question: '오토스케일링 기준으로 CPU만 보면 어떤 문제가 있나요?',
      answer: `CPU는 측정하기 쉽지만 모든 병목을 반영하지 않습니다. 외부 API나 DB를 기다리는 I/O 위주 서버는 요청이 밀려도 CPU가 낮게 나와 늘어나지 않을 수 있고, 반대로 일시적인 CPU 튐에 불필요하게 늘어나기도 합니다.

그래서 서비스 특성에 맞춰 서버당 동시 요청 수나 초당 요청 수, 응답 지연, 큐에 쌓인 작업 수 같은 지표를 함께 씁니다. 큐 작업자라면 큐 길이가 가장 직접적인 기준입니다. 또 늘린 서버가 DB 연결 한도를 넘기지 않도록 최대치를 하위 자원의 한계와 맞춰야 합니다.`,
      keywords: [
        'CPU는 I/O 병목을 못 봄',
        '일시적 튐에 과반응',
        '요청 수·지연·큐 길이 지표',
        '작업자는 큐 길이 기준',
        '최대치는 하위 자원 한계와 맞추기',
      ],
      sources: [K8S_HPA],
    },
  ],
};
