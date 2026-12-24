import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const SYSCALLS = {
  title: 'Linux man — syscalls(2)',
  url: 'https://man7.org/linux/man-pages/man2/syscalls.2.html',
};
const OSTEP_MECH = {
  title: 'OSTEP — 제한된 직접 실행(시스템 콜·인터럽트)',
  url: 'https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-mechanisms.pdf',
};

export const syscallInterrupt: Chapter = {
  slug: 'syscall-interrupt',
  order: 7,
  title: '시스템 콜과 인터럽트 — 은행 창구에 신청서 내기',
  summary:
    '사용자 모드와 커널 모드를 나누는 이유, 시스템 콜로 운영체제에 부탁하는 법, 인터럽트의 종류와 처리 과정',
  importance: 'frequent',
  goals: [
    '사용자 모드와 커널 모드를 나누는 이유를 설명할 수 있습니다.',
    '시스템 콜이 무엇이고 왜 비용이 드는지 말할 수 있습니다.',
    '인터럽트의 종류와 처리 순서를 말할 수 있습니다.',
  ],
  minutes: 12,
  prerequisites: '1장(프로세스)을 읽으면 더 쉽습니다',
  Note,
  deep: {
    summary: '창구를 드나드는 값을 나노초로 재고, 한 바이트씩 쓰기와 모아 쓰기를 견줬습니다.',
    minutes: 7,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'user-kernel-mode',
      level: 'basic',
      frequent: true,
      question: '사용자 모드와 커널 모드를 왜 나누나요?',
      answer: `일반 프로그램이 하드웨어나 다른 프로그램의 메모리, 운영체제의 자료구조에 직접 접근하지 못하게 하기 위해서입니다. CPU는 현재 권한 수준을 표시하고, 사용자 모드에서는 입출력 장치 제어나 메모리 관리 같은 특권 명령을 실행할 수 없게 막습니다.

이렇게 나누면 한 프로그램의 버그나 악의적인 코드가 시스템 전체를 망가뜨리지 못합니다. 금지된 동작을 하면 CPU가 예외를 일으키고 운영체제가 그 프로세스만 종료합니다. 권한이 필요한 일은 시스템 콜이라는 정해진 통로로만 커널에 요청할 수 있어, 커널이 요청을 검사한 뒤 대신 수행합니다.`,
      keywords: [
        '하드웨어·타 프로세스 메모리 보호',
        '특권 명령 제한',
        '장애 격리',
        '위반 시 예외 → 프로세스 종료',
        '시스템 콜로만 요청',
      ],
      followUps: ['what-syscall'],
      sources: [OSTEP_MECH],
    },
    {
      id: 'what-syscall',
      level: 'basic',
      frequent: true,
      question: '시스템 콜이란 무엇이고, 왜 비용이 드나요?',
      answer: `시스템 콜은 사용자 프로그램이 파일 입출력, 네트워크 통신, 프로세스 생성, 메모리 할당 같은 운영체제의 기능을 요청하는 인터페이스입니다. 보통은 표준 라이브러리나 언어 런타임이 감싸서 제공하므로 개발자는 간접적으로 사용합니다.

호출하면 CPU가 사용자 모드에서 커널 모드로 전환되고, 커널이 요청을 검사해 처리한 뒤 다시 사용자 모드로 돌아옵니다. 이 전환 자체와 레지스터 저장, 인자 검사, 커널 영역과 사용자 영역 사이의 데이터 복사 때문에 일반 함수 호출보다 비쌉니다. 그래서 작은 쓰기를 여러 번 하기보다 버퍼에 모아 한 번에 처리하는 것이 성능에 유리합니다.`,
      keywords: [
        'OS 기능 요청 인터페이스',
        'read·write·fork·socket',
        '모드 전환',
        '검사·데이터 복사 비용',
        '버퍼링으로 횟수 감소',
      ],
      followUps: ['interrupt-flow'],
      sources: [SYSCALLS, OSTEP_MECH],
    },
    {
      id: 'interrupt-flow',
      level: 'basic',
      question: '인터럽트란 무엇이고, 어떻게 처리되나요?',
      answer: `인터럽트는 CPU가 실행 중인 작업을 잠시 멈추고 다른 일을 처리하도록 알리는 신호입니다. 키보드 입력이나 패킷 도착, 디스크 작업 완료 같은 하드웨어 인터럽트, 일정 시간마다 발생하는 타이머 인터럽트, 0으로 나누기나 페이지 폴트 같은 예외, 시스템 콜에 쓰이는 소프트웨어 인터럽트(트랩)가 있습니다.

인터럽트가 발생하면 CPU는 현재 실행 상태를 저장하고 커널 모드로 전환해, 인터럽트 종류에 맞는 핸들러를 실행합니다. 처리가 끝나면 저장한 상태를 복원해 원래 작업으로 돌아오거나, 스케줄러가 다른 프로세스를 선택합니다. 인터럽트 덕분에 CPU는 장치를 계속 폴링하지 않고 일이 생겼을 때만 반응할 수 있습니다.`,
      keywords: [
        '작업 중단 요청 신호',
        '하드웨어·타이머·예외·트랩',
        '상태 저장 → 커널 모드 → 핸들러',
        '복원 또는 스케줄링',
        '폴링 불필요',
      ],
      sources: [OSTEP_MECH],
    },
    {
      id: 'too-many-open-files',
      level: 'practical',
      question: '"Too many open files" 오류는 왜 생기고, 어떻게 해결하나요?',
      answer: `프로세스가 열 수 있는 파일 디스크립터 수의 한도를 넘었다는 뜻입니다. 리눅스에서는 파일뿐 아니라 소켓, 파이프도 파일 디스크립터를 쓰므로, 동시 연결이 많은 서버에서 자주 만납니다.

먼저 lsof 등으로 열린 디스크립터를 확인해, 파일이나 DB·HTTP 연결을 닫지 않는 누수인지 봅니다. 누수라면 코드에서 사용 후 닫도록 고치고 연결 풀을 씁니다. 실제로 동시 연결이 많아 필요한 것이라면 ulimit -n이나 systemd의 LimitNOFILE, 컨테이너 설정으로 한도를 올립니다.`,
      keywords: [
        'fd 한도 초과',
        '소켓도 fd',
        'lsof로 확인',
        '누수 → 닫기·연결 풀',
        '한도 상향(ulimit, LimitNOFILE)',
      ],
      sources: [SYSCALLS],
    },
    {
      id: 'reduce-syscall',
      level: 'advanced',
      question: '시스템 콜 비용을 줄이는 방법에는 무엇이 있나요?',
      answer: `가장 흔한 방법은 버퍼링입니다. 작은 읽기·쓰기를 사용자 영역 버퍼에 모아 한 번의 시스템 콜로 처리합니다. 여러 버퍼를 한 번에 쓰는 writev 같은 벡터 I/O도 같은 목적입니다.

데이터 복사를 줄이는 방법도 있습니다. sendfile이나 splice는 파일 내용을 사용자 영역을 거치지 않고 커널 안에서 바로 소켓으로 보내는 제로 카피 방식이고, mmap은 파일을 메모리에 매핑해 read 호출 없이 접근하게 합니다. 또 io_uring은 요청을 공유 큐에 여러 개 넣고 한 번에 제출해 전환 횟수 자체를 줄이며, 시간 조회처럼 자주 쓰는 일부 호출은 vDSO로 모드 전환 없이 처리됩니다.`,
      keywords: [
        '버퍼링·writev',
        '제로 카피(sendfile, splice)',
        'mmap',
        'io_uring 일괄 제출',
        'vDSO',
      ],
      sources: [SYSCALLS],
    },
  ],
};
