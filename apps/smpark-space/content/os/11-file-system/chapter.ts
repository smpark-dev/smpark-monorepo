import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

export const fileSystem: Chapter = {
  slug: 'file-system',
  order: 11,
  title: '파일 시스템과 디스크 — 도서관의 목록과 책장',
  summary: 'inode, 하드·심볼릭 링크, 페이지 캐시와 fsync, 저널링, 안전하게 파일 바꾸기',
  importance: 'good',
  goals: [
    '파일의 이름과 내용이 따로 있다는 것으로 여러 현상을 설명할 수 있습니다.',
    'write와 fsync의 차이를 말할 수 있습니다.',
    '꺼져도 깨지지 않게 파일을 바꾸는 순서를 말할 수 있습니다.',
  ],
  minutes: 12,
  prerequisites: '7장(시스템 콜), 8장(메모리 계층)',
  Note,
  questions: [
    {
      id: 'what-is-inode',
      level: 'basic',
      frequent: true,
      question: 'inode란 무엇인가요?',
      answer: `파일의 정보를 담은 자료구조입니다. 크기, 소유자, 권한, 시각, 데이터가 있는 블록의 위치가 들어 있습니다. 파일 이름은 들어 있지 않고, 디렉터리가 이름과 inode 번호의 짝을 갖고 있습니다.

그래서 같은 파일 시스템 안에서 이름을 바꾸는 일은 파일 크기와 상관없이 빠릅니다. 하나의 inode에 이름을 여러 개 붙이는 것이 하드 링크입니다.

작은 파일이 아주 많으면 용량이 남아도 inode가 먼저 떨어져 파일을 만들 수 없습니다. df에 i 옵션을 붙여 확인합니다.`,
      keywords: ['파일의 정보', '이름은 디렉터리에', '블록 위치', 'inode 고갈'],
      followUps: ['hard-vs-symbolic'],
      sources: [
        {
          title: '리눅스 매뉴얼 — inode',
          url: 'https://man7.org/linux/man-pages/man7/inode.7.html',
        },
      ],
    },
    {
      id: 'hard-vs-symbolic',
      level: 'basic',
      frequent: true,
      question: '하드 링크와 심볼릭 링크의 차이는 무엇인가요?',
      answer: `하드 링크는 같은 inode를 가리키는 또 다른 이름입니다. 원본과 구별이 없어 처음 이름을 지워도 내용이 남습니다. 다른 파일 시스템으로는 만들 수 없습니다.

심볼릭 링크는 대상의 경로를 적어 둔 별도의 파일입니다. 다른 파일 시스템이나 디렉터리도 가리킬 수 있지만, 대상이 지워지거나 옮겨지면 끊깁니다.

파일의 내용은 링크 수가 0이 되고 그 파일을 열어 둔 프로세스도 없을 때 지워집니다.`,
      keywords: [
        '같은 inode',
        '경로를 담은 파일',
        '원본 삭제 시 차이',
        '파일 시스템 경계',
        '링크 수',
      ],
      sources: [
        {
          title: '리눅스 매뉴얼 — symlink',
          url: 'https://man7.org/linux/man-pages/man7/symlink.7.html',
        },
      ],
    },
    {
      id: 'write-vs-fsync',
      level: 'practical',
      frequent: true,
      question: 'write가 성공하면 데이터가 디스크에 저장된 것인가요?',
      answer: `아닙니다. 보통 write는 커널의 페이지 캐시에 복사하고 바로 돌아옵니다. 실제 기록은 나중에 모아서 합니다. 프로세스만 죽었다면 내용이 남지만, 전원이 나가거나 커널이 멈추면 잃을 수 있습니다.

디스크까지 내려간 것을 보장하려면 fsync를 부릅니다. 디스크를 기다리므로 훨씬 느립니다.

데이터베이스는 커밋할 때 로그를 fsync해 지속성을 지키고, 여러 트랜잭션을 묶어 비용을 줄입니다. Redis의 AOF에서 fsync 주기를 고르는 것도 같은 맞바꿈입니다.`,
      keywords: ['페이지 캐시', '나중에 기록', '전원 장애', 'fsync', '묶어서 커밋'],
      followUps: ['atomic-replace'],
      sources: [
        {
          title: '리눅스 매뉴얼 — fsync',
          url: 'https://man7.org/linux/man-pages/man2/fsync.2.html',
        },
      ],
    },
    {
      id: 'atomic-replace',
      level: 'practical',
      frequent: true,
      question: '설정 파일을 갱신하다가 서버가 꺼져도 깨지지 않게 하려면 어떻게 하나요?',
      answer: `제자리에 덮어쓰면 먼저 비우고 채우기 때문에, 그 사이에 꺼지거나 다른 프로세스가 읽으면 빈 파일이나 반쪽을 보게 됩니다.

같은 디렉터리에 임시 파일을 만들어 새 내용을 쓰고 fsync한 뒤, rename으로 원래 이름에 덮어씁니다. 같은 파일 시스템 안의 rename은 원자적이라 읽는 쪽은 옛 내용 전부나 새 내용 전부만 봅니다.

이름이 바뀐 것까지 남기려면 디렉터리도 fsync합니다. 임시 파일이 다른 파일 시스템에 있으면 rename이 실패하므로 같은 곳에 둡니다.`,
      keywords: ['임시 파일', 'fsync', 'rename은 원자적', '같은 파일 시스템', '디렉터리 fsync'],
      sources: [
        {
          title: '리눅스 매뉴얼 — rename',
          url: 'https://man7.org/linux/man-pages/man2/rename.2.html',
        },
      ],
    },
    {
      id: 'journaling-fs',
      level: 'advanced',
      question: '저널링 파일 시스템은 무엇을 보장하나요?',
      answer: `파일 하나를 바꿔도 inode, 블록 할당 정보 등 여러 곳을 고쳐야 합니다. 바꿀 내용을 저널에 먼저 적어 두면 도중에 꺼져도 다시 켤 때 저널을 보고 마무리하거나 버려서 구조가 어긋나지 않습니다. 디스크 전체를 검사하지 않아도 됩니다.

ext4의 기본 방식은 메타데이터만 저널에 적습니다. 그래서 파일 시스템의 구조는 지키지만, 응용 프로그램이 쓰던 내용이 온전하다고 보장하지는 않습니다.

내용의 지속성은 응용 프로그램이 fsync로 챙겨야 합니다. 데이터베이스가 자기 로그인 WAL을 따로 두는 까닭이기도 합니다.`,
      keywords: ['먼저 적기', '구조의 일관성', '메타데이터만', 'fsync는 별도', 'WAL'],
      sources: [
        {
          title: '리눅스 커널 — ext4 저널',
          url: 'https://docs.kernel.org/filesystems/ext4/journal.html',
        },
      ],
    },
    {
      id: 'page-cache-memory',
      level: 'practical',
      frequent: true,
      question: '리눅스 서버에 남는 메모리가 거의 없는데 문제인가요?',
      answer: `꼭 그렇지는 않습니다. 리눅스는 쓰지 않는 메모리를 페이지 캐시로 써서 디스크 읽기를 줄입니다. 프로그램이 메모리를 필요로 하면 캐시를 비워 내줍니다.

그래서 free 명령의 free 값이 아니라 available 값을 봅니다. available이 계속 줄거나 스왑이 활발하면 그때 문제입니다.

컨테이너에서는 캐시도 그 컨테이너의 사용량에 잡혀 높아 보일 수 있습니다. 회수할 수 있는 캐시인지, 프로그램이 실제로 쥔 메모리인지 나눠 봅니다.`,
      keywords: ['페이지 캐시', 'available', '스왑', '컨테이너 사용량'],
      sources: [
        { title: '리눅스 매뉴얼 — free', url: 'https://man7.org/linux/man-pages/man1/free.1.html' },
      ],
    },
  ],
};
