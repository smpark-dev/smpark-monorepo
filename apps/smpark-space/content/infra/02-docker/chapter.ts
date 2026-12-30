import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const DOCKER_OVERVIEW = {
  title: 'Docker — 개요',
  url: 'https://docs.docker.com/get-started/docker-overview/',
};
const DOCKER_LAYERS = {
  title: 'Docker — 이미지 레이어 이해하기',
  url: 'https://docs.docker.com/get-started/docker-concepts/building-images/understanding-image-layers/',
};
const DOCKER_BEST = {
  title: 'Docker — 빌드 모범 사례',
  url: 'https://docs.docker.com/build/building/best-practices/',
};

export const docker: Chapter = {
  slug: 'docker',
  order: 2,
  title: '컨테이너와 Docker — 똑같이 찍어 내는 푸드트럭',
  summary: '실행 환경까지 통째로 담아 어디서나 똑같이 돌게 하는 방법',
  importance: 'core',
  goals: [
    '컨테이너를 왜 쓰는지, 가상 머신과 무엇이 다른지 설명할 수 있습니다.',
    '이미지와 컨테이너, 레이어와 볼륨이 각각 무엇인지 말할 수 있습니다.',
    'Dockerfile을 빠르게 빌드되고 작게 만드는 방법을 말할 수 있습니다.',
  ],
  minutes: 20,
  Note,
  deep: {
    summary:
      '컨테이너를 밖에서 들여다보고, 지운 비밀을 이미지에서 꺼내고, 멈추는 데 10초 걸리는 까닭을 찾습니다.',
    minutes: 14,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'why-docker',
      level: 'basic',
      frequent: true,
      must: true,
      question: 'Docker(컨테이너)를 왜 쓰나요?',
      answer: `애플리케이션과 그 실행에 필요한 런타임·라이브러리·설정을 이미지 하나에 묶어, 개발자 노트북·CI·스테이징·운영 어디서나 같은 환경으로 실행하기 위해서입니다. "내 컴퓨터에서는 되는데"라는 환경 차이 문제가 사라집니다.

또 이미지 단위로 배포하므로 새 버전으로 바꿔 끼우거나 이전 이미지로 되돌리기가 쉽고, 한 서버에서 여러 앱을 서로 다른 버전 충돌 없이 격리해 돌릴 수 있습니다. 가상 머신보다 가볍고 빨리 떠서 서버 자원을 효율적으로 쓰고, 오토스케일링 같은 빠른 확장에도 유리합니다.`,
      keywords: [
        '실행 환경까지 패키징',
        '환경 차이 제거',
        '이미지 단위 배포·롤백',
        '앱 간 격리',
        '가볍고 빠름',
      ],
      followUps: ['container-vs-vm', 'image-vs-container'],
      sources: [DOCKER_OVERVIEW],
    },
    {
      id: 'container-vs-vm',
      level: 'basic',
      frequent: true,
      must: true,
      question: '컨테이너와 가상 머신은 어떻게 다른가요?',
      answer: `가상 머신은 하이퍼바이저 위에서 게스트 운영체제 전체를 띄우므로 커널까지 독립적이라 격리가 강하지만, 이미지가 수 GB이고 부팅에 시간이 걸립니다.

컨테이너는 호스트 운영체제의 커널을 함께 쓰고, 리눅스의 네임스페이스(보이는 범위 분리)와 cgroup(자원 사용량 제한)으로 프로세스를 격리합니다. 그래서 수십~수백 MB로 가볍고 1초 안팎에 시작하지만, 커널을 공유하는 만큼 격리 강도는 VM보다 약합니다. 실무에서는 VM 위에서 컨테이너를 여러 개 띄우는 식으로 함께 씁니다.`,
      keywords: [
        'VM = 게스트 OS 전체, 하이퍼바이저',
        '컨테이너 = 커널 공유',
        '네임스페이스·cgroup',
        '가볍고 빠름 vs 강한 격리',
        'VM 위 컨테이너',
      ],
      followUps: ['image-vs-container', 'namespace-cgroup'],
      sources: [DOCKER_OVERVIEW],
    },
    {
      id: 'image-vs-container',
      level: 'basic',
      question: '이미지와 컨테이너는 어떻게 다른가요?',
      answer: `이미지는 Dockerfile로 만든 읽기 전용 템플릿으로, 파일 시스템 레이어들과 실행 설정을 담고 있습니다. 컨테이너는 그 이미지를 바탕으로 실행 중인 인스턴스로, 이미지 위에 쓰기 가능한 얇은 레이어를 하나 얹어 동작합니다.

이미지 하나로 같은 컨테이너를 여러 개 만들 수 있고, 컨테이너 안에서 생긴 변경은 이미지에 반영되지 않으며 컨테이너를 지우면 사라집니다. 그래서 남겨야 하는 데이터는 볼륨에 두고, 설정은 환경 변수로 넣습니다.`,
      keywords: [
        '이미지 = 읽기 전용 템플릿',
        '컨테이너 = 실행 인스턴스',
        '쓰기 가능한 레이어',
        '삭제 시 변경 소멸 → 볼륨',
      ],
      sources: [
        DOCKER_OVERVIEW,
        { title: 'Docker — 볼륨', url: 'https://docs.docker.com/engine/storage/volumes/' },
      ],
    },
    {
      id: 'layer-cache',
      level: 'practical',
      frequent: true,
      question:
        'Docker 이미지 레이어와 빌드 캐시는 어떻게 동작하나요? Dockerfile은 어떻게 작성해야 하나요?',
      answer: `Dockerfile의 명령 하나하나가 레이어가 되고, 이미지는 레이어를 쌓은 것입니다. 빌드할 때 Docker는 위에서부터 각 명령과 그 입력이 이전과 같으면 캐시된 레이어를 재사용하고, 처음 달라진 지점부터 아래를 다시 만듭니다.

그래서 자주 바뀌지 않는 것을 위에, 자주 바뀌는 것을 아래에 둡니다. 예를 들어 package.json과 lock 파일만 먼저 복사해 의존성을 설치하고, 그다음에 소스를 복사하면 소스만 고쳤을 때 의존성 설치 레이어가 재사용되어 빌드가 빨라집니다. 레이어는 여러 이미지가 공유해 저장 공간과 내려받는 시간도 줄입니다.`,
      keywords: [
        '명령 = 레이어',
        '같으면 캐시 재사용',
        '처음 달라진 곳부터 재빌드',
        '의존성 설치를 소스 복사보다 먼저',
        '레이어 공유',
      ],
      followUps: ['image-size'],
      sources: [DOCKER_LAYERS],
    },
    {
      id: 'image-size',
      level: 'practical',
      question: 'Docker 이미지를 작고 안전하게 만드는 방법은?',
      answer: `alpine이나 slim 같은 작은 기본 이미지를 쓰고, 멀티 스테이지 빌드로 빌드 도구와 소스·개발 의존성은 빌드 단계에만 두고 최종 이미지에는 실행에 필요한 결과물만 복사합니다. .dockerignore로 node_modules, .git, .env 같은 파일을 빌드 컨텍스트에서 제외합니다.

보안 면에서는 root가 아닌 사용자로 실행하고, 비밀값을 이미지에 넣지 않고 실행 시 환경 변수나 비밀 관리 도구로 주입하며, 기본 이미지를 주기적으로 갱신하고 이미지 취약점 검사를 돌립니다. 작은 이미지는 내려받기와 시작이 빠르고 공격면도 줄어듭니다.`,
      keywords: [
        'alpine·slim',
        '멀티 스테이지 빌드',
        '.dockerignore',
        'root가 아닌 사용자',
        '비밀값은 실행 시 주입',
        '취약점 검사',
      ],
      sources: [
        {
          title: 'Docker — 멀티 스테이지 빌드',
          url: 'https://docs.docker.com/build/building/multi-stage/',
        },
        DOCKER_BEST,
      ],
    },
    {
      id: 'namespace-cgroup',
      level: 'advanced',
      question: '컨테이너 격리는 리눅스에서 어떻게 구현되나요? (네임스페이스와 cgroup)',
      answer: `컨테이너는 특별한 가상 하드웨어가 아니라, 리눅스 커널 기능으로 격리된 평범한 프로세스입니다.

네임스페이스는 프로세스가 볼 수 있는 범위를 나눕니다. PID 네임스페이스로 자기 프로세스만 보이고, 네트워크 네임스페이스로 자기만의 네트워크 장치와 IP를, 마운트 네임스페이스로 자기 파일 시스템을 가집니다. cgroup은 CPU, 메모리, I/O 같은 자원 사용량을 제한하고 측정합니다. 여기에 이미지의 레이어를 합쳐 보여 주는 유니온 파일 시스템(overlayfs)이 더해져 컨테이너가 됩니다. 커널을 공유하므로 커널 취약점이 생기면 격리가 깨질 수 있어, 민감한 환경에서는 VM이나 gVisor 같은 추가 격리를 씁니다.`,
      keywords: [
        '컨테이너 = 격리된 프로세스',
        '네임스페이스(PID·네트워크·마운트)',
        'cgroup(자원 제한)',
        'overlayfs',
        '커널 공유의 한계',
      ],
      sources: [
        DOCKER_OVERVIEW,
        { title: 'Open Container Initiative', url: 'https://opencontainers.org/' },
      ],
    },
    {
      id: 'docker-on-mac',
      level: 'practical',
      frequent: true,
      question:
        '맥이나 윈도우에서는 리눅스 컨테이너가 어떻게 도나요? 맥에서 만든 이미지가 서버에서 안 뜨면 무엇을 의심하나요?',
      answer: `컨테이너는 호스트의 리눅스 커널을 함께 쓰는데 맥과 윈도우에는 그 커널이 없습니다. 그래서 Docker Desktop이 작은 리눅스 가상 머신을 띄우고 그 안에서 컨테이너를 돌립니다.

서버에서 exec format error가 난다면 CPU 종류를 의심합니다. 애플 실리콘 맥은 arm64이고 서버는 amd64인 경우가 많습니다.

docker buildx build에 --platform linux/amd64를 주어 서버에 맞게 만들거나, 두 종류를 함께 담은 이미지를 올립니다. 근본적으로는 서버와 같은 환경의 CI에서 이미지를 만들게 합니다.`,
      keywords: [
        '리눅스 가상 머신',
        '커널 공유',
        'arm64와 amd64',
        'exec format error',
        '--platform',
      ],
      sources: [
        {
          title: 'Docker — Multi-platform builds',
          url: 'https://docs.docker.com/build/building/multi-platform/',
        },
      ],
    },
  ],
};
