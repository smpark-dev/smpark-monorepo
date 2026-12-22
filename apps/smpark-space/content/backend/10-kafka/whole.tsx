import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '끼운다',
      rows: [
        [{ id: 'pr', title: '새 신문을 맨 뒤에', tag: '로그', text: '중간을 안 고친다' }],
        [{ id: 'ky', title: '같은 주문은 같은 묶음으로', tag: '키', text: '고르게 나뉘는 것으로' }],
        [
          {
            id: 'pt',
            title: '묶음을 나눈다',
            tag: '토픽과 파티션',
            text: '순서는 이 안에서만',
            tone: 'link',
          },
        ],
        [
          {
            id: 'q1',
            title: '사본 둘 이상에 적혔나?',
            tag: 'acks=all',
            text: 'min.insync.replicas=2',
            ask: true,
          },
        ],
        [
          {
            id: 'rj',
            title: '받지 않는다',
            tag: '쓰기 거절',
            text: '잃는 것보다 낫다',
            tone: 'accent',
          },
        ],
      ],
    },
    {
      title: '읽는다',
      rows: [
        [
          {
            id: 'cg',
            title: '팀이 묶음을 나눠 맡는다',
            tag: '컨슈머 그룹',
            text: '묶음 하나에 한 명',
            tone: 'link',
          },
        ],
        [{ id: 'wk', title: '읽고 일한다', tag: '처리' }],
        [{ id: 'q2', title: '잘 됐나?', ask: true }],
        [
          {
            id: 'cm',
            title: '책갈피를 옮긴다',
            tag: '오프셋 커밋',
            text: '앞에서 꺼지면 한 번 더',
          },
          { id: 'dl', title: '옆으로 뺀다', tag: 'DLQ', text: '순서는 포기', tone: 'accent' },
        ],
      ],
    },
  ],
  edges: [
    { from: 'pr', to: 'ky' },
    { from: 'ky', to: 'pt' },
    { from: 'pt', to: 'q1' },
    { from: 'q1', to: 'rj', label: '아니다' },
    { from: 'q1', to: 'cg', label: '그렇다' },
    { from: 'cg', to: 'wk' },
    { from: 'wk', to: 'q2' },
    { from: 'q2', to: 'cm', label: '됐다' },
    { from: 'q2', to: 'dl', label: '계속 안 된다' },
  ],
};

const APART: IStage[] = [
  {
    title: '남아 있어서 되는 일',
    rows: [
      {
        parts: [
          { title: '책갈피를 앞으로', tag: '다시 읽기' },
          {
            title: '읽었든 아니든 치운다',
            tag: '보존 기간',
            text: '너무 오래 멈추면 잃는다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '나눠 맡기',
    from: [2],
    rows: [
      {
        parts: [
          { title: '나가고 들어오면 다시 나눈다', tag: '리밸런스', text: '잠깐 멈춘다' },
          { title: '얼마나 밀렸나', tag: '랙', text: '계속 느는지 본다' },
        ],
      },
    ],
  },
  {
    title: '어디까지 믿을까',
    from: [2],
    rows: [
      {
        parts: [
          { title: '두 번 할 수 있다', tag: '최소 한 번', text: '받는 쪽이 견딘다' },
          { title: '카프카 안에서만', tag: '정확히 한 번', text: '이메일은 아니다' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
