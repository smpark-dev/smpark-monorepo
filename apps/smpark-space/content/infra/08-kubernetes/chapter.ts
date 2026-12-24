import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const K8S_OVERVIEW = {
  title: '쿠버네티스 — 개요',
  url: 'https://kubernetes.io/ko/docs/concepts/overview/',
};
const K8S_PODS = {
  title: 'Kubernetes — Pods',
  url: 'https://kubernetes.io/docs/concepts/workloads/pods/',
};
const K8S_SERVICE = {
  title: 'Kubernetes — Service',
  url: 'https://kubernetes.io/docs/concepts/services-networking/service/',
};

export const kubernetes: Chapter = {
  slug: 'kubernetes',
  order: 8,
  title: '쿠버네티스 기초 — 아파트 관리사무소',
  summary: '컨테이너가 많아질 때 배치·복구·확장을 맡기는 법, 파드·서비스·인그레스',
  importance: 'frequent',
  goals: [
    '쿠버네티스가 무엇을 해결하는 도구인지 설명할 수 있습니다.',
    '파드, 디플로이먼트, 서비스, 인그레스가 각각 무엇인지 말할 수 있습니다.',
    'Docker Compose와 비교해 언제 쿠버네티스를 쓰는지 말할 수 있습니다.',
  ],
  minutes: 17,
  prerequisites: '2장(Docker)과 6장(무중단 배포)을 읽으면 더 쉽습니다',
  Note,
  deep: {
    summary:
      '쿠버네티스의 두뇌를 진짜로 띄워, 파드를 지우고 서버를 죽이며 관리사무소가 무엇을 하는지 지켜봤습니다.',
    minutes: 7,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'why-k8s',
      level: 'basic',
      frequent: true,
      question: '쿠버네티스는 왜 쓰나요?',
      answer: `여러 서버에 걸쳐 많은 컨테이너를 운영할 때 사람이 하던 일을 자동화하기 위해서입니다. 자원 여유를 보고 컨테이너를 배치하고(스케줄링), 죽은 컨테이너나 서버를 감지해 다시 띄우며(자가 치유), 롤링 업데이트와 롤백, 오토스케일링, 서비스 발견과 로드밸런싱을 기본 기능으로 제공합니다.

또 원하는 상태를 선언형 설정 파일로 관리하므로, 환경을 코드처럼 버전 관리하고 같은 설정을 여러 환경에 반복 적용할 수 있습니다. 대신 배우고 운영하는 비용이 커서, 작은 서비스에는 과할 수 있습니다.`,
      keywords: [
        '컨테이너 오케스트레이션',
        '스케줄링·자가 치유',
        '롤링 업데이트·오토스케일링',
        '서비스 발견·로드밸런싱',
        '선언형 설정',
        '운영 비용',
      ],
      followUps: ['pod-vs-container', 'compose-vs-k8s'],
      sources: [K8S_OVERVIEW],
    },
    {
      id: 'pod-vs-container',
      level: 'basic',
      question: '파드와 컨테이너는 어떻게 다른가요?',
      answer: `컨테이너는 이미지를 실행한 하나의 격리된 프로세스이고, 파드는 쿠버네티스가 배치하고 관리하는 최소 단위로 하나 이상의 컨테이너를 감쌉니다. 한 파드 안의 컨테이너들은 같은 네트워크(IP·포트 공간)와 볼륨을 공유하고 항상 같은 노드에 함께 뜹니다.

보통은 파드 하나에 앱 컨테이너 하나를 두고, 로그 수집처럼 앱을 옆에서 돕는 컨테이너(사이드카)가 있을 때 여러 개를 둡니다. 파드는 언제든 사라지고 새로 만들어지며 그때마다 IP가 바뀌므로, 직접 주소로 부르지 않고 서비스를 통해 접근합니다.`,
      keywords: [
        '파드 = 최소 배치 단위',
        '하나 이상의 컨테이너',
        '네트워크·볼륨 공유',
        '사이드카',
        '파드는 일시적, 서비스로 접근',
      ],
      sources: [K8S_PODS],
    },
    {
      id: 'k8s-objects',
      level: 'basic',
      question: '디플로이먼트, 서비스, 인그레스는 각각 무엇을 하나요?',
      answer: `디플로이먼트는 특정 파드를 몇 개 유지할지와 어떤 이미지 버전을 쓸지 선언하고, 그 개수를 지키며 버전을 바꿀 때 롤링 업데이트와 롤백을 맡습니다.

서비스는 바뀌는 파드들 앞에 고정된 이름과 가상 IP를 붙여, 다른 애플리케이션이 파드 주소를 몰라도 서비스 이름으로 접근하게 하고 요청을 살아 있는 파드들에 나눠 줍니다.

인그레스는 클러스터 바깥에서 들어오는 HTTP·HTTPS 요청을 도메인과 경로 규칙에 따라 서비스로 보내는 입구로, 리버스 프록시와 TLS 처리 역할을 합니다.`,
      keywords: [
        '디플로이먼트 = 개수·버전 관리, 롤링 업데이트',
        '서비스 = 고정 이름·IP, 로드밸런싱',
        '인그레스 = 외부 HTTP 라우팅·TLS',
      ],
      sources: [
        K8S_SERVICE,
        {
          title: 'Kubernetes — Ingress',
          url: 'https://kubernetes.io/docs/concepts/services-networking/ingress/',
        },
      ],
    },
    {
      id: 'compose-vs-k8s',
      level: 'practical',
      question: 'Docker Compose와 쿠버네티스는 어떻게 다르고, 언제 무엇을 쓰나요?',
      answer: `Docker Compose는 서버 한 대에서 여러 컨테이너를 파일 하나로 정의해 함께 띄우는 도구입니다. 단순하고 배우기 쉬워 개발 환경이나 작은 서비스에 잘 맞지만, 여러 서버에 걸친 배치나 서버 장애 시 다른 서버로 옮기기, 오토스케일링 같은 기능은 없습니다.

쿠버네티스는 여러 서버로 이루어진 클러스터 전체에서 컨테이너를 배치·복구·확장·배포하는 플랫폼입니다. 서비스가 많고 트래픽 변동이 크며 무중단 배포와 장애 복구가 중요할 때 맞지만 학습과 운영 비용이 큽니다. 그래서 작은 서비스는 Compose나 관리형 컨테이너 서비스로 시작하고, 규모가 커지면 관리형 쿠버네티스로 옮기는 경우가 많습니다.`,
      keywords: [
        'Compose = 서버 한 대, 단순',
        '쿠버네티스 = 클러스터, 복구·확장·배포',
        '규모·복잡도에 따라 선택',
        '관리형 서비스 활용',
      ],
      sources: [K8S_OVERVIEW, { title: 'Docker Compose', url: 'https://docs.docker.com/compose/' }],
    },
    {
      id: 'k8s-config',
      level: 'practical',
      question: '쿠버네티스에서 설정값과 비밀값은 어떻게 넣나요?',
      answer: `이미지에 넣지 않고 ConfigMap과 Secret이라는 별도 객체로 관리해, 파드에 환경 변수나 파일로 주입합니다. 그래서 같은 이미지를 환경마다 다른 설정으로 띄울 수 있습니다.

다만 Secret은 기본적으로 base64로 인코딩만 될 뿐 그 자체로 암호화되지는 않으므로, etcd 저장 시 암호화를 켜고, 접근 권한(RBAC)을 최소로 두며, 민감도가 높으면 클라우드 비밀 관리 서비스나 외부 비밀 저장소와 연동합니다. 설정 파일을 Git으로 관리할 때 Secret 값을 평문으로 커밋하지 않는 것도 중요합니다.`,
      keywords: [
        'ConfigMap·Secret',
        '환경 변수·파일로 주입',
        'Secret은 base64일 뿐',
        'etcd 암호화·RBAC',
        '외부 비밀 저장소',
        '평문 커밋 금지',
      ],
      sources: [
        {
          title: 'Kubernetes — ConfigMaps',
          url: 'https://kubernetes.io/docs/concepts/configuration/configmap/',
        },
      ],
    },
    {
      id: 'k8s-architecture',
      level: 'advanced',
      question: '쿠버네티스는 내부적으로 어떻게 동작하나요? (컨트롤 플레인과 조정 루프)',
      answer: `클러스터는 컨트롤 플레인과 워커 노드로 나뉩니다. 컨트롤 플레인의 API 서버는 모든 요청의 입구이고, etcd는 원하는 상태와 현재 상태를 저장하며, 스케줄러는 새 파드를 어느 노드에 둘지 정하고, 컨트롤러들은 각자 맡은 객체의 현재 상태를 원하는 상태와 비교해 차이를 메웁니다.

각 노드의 kubelet은 배정된 파드의 컨테이너를 실제로 띄우고 상태를 보고하며, kube-proxy 등이 서비스 네트워킹을 처리합니다. 이 "관찰 → 비교 → 조정"을 끝없이 반복하는 조정 루프 덕분에, 파드가 죽거나 노드가 사라져도 시스템이 원하는 상태로 스스로 돌아갑니다.`,
      keywords: [
        'API 서버·etcd·스케줄러·컨트롤러',
        '노드의 kubelet·kube-proxy',
        '원하는 상태 vs 현재 상태',
        '조정 루프(관찰·비교·조정)',
      ],
      sources: [
        {
          title: 'Kubernetes — 클러스터 아키텍처',
          url: 'https://kubernetes.io/docs/concepts/architecture/',
        },
      ],
    },
    {
      id: 'workload-kinds',
      level: 'practical',
      frequent: true,
      question: 'Deployment와 StatefulSet은 어떻게 다른가요? 쿠버네티스에 DB를 올려도 되나요?',
      answer: `Deployment의 파드는 서로 바꿔도 되는 똑같은 것들입니다. 이름도 매번 바뀌고, 상태 없는 API 서버에 어울립니다.

StatefulSet의 파드는 db-0, db-1처럼 정해진 이름과 자기 디스크를 갖습니다. 다시 떠도 같은 이름으로 같은 디스크에 붙고, 차례대로 켜지고 꺼집니다. DB나 카프카처럼 누가 누구인지 중요한 것에 씁니다.

DB를 올릴 수는 있지만 백업, 복제, 장애 때 주 서버를 바꾸는 일까지 저절로 되지는 않습니다. 운영할 사람이 적다면 관리형 DB를 쓰고, 직접 올린다면 그 일을 맡아 주는 오퍼레이터를 씁니다.`,
      keywords: ['바꿔도 되는 파드', '고정 이름과 디스크', '순서대로 시작·종료', '관리형 DB'],
      sources: [
        {
          title: 'Kubernetes — StatefulSets',
          url: 'https://kubernetes.io/docs/concepts/workloads/controllers/statefulset/',
        },
      ],
    },
    {
      id: 'hpa-how',
      level: 'practical',
      question: 'HPA는 무엇을 보고 파드를 몇 개로 늘리나요?',
      answer: `지금 값과 목표 값의 비율로 정합니다. 필요한 수는 지금 파드 수에 지금 값을 곱하고 목표 값으로 나눠 올림한 것입니다. 파드 4개의 CPU가 90%이고 목표가 60%면 6개가 됩니다.

CPU 비율은 requests에 견준 값이라 requests를 적지 않으면 동작하지 않습니다.

CPU가 늘 알맞은 기준은 아닙니다. 큐를 처리하는 일꾼은 밀린 메시지 수가 더 정확합니다. 늘린 파드가 뜨는 데 시간이 걸리므로 최소 개수에 여유를 두고, DB 연결 수를 넘지 않게 최대 개수도 정합니다.`,
      keywords: ['현재 값 ÷ 목표 값', 'requests 기준 비율', '큐 길이 같은 지표', '최소·최대 개수'],
      sources: [
        {
          title: 'Kubernetes — Horizontal Pod Autoscaling',
          url: 'https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/',
        },
      ],
    },
  ],
};
