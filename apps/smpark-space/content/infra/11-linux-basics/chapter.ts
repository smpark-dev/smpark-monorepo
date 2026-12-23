import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const CHMOD = {
  title: 'Linux man — chmod(1)',
  url: 'https://man7.org/linux/man-pages/man1/chmod.1.html',
};
const SIGNAL = {
  title: 'Linux man — signal(7)',
  url: 'https://man7.org/linux/man-pages/man7/signal.7.html',
};
const JOURNAL = {
  title: 'Linux man — journalctl(1)',
  url: 'https://man7.org/linux/man-pages/man1/journalctl.1.html',
};
const SS = {
  title: 'Linux man — ss(8)',
  url: 'https://man7.org/linux/man-pages/man8/ss.8.html',
};
const LOAD = {
  title: 'Linux man — proc_loadavg(5)',
  url: 'https://man7.org/linux/man-pages/man5/proc_loadavg.5.html',
};
const PS = {
  title: 'Linux man — ps(1)',
  url: 'https://man7.org/linux/man-pages/man1/ps.1.html',
};
const DOCKERFILE = {
  title: 'Docker — Dockerfile reference',
  url: 'https://docs.docker.com/reference/dockerfile/',
};

export const linuxBasics: Chapter = {
  slug: 'linux-basics',
  order: 11,
  title: '리눅스 기초 — 밤에 전화를 받은 건물 관리인',
  summary: '권한 읽기, 무엇이 모자란지 가리는 명령, 로그와 파이프, SIGTERM과 SIGKILL, systemd',
  importance: 'frequent',
  goals: [
    'ls -l의 권한을 읽고 Permission denied의 까닭을 찾을 수 있습니다.',
    '서버가 느릴 때 무엇부터 볼지 순서대로 말할 수 있습니다.',
    '프로세스를 안전하게 끝내고 종료 코드의 뜻을 읽을 수 있습니다.',
  ],
  minutes: 16,
  prerequisites: '운영체제 1장(프로세스와 스레드), 2장(컨테이너와 Docker)',
  Note,
  deep: {
    summary:
      '지운 파일이 자리를 차지하는 것, 신호를 무시하는 1번, 노는데 붐비는 서버를 직접 만들어 봤습니다.',
    minutes: 6,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'file-permission',
      level: 'basic',
      frequent: true,
      question: '리눅스 파일 권한 750은 무슨 뜻인가요?',
      answer: `세 자리는 주인, 그룹, 나머지의 권한이고, 읽기 4, 쓰기 2, 실행 1을 더한 값입니다. 750이면 주인은 모두 할 수 있고, 그룹은 읽기와 실행만, 나머지는 아무것도 못 합니다. 폴더의 실행 권한은 그 안으로 지나갈 수 있다는 뜻입니다.

777은 누구나 고칠 수 있어, 뚫린 프로그램이 스크립트를 바꿔 넣을 수 있습니다. 필요한 사용자에게 소유권이나 그룹을 맞추는 것으로 풉니다.`,
      keywords: ['주인·그룹·나머지', '4·2·1', '폴더의 x는 통과', '777을 피함'],
      sources: [CHMOD],
    },
    {
      id: 'slow-server',
      level: 'practical',
      frequent: true,
      question: '서버가 느리다는 연락을 받았습니다. 무엇부터 보시겠어요?',
      answer: `언제부터인지, 그 무렵 배포나 설정을 바꿨는지 먼저 확인합니다. 그다음 uptime, free, df로 CPU, 메모리, 디스크 가운데 무엇이 모자란지 가리고, top으로 많이 쓰는 프로세스를 찾아 그 시각의 로그를 봅니다. 부하는 높은데 CPU가 놀면 디스크를 기다리는지 봅니다.

모두 한가하면 서버 밖을 의심합니다. DB의 느린 쿼리나 외부 API를 기다리는 것일 수 있습니다. 다시 띄우면 까닭이 사라지므로, 급해도 로그와 스레드 덤프를 먼저 남깁니다.`,
      keywords: [
        '언제부터, 무엇이 바뀌었나',
        'CPU·메모리·디스크',
        'top과 로그',
        '서버 밖의 원인',
        '재시작 전 기록',
      ],
      followUps: ['load-vs-cpu'],
      sources: [LOAD, PS, JOURNAL],
    },
    {
      id: 'term-vs-kill',
      level: 'basic',
      frequent: true,
      question: 'kill과 kill -9는 어떻게 다른가요?',
      answer: `kill은 SIGTERM을 보냅니다. 프로그램이 받아서 하던 요청을 마치고 연결을 닫은 뒤 끝낼 수 있습니다. kill -9는 SIGKILL로, 프로그램이 받거나 막을 수 없이 바로 끝나 정리할 기회가 없습니다.

그래서 SIGTERM을 먼저 보내고 기다렸다가 끝나지 않을 때만 SIGKILL을 씁니다. 도커와 쿠버네티스도 이 순서로 끝냅니다. 종료 코드 137은 128에 9를 더한 것으로 SIGKILL을 뜻하며, 컨테이너라면 메모리 한도를 넘었는지 봅니다.`,
      keywords: ['SIGTERM은 부탁', 'SIGKILL은 강제', '정리할 기회', '137 = 128 + 9'],
      followUps: ['container-sigterm'],
      sources: [SIGNAL],
    },
    {
      id: 'port-not-reachable',
      level: 'practical',
      question: '앱은 떠 있는데 밖에서 접속이 안 됩니다. 어떻게 찾나요?',
      answer: `서버 안에서 curl로 불러 봅니다. 안에서도 안 되면 앱 문제라 로그를 봅니다. 안에서는 되면 ss -tlnp로 어느 주소에서 기다리는지 봅니다. 127.0.0.1이면 그 서버 안에서만 받으므로 0.0.0.0으로 바꿉니다. 컨테이너에서 흔한 원인입니다.

주소가 맞으면 바깥으로 한 겹씩 나갑니다. 컨테이너의 포트 연결, 서버의 방화벽, 클라우드의 보안 그룹, 로드밸런서, DNS 순서입니다.`,
      keywords: ['안에서 먼저 확인', '127.0.0.1과 0.0.0.0', '방화벽·보안 그룹', '안에서 바깥으로'],
      sources: [SS],
    },
    {
      id: 'load-vs-cpu',
      level: 'advanced',
      question: '부하 평균은 높은데 CPU 사용률은 낮습니다. 무슨 뜻인가요?',
      answer: `리눅스의 부하 평균에는 CPU를 쓰거나 기다리는 프로세스뿐 아니라, 디스크처럼 깨울 수 없는 대기에 있는 프로세스도 들어갑니다. 그래서 디스크나 네트워크 저장소가 느리면 CPU가 놀아도 부하가 높습니다.

top의 wa와 D 상태의 프로세스를 확인하고, iostat으로 어느 디스크가 바쁜지 봅니다. 큰 로그 쓰기, 백업, 메모리가 모자라 디스크로 밀어내는 스왑이 흔한 원인입니다. 부하는 CPU 개수와 견줘 읽습니다.`,
      keywords: ['I/O 대기 포함', 'D 상태', 'wa', '스왑', 'CPU 개수와 비교'],
      followUps: ['deleted-file'],
      sources: [LOAD, PS],
    },
    {
      id: 'deleted-file',
      level: 'advanced',
      question: '큰 로그 파일을 지웠는데 디스크 사용량이 그대로입니다. 왜 그런가요?',
      answer: `rm은 이름을 지울 뿐이고, 그 파일을 열어 둔 프로세스가 있으면 내용은 남습니다. du에는 안 보이고 df에는 잡힙니다. lsof +L1로 이름은 없는데 열려 있는 파일을 찾아 그 프로세스를 다시 띄우면 비워집니다.

다시 띄울 수 없으면 지우지 말고 truncate로 내용만 비웁니다. 되풀이되지 않게 logrotate로 크기와 보관 수를 정합니다. 자리가 남았는데도 가득 찼다고 하면 df -i로 파일 개수가 다 찼는지 봅니다.`,
      keywords: ['이름만 삭제', '열어 둔 프로세스', 'lsof +L1', 'logrotate', 'inode'],
      sources: [PS],
    },
    {
      id: 'container-sigterm',
      level: 'advanced',
      question: '컨테이너가 배포할 때마다 10초씩 기다렸다가 강제로 종료됩니다. 왜 그런가요?',
      answer: `앱이 SIGTERM을 받지 못했을 가능성이 큽니다. CMD를 셸 형식으로 적으면 1번 프로세스가 셸이 될 수 있고, 셸은 신호를 앱에 전해 주지 않습니다. 도커는 기본 10초를 기다린 뒤 SIGKILL을 보냅니다. npm으로 띄울 때도 비슷합니다.

CMD를 배열 형식으로 적거나 시작 스크립트에서 exec로 앱을 띄워 앱이 직접 받게 합니다. 1번 프로세스는 처리 코드가 없으면 SIGTERM을 무시하므로, 앱에 정리 코드를 넣거나 --init을 씁니다.`,
      keywords: ['1번 프로세스', '셸은 신호를 안 전함', '배열 형식 CMD', 'exec', '--init'],
      sources: [SIGNAL, DOCKERFILE],
    },
  ],
};
