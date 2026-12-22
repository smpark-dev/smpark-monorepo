import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '줄 서고, 계산하고, 다시 줄 서고',
      rows: [
        [{ id: 'rq', title: '기다리는 줄', tag: '준비 큐' }],
        [
          {
            id: 'pick',
            title: '다음은 누구인가?',
            tag: '스케줄러',
            text: '정하는 방법이 알고리즘',
            ask: true,
          },
        ],
        [{ id: 'run', title: '계산대', tag: 'CPU', text: '한 번에 한 명', tone: 'accent' }],
        [
          { id: 'io', title: '지갑 가지러 갔다', tag: '입출력 대기' },
          { id: 'end', title: '계산이 끝났다', tag: '종료', tone: 'link' },
        ],
      ],
    },
    {
      title: '다음을 고르는 방법',
      apart: true,
      rows: [
        [
          { id: 'a1', title: '온 순서대로', tag: 'FCFS', text: '긴 손님 뒤로 줄줄이(호위 효과)' },
          { id: 'a2', title: '짧은 것 먼저', tag: 'SJF', text: '길이를 모른다. 긴 일이 굶는다' },
        ],
        [
          {
            id: 'a3',
            title: '돌아가며 조금씩',
            tag: '라운드 로빈',
            text: '타임 슬라이스만큼',
            tone: 'accent',
          },
          { id: 'a4', title: '급한 것 먼저', tag: '우선순위', text: '굶지 않게 에이징' },
        ],
      ],
    },
  ],
  edges: [
    { from: 'rq', to: 'pick' },
    { from: 'pick', to: 'run', label: '컨텍스트 스위칭' },
    { from: 'run', to: 'io', label: '기다릴 일이 생기면' },
    { from: 'run', to: 'end', label: '다 했으면' },
    { from: 'run', to: 'rq', label: '시간이 다 됐으면(선점)', back: true },
    { from: 'io', to: 'rq', label: '돌아오면 다시 줄로', back: true, side: 'left' },
  ],
};

const APART: IStage[] = [
  {
    title: '실제 운영체제',
    rows: [
      {
        parts: [
          { title: '행동을 보고 순위를 바꾼다', tag: 'MLFQ' },
          { title: '가장 적게 쓴 것부터', tag: 'CFS → EEVDF', text: '리눅스', tone: 'link' },
        ],
      },
    ],
  },
  {
    title: '중간에 빼앗을 수 있나',
    rows: [
      {
        parts: [
          { title: '스스로 놓을 때까지', tag: '비선점' },
          { title: '타이머로 멈춘다', tag: '선점', text: '대부분 이 방식', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '급한 일이 막히는 사고',
    rows: [
      {
        chain: true,
        parts: [
          { title: '하가 자물쇠를 쥐고 있다', tag: '우선순위 역전' },
          { title: '하의 순위를 잠깐 올린다', tag: '우선순위 상속', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '한가한데 느릴 때',
    rows: [
      {
        parts: [
          {
            title: '0.1초마다 나눠 준 몫을 다 쓰면 세워 둔다',
            tag: '스로틀링',
            text: '컨테이너의 CPU 한도',
            tone: 'accent',
          },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
