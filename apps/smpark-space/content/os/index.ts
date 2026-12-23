import { processThread } from './01-process-thread/chapter';
import { synchronization } from './02-synchronization/chapter';
import { deadlock } from './03-deadlock/chapter';
import { virtualMemory } from './04-virtual-memory/chapter';
import { asyncIo } from './05-async-io/chapter';
import { cpuScheduling } from './06-cpu-scheduling/chapter';
import { syscallInterrupt } from './07-syscall-interrupt/chapter';
import { memoryHierarchy } from './08-memory-hierarchy/chapter';
import { characterEncoding } from './09-character-encoding/chapter';
import { streamBackpressure } from './10-stream-backpressure/chapter';
import { fileSystem } from './11-file-system/chapter';

import type { Topic } from '@/entities/study';

// 새 챕터를 만들면 import와 아래 목록에 한 줄씩 추가한다(순서는 chapter.order로 정렬).
const CHAPTERS = [
  processThread,
  synchronization,
  deadlock,
  virtualMemory,
  asyncIo,
  cpuScheduling,
  syscallInterrupt,
  memoryHierarchy,
  characterEncoding,
  streamBackpressure,
  fileSystem,
];

export const os: Topic = {
  slug: 'os',
  title: '운영체제',
  description:
    '프로그램이 CPU·메모리·디스크를 나눠 쓰는 방법. 프로세스와 스레드, 동기화, 메모리, I/O, 문자 인코딩, 스트림까지.',
  chapters: CHAPTERS.sort((a, b) => a.order - b.order),
};
