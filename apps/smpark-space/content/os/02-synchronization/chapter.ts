import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const OSTEP_LOCKS = {
  title: 'OSTEP — 락',
  url: 'https://pages.cs.wisc.edu/~remzi/OSTEP/threads-locks.pdf',
};
const OSTEP_SEMA = {
  title: 'OSTEP — 세마포어',
  url: 'https://pages.cs.wisc.edu/~remzi/OSTEP/threads-sema.pdf',
};
const OSTEP_CV = {
  title: 'OSTEP — 조건 변수',
  url: 'https://pages.cs.wisc.edu/~remzi/OSTEP/threads-cv.pdf',
};

export const synchronization: Chapter = {
  slug: 'synchronization',
  order: 2,
  title: '동기화 — 경쟁 상태·뮤텍스·세마포어',
  summary: '여러 스레드가 같은 데이터를 고칠 때 생기는 문제와 자물쇠로 막는 방법',
  importance: 'core',
  goals: [
    '경쟁 상태가 왜 생기는지 예와 함께 설명할 수 있습니다.',
    '뮤텍스와 세마포어의 차이를 말할 수 있습니다.',
    '동기화의 대가와 실무에서 같은 문제가 생기는 곳을 말할 수 있습니다.',
  ],
  minutes: 17,
  prerequisites: '1장(프로세스와 스레드)을 읽으면 더 쉽습니다',
  Note,
  deep: {
    summary:
      '스레드 넷이 숫자 하나를 2천만 번 늘리게 해서 사라진 수를 세고, 막는 방법마다 드는 값을 잽니다.',
    minutes: 12,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'race-condition',
      level: 'basic',
      frequent: true,
      must: true,
      question: '경쟁 상태(race condition)란 무엇이고, 어떻게 막나요?',
      answer: `여러 스레드나 프로세스가 공유 데이터에 동시에 접근해 수정할 때, 실행 순서에 따라 결과가 달라지는 문제입니다. 예를 들어 count++는 값을 읽고, 더하고, 쓰는 세 단계로 나뉘는데, 두 스레드가 같은 값을 읽은 뒤 각각 써 버리면 한 번의 증가가 사라집니다.

공유 데이터를 다루는 코드를 임계 구역으로 정해 한 번에 하나만 실행되게 하는 상호 배제로 막습니다. 뮤텍스 같은 락을 쓰거나, 단순한 연산은 원자적 연산을 쓰고, 가능하면 애초에 데이터를 공유하지 않도록 설계하기도 합니다.`,
      keywords: [
        '공유 데이터 동시 수정',
        '실행 순서에 따라 결과 달라짐',
        'count++는 세 단계',
        '임계 구역·상호 배제',
        '락·원자적 연산·공유 줄이기',
      ],
      followUps: ['mutex-vs-semaphore', 'sync-cost'],
      sources: [OSTEP_LOCKS],
    },
    {
      id: 'mutex-vs-semaphore',
      level: 'basic',
      frequent: true,
      must: true,
      question: '뮤텍스와 세마포어는 어떻게 다른가요?',
      answer: `뮤텍스는 임계 구역에 한 번에 하나의 스레드만 들어가게 하는 상호 배제용 락입니다. 소유 개념이 있어서 잠근 스레드만 해제할 수 있습니다.

세마포어는 정수 값을 가진 동기화 도구로, 값만큼의 스레드가 동시에 자원을 쓸 수 있습니다. wait(P)로 값을 줄이며 들어가고 0이면 기다리며, signal(V)로 값을 늘려 다른 스레드를 깨웁니다. 소유 개념이 없어 다른 스레드가 signal할 수 있으므로, 개수가 정해진 자원 관리나 스레드 간 순서 신호에도 씁니다. 값이 1인 이진 세마포어는 뮤텍스와 비슷하지만 소유 개념이 없다는 점이 다릅니다.`,
      keywords: [
        '뮤텍스 = 하나만, 소유자 있음',
        '세마포어 = N개까지, 정수 카운터',
        'wait(P)/signal(V)',
        '소유자 없음 → 신호 용도',
        '이진 세마포어와 차이',
      ],
      followUps: ['condition-variable', 'sync-cost'],
      sources: [OSTEP_LOCKS, OSTEP_SEMA],
    },
    {
      id: 'critical-section',
      level: 'basic',
      question: '임계 구역 문제를 해결하려면 어떤 조건을 만족해야 하나요?',
      answer: `세 가지 조건을 만족해야 합니다. 상호 배제: 한 스레드가 임계 구역에 있으면 다른 스레드는 들어갈 수 없어야 합니다. 진행: 임계 구역에 아무도 없으면, 들어가려는 스레드 중 하나는 곧 들어갈 수 있어야 합니다. 한정된 대기: 들어가려고 기다리는 스레드가 무한히 기다리지 않고 언젠가는 들어갈 수 있어야 합니다(기아 방지).

락이 이 조건을 지키도록 구현되어야 하며, 실무에서는 운영체제나 언어가 제공하는 검증된 락을 씁니다.`,
      keywords: ['상호 배제', '진행(progress)', '한정된 대기(기아 방지)', '검증된 락 사용'],
      sources: [OSTEP_LOCKS],
    },
    {
      id: 'sync-cost',
      level: 'practical',
      question: '동기화(락)를 쓰면 무엇을 잃나요?',
      answer: `락을 기다리는 동안 스레드가 멈추므로, 임계 구역이 길거나 경쟁이 심하면 여러 코어가 있어도 사실상 한 줄로 실행되어 성능이 떨어집니다. 락을 얻고 놓는 비용과 컨텍스트 스위칭 비용도 생깁니다.

또 여러 락을 서로 다른 순서로 잡으면 데드락이 생길 수 있고, 락 해제를 잊거나 예외로 빠져나가면 다른 스레드가 영원히 기다리는 버그가 됩니다. 그래서 임계 구역을 최소한으로 짧게 두고, 락 범위를 잘게 나누거나, 단순한 연산은 원자적 연산이나 락 없는 자료 구조로 대신하며, 언어의 try-finally·스코프 기반 해제로 해제를 보장합니다.`,
      keywords: [
        '대기로 인한 병렬성 손실',
        '락·전환 비용',
        '데드락 위험',
        '해제 누락 버그',
        '임계 구역 최소화·원자적 연산·자동 해제',
      ],
      sources: [OSTEP_LOCKS],
    },
    {
      id: 'inventory-race',
      level: 'practical',
      frequent: true,
      question: '재고 차감처럼 여러 요청이 동시에 같은 데이터를 바꾸는 상황은 어떻게 처리하나요?',
      answer: `애플리케이션 메모리의 락만으로는 서버가 여러 대일 때 소용이 없으므로, 공유 지점인 DB에서 처리합니다.

가장 단순한 방법은 조건부 업데이트입니다. UPDATE products SET stock = stock - 1 WHERE id = ? AND stock > 0처럼 확인과 차감을 한 문장으로 원자적으로 하고, 바뀐 행 수로 성공 여부를 판단합니다. 여러 단계가 필요하면 트랜잭션 안에서 SELECT ... FOR UPDATE로 행을 잠그는 비관적 락을 쓰거나, 버전 번호를 두고 업데이트 시 버전을 확인하는 낙관적 락을 씁니다. DB 밖의 작업을 한 번만 해야 한다면 Redis 같은 분산 락이나 유일 제약을 활용합니다.`,
      keywords: [
        '서버 여러 대면 메모리 락 무용',
        '조건부 UPDATE(원자적)',
        '비관적 락(FOR UPDATE)',
        '낙관적 락(버전)',
        '분산 락·유일 제약',
      ],
      sources: [OSTEP_LOCKS],
    },
    {
      id: 'condition-variable',
      level: 'advanced',
      question: '조건 변수는 무엇이고, 생산자-소비자 문제는 어떻게 푸나요?',
      answer: `조건 변수는 어떤 조건이 참이 될 때까지 스레드를 잠들게 하고, 다른 스레드가 조건을 바꾼 뒤 신호를 보내 깨우게 하는 동기화 도구로, 항상 뮤텍스와 함께 씁니다. 조건을 계속 확인하며 도는 바쁜 대기 대신 CPU를 쓰지 않고 기다릴 수 있습니다.

생산자-소비자 문제에서는 공유 버퍼를 뮤텍스로 보호하고, 버퍼가 차 있으면 생산자가, 비어 있으면 소비자가 각자의 조건 변수에서 기다립니다. 생산자는 넣은 뒤 소비자를, 소비자는 꺼낸 뒤 생산자를 깨웁니다. 깨어난 스레드는 그사이 상태가 바뀌었을 수 있어 if가 아니라 while로 조건을 다시 확인해야 합니다.`,
      keywords: [
        '조건이 참이 될 때까지 대기',
        '뮤텍스와 함께',
        '바쁜 대기 회피',
        '버퍼 가득/빔 조건',
        'while로 조건 재확인',
      ],
      sources: [OSTEP_CV, OSTEP_SEMA],
    },
  ],
};
