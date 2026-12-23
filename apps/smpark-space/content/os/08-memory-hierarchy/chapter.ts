import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const DREPPER = {
  title: 'Ulrich Drepper — What Every Programmer Should Know About Memory',
  url: 'https://people.freebsd.org/~lstewart/articles/cpumemory.pdf',
};
const OSTEP_TLB = {
  title: 'OSTEP — TLB와 지역성',
  url: 'https://pages.cs.wisc.edu/~remzi/OSTEP/vm-tlbs.pdf',
};
const OSTEP_POLICY = {
  title: 'OSTEP — 교체 정책(LRU 등)',
  url: 'https://pages.cs.wisc.edu/~remzi/OSTEP/vm-beyondphys-policy.pdf',
};

export const memoryHierarchy: Chapter = {
  slug: 'memory-hierarchy',
  order: 8,
  title: '메모리 계층과 캐시 — 책상, 책장, 도서관',
  summary:
    '레지스터부터 디스크까지 저장소가 층을 이루는 이유, 캐시가 통하는 지역성, 교체·쓰기 정책',
  importance: 'frequent',
  goals: [
    '메모리 계층이 왜 필요한지 속도 차이로 설명할 수 있습니다.',
    '시간 지역성과 공간 지역성을 예로 설명할 수 있습니다.',
    '캐시 교체 정책(LRU)과 쓰기 정책을 말할 수 있습니다.',
  ],
  minutes: 14,
  prerequisites: '4장(가상 메모리)을 읽으면 더 쉽습니다',
  Note,
  deep: {
    summary: '데이터를 16KB에서 256MB까지 키우며, 책상에서 넘치는 순간마다 느려지는 것을 쟀습니다.',
    minutes: 7,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'why-hierarchy',
      level: 'basic',
      question: '메모리 계층 구조는 왜 필요한가요?',
      answer: `저장 장치는 빠를수록 용량당 가격이 비싸고 크기가 작습니다. 모든 데이터를 가장 빠른 저장소에 둘 수 없으므로, 레지스터, CPU 캐시, 메인 메모리, SSD·디스크처럼 속도와 용량이 다른 저장소를 층으로 쌓습니다.

자주 쓰는 데이터는 위층(빠른 곳)에, 덜 쓰는 데이터는 아래층에 두면, 대부분의 접근이 빠른 층에서 처리되어 전체 평균 접근 시간이 크게 줄어듭니다. CPU가 메인 메모리 한 번을 기다리는 동안 수백 개의 명령을 실행할 수 있을 만큼 속도 차이가 크기 때문에, 이 구조가 성능에 결정적입니다.`,
      keywords: [
        '빠를수록 작고 비쌈',
        '레지스터 → 캐시 → RAM → 디스크',
        '자주 쓰는 것을 위층에',
        '평균 접근 시간 감소',
      ],
      followUps: ['locality'],
      sources: [DREPPER],
    },
    {
      id: 'locality',
      level: 'basic',
      frequent: true,
      question: '지역성(locality)이란 무엇이고, 캐시와 어떤 관계인가요?',
      answer: `지역성은 프로그램이 메모리의 일부분에 집중해서 접근하는 경향입니다. 최근에 접근한 데이터를 곧 다시 접근하는 시간 지역성(반복문의 변수)과, 접근한 위치 근처를 이어서 접근하는 공간 지역성(배열 순회)이 있습니다.

캐시는 이 성질 덕분에 작은 용량으로도 높은 적중률을 얻습니다. 시간 지역성 때문에 최근 쓴 데이터를 캐시에 남겨 두는 것이 효과적이고, 공간 지역성 때문에 CPU는 필요한 바이트만이 아니라 주변을 포함한 캐시 라인(보통 64바이트) 단위로 데이터를 가져옵니다.`,
      keywords: ['시간 지역성', '공간 지역성', '캐시 적중률의 근거', '캐시 라인 단위 적재'],
      followUps: ['row-major'],
      sources: [OSTEP_TLB, DREPPER],
    },
    {
      id: 'row-major',
      level: 'practical',
      frequent: true,
      question: '2차원 배열을 행 우선으로 순회하는 것이 열 우선보다 빠른 이유는?',
      answer: `C나 자바의 2차원 배열은 한 행의 원소들이 메모리에 연속으로 놓입니다. 행 우선으로 순회하면 메모리 순서대로 읽게 되어, 한 번 가져온 캐시 라인 안의 다음 원소들을 연달아 사용하므로 캐시 적중률이 높습니다.

열 우선으로 순회하면 한 원소를 읽을 때마다 한 행 크기만큼 건너뛰므로 매번 다른 캐시 라인이 필요해 캐시 미스가 많아지고, 배열이 클수록 메인 메모리 접근이 늘어 몇 배까지 느려질 수 있습니다. 같은 이유로 노드가 흩어진 연결 리스트는 배열보다 순회가 느린 경우가 많습니다.`,
      keywords: [
        '행 단위 연속 저장',
        '순서대로 읽으면 캐시 라인 재사용',
        '열 우선 = 건너뛰기 → 미스',
        '연결 리스트 vs 배열',
      ],
      sources: [DREPPER],
    },
    {
      id: 'cache-policy',
      level: 'practical',
      question: '캐시 교체 정책과 쓰기 정책에는 어떤 것이 있나요?',
      answer: `캐시가 가득 찼을 때 무엇을 내보낼지 정하는 교체 정책으로는, 가장 오랫동안 사용하지 않은 항목을 내보내는 LRU, 사용 횟수가 가장 적은 항목을 내보내는 LFU, 먼저 들어온 것을 내보내는 FIFO 등이 있습니다. LRU가 시간 지역성을 잘 활용해 가장 널리 쓰이고, 실제로는 비용을 줄인 근사 LRU를 많이 씁니다.

쓰기 정책으로는 캐시와 아래층에 동시에 쓰는 write-through와, 캐시에만 쓰고 내보낼 때 아래층에 반영하는 write-back이 있습니다. write-through는 일관성이 좋고 단순하지만 쓰기가 느리고, write-back은 빠르지만 장애 시 아직 반영되지 않은 데이터를 잃을 수 있어 관리가 복잡합니다.`,
      keywords: [
        'LRU·LFU·FIFO',
        '근사 LRU',
        'write-through = 일관성',
        'write-back = 성능, 유실 위험',
      ],
      sources: [OSTEP_POLICY],
    },
    {
      id: 'false-sharing',
      level: 'advanced',
      question: '거짓 공유(false sharing)란 무엇인가요?',
      answer: `멀티코어 CPU에서는 코어마다 캐시가 있고, 캐시 일관성 프로토콜이 캐시 라인 단위로 데이터를 동기화합니다. 서로 다른 스레드가 서로 다른 변수만 수정하더라도, 그 변수들이 같은 캐시 라인에 있으면 한쪽이 쓸 때마다 다른 코어의 캐시 라인이 무효화되어 라인이 코어 사이를 계속 오가게 됩니다.

실제로는 데이터를 공유하지 않는데도 공유하는 것처럼 성능이 떨어진다고 해서 거짓 공유라고 합니다. 자주 수정되는 변수 사이에 패딩을 넣거나 정렬해 서로 다른 캐시 라인에 배치하면 해결되며, 자바의 @Contended가 이런 목적의 기능입니다.`,
      keywords: [
        '코어별 캐시',
        '캐시 라인 단위 일관성',
        '다른 변수·같은 라인',
        '무효화 반복',
        '패딩·@Contended',
      ],
      sources: [DREPPER],
    },
  ],
};
