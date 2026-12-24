import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const OSTEP_SCHED = {
  title: 'OSTEP — 스케줄링 소개',
  url: 'https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched.pdf',
};
const OSTEP_MLFQ = {
  title: 'OSTEP — 멀티레벨 피드백 큐',
  url: 'https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched-mlfq.pdf',
};
const LINUX_CFS = {
  title: 'Linux 커널 문서 — CFS',
  url: 'https://docs.kernel.org/scheduler/sched-design-CFS.html',
};

export const cpuScheduling: Chapter = {
  slug: 'cpu-scheduling',
  order: 6,
  title: 'CPU 스케줄링 — 계산대 하나, 손님 여럿',
  summary: '다음에 누구에게 CPU를 줄까: FCFS·SJF·라운드 로빈·우선순위, 선점과 비선점',
  importance: 'frequent',
  goals: [
    '선점과 비선점 스케줄링의 차이를 말할 수 있습니다.',
    'FCFS, SJF, 라운드 로빈, 우선순위 스케줄링의 장단점을 비교할 수 있습니다.',
    '실제 운영체제가 어떤 방식으로 스케줄링하는지 대략 설명할 수 있습니다.',
  ],
  minutes: 14,
  prerequisites: '1장(프로세스·컨텍스트 스위칭)을 읽으면 더 쉽습니다',
  Note,
  deep: {
    summary:
      '한 코어에 둘을 앉혀 몫을 재고, CPU를 반으로 묶은 프로그램이 멈춰 서는 시간을 확인했습니다.',
    minutes: 7,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'scheduling-algorithms',
      level: 'basic',
      frequent: true,
      question: 'CPU 스케줄링 알고리즘의 종류와 특징을 말해 주세요.',
      answer: `FCFS는 도착 순서대로 끝날 때까지 실행하는 비선점 방식으로 단순하지만, 긴 작업 뒤에 짧은 작업들이 오래 기다리는 호위 효과가 있습니다. SJF는 실행 시간이 가장 짧은 작업부터 실행해 평균 대기 시간을 최소화하지만, 실행 시간을 미리 알기 어렵고 긴 작업이 기아에 빠질 수 있습니다(선점형은 SRTF).

라운드 로빈은 각 작업에 같은 시간 할당량을 주고 돌아가며 실행하는 선점 방식으로 응답 시간과 공정성이 좋지만, 할당량 선택에 따라 전환 비용이나 반응성이 달라집니다. 우선순위 스케줄링은 우선순위가 높은 작업을 먼저 실행하며, 낮은 작업의 기아를 에이징으로 막습니다.`,
      keywords: [
        'FCFS·호위 효과',
        'SJF(SRTF)·최소 평균 대기·기아',
        '라운드 로빈·시간 할당량',
        '우선순위·에이징',
      ],
      followUps: ['preemptive', 'rr-quantum'],
      sources: [OSTEP_SCHED],
    },
    {
      id: 'preemptive',
      level: 'basic',
      question: '선점형과 비선점형 스케줄링은 어떻게 다른가요?',
      answer: `비선점형은 실행 중인 작업이 끝나거나 입출력 대기 등으로 스스로 CPU를 내려놓을 때까지 운영체제가 빼앗지 않습니다. 전환이 적어 오버헤드는 작지만, 긴 작업이 CPU를 오래 독점하면 다른 작업의 응답이 늦어지고, 무한 루프에 빠진 작업이 시스템을 멈출 수 있습니다.

선점형은 타이머 인터럽트 등을 이용해 운영체제가 실행 중인 작업을 중간에 멈추고 다른 작업에 CPU를 줍니다. 응답성이 좋고 한 작업의 독점을 막지만, 컨텍스트 스위칭이 잦아지고 공유 데이터 동기화를 더 신경 써야 합니다. 현대 범용 운영체제는 대부분 선점형입니다.`,
      keywords: [
        '비선점 = 스스로 놓을 때까지',
        '선점 = 타이머로 중간에 교체',
        '응답성·독점 방지 vs 전환 비용',
        '현대 OS는 선점형',
      ],
      sources: [OSTEP_SCHED],
    },
    {
      id: 'scheduling-metrics',
      level: 'basic',
      question: '스케줄링을 평가하는 기준에는 무엇이 있나요?',
      answer: `처리량은 단위 시간당 끝낸 작업 수, 반환 시간은 작업이 도착해서 끝날 때까지의 시간, 대기 시간은 준비 큐에서 기다린 시간, 응답 시간은 도착해서 처음 실행되기까지의 시간, 그리고 CPU 사용률과 공정성이 있습니다.

이 기준들은 서로 상충합니다. 짧은 작업 우선은 평균 반환 시간을 줄이지만 공정성을 해치고, 짧은 시간 할당량은 응답 시간을 줄이지만 전환 비용으로 처리량을 떨어뜨립니다. 그래서 대화형 시스템은 응답 시간을, 배치 시스템은 처리량을 더 중시합니다.`,
      keywords: [
        '처리량',
        '반환 시간·대기 시간',
        '응답 시간',
        'CPU 사용률·공정성',
        '기준끼리 상충',
      ],
      sources: [OSTEP_SCHED],
    },
    {
      id: 'rr-quantum',
      level: 'practical',
      question: '라운드 로빈의 시간 할당량(time quantum)은 어떻게 정하나요?',
      answer: `너무 짧으면 작업이 조금 실행될 때마다 컨텍스트 스위칭이 일어나, 실제 일보다 전환 비용이 커져 처리량이 떨어집니다. 너무 길면 한 작업이 오래 CPU를 차지해 다른 작업의 응답이 늦어지고, 사실상 FCFS와 비슷해집니다.

그래서 컨텍스트 스위칭 비용보다 충분히 크면서도 대화형 작업이 끊김을 느끼지 않을 만큼 짧게, 보통 수 밀리초에서 수십 밀리초 사이로 정합니다. 많은 작업이 할당량 안에 입출력이나 짧은 계산을 마치도록 잡는 것이 이상적입니다.`,
      keywords: [
        '짧으면 전환 비용 증가',
        '길면 FCFS처럼 응답 저하',
        '전환 비용보다 충분히 크게',
        '수~수십 ms',
      ],
      sources: [OSTEP_SCHED],
    },
    {
      id: 'mlfq',
      level: 'practical',
      question: '실제 운영체제는 작업 길이를 모르는데 어떻게 스케줄링하나요? (MLFQ)',
      answer: `멀티레벨 피드백 큐는 우선순위가 다른 여러 큐를 두고, 작업의 실제 행동을 보며 큐를 옮깁니다. 새 작업은 높은 우선순위에서 시작하고, 시간 할당량을 다 쓰는 CPU 위주 작업은 점점 낮은 큐로 내려가며, 할당량 전에 입출력으로 CPU를 놓는 대화형 작업은 높은 우선순위를 유지합니다.

이렇게 하면 길이를 미리 몰라도 짧고 대화형인 작업은 빨리 반응하고 긴 작업은 남는 시간에 처리되어 SJF와 비슷한 효과를 냅니다. 낮은 큐의 작업이 굶지 않도록 주기적으로 모든 작업의 우선순위를 다시 올리고, 할당량 직전에 일부러 CPU를 놓는 꼼수를 막기 위해 한 단계에서 쓴 총시간으로 강등을 판단합니다.`,
      keywords: [
        '여러 우선순위 큐',
        '행동을 보고 큐 이동',
        'CPU 위주는 강등, 대화형은 유지',
        'SJF 근사',
        '주기적 우선순위 상향·꼼수 방지',
      ],
      sources: [OSTEP_MLFQ],
    },
    {
      id: 'linux-cfs',
      level: 'advanced',
      question: '리눅스의 CFS 스케줄러는 어떻게 동작하나요?',
      answer: `CFS(Completely Fair Scheduler)는 각 작업이 받은 CPU 시간을 가상 실행 시간으로 기록하고, 항상 가상 실행 시간이 가장 적은 작업을 다음에 실행해 모두가 공평한 몫을 받게 합니다. 작업들은 가상 실행 시간 순으로 레드-블랙 트리에 정렬되어 있어 가장 적은 작업을 빠르게 찾습니다.

nice 값으로 표현한 우선순위는 가중치가 되어, 우선순위가 높은 작업은 같은 시간을 실행해도 가상 실행 시간이 천천히 늘어 더 많은 CPU를 받습니다. 고정된 시간 할당량 대신 실행 대기 중인 작업 수에 따라 각자 실행할 시간을 나눕니다. 리눅스 6.6부터는 지연 요구까지 반영하는 EEVDF 스케줄러가 기본이 되었습니다.`,
      keywords: [
        '가상 실행 시간(vruntime)',
        '가장 적게 쓴 작업 먼저',
        '레드-블랙 트리',
        'nice 가중치',
        '6.6부터 EEVDF',
      ],
      sources: [LINUX_CFS],
    },
  ],
};
