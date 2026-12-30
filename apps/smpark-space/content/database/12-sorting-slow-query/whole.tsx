import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '먼저 잰다',
      rows: [
        [
          {
            id: 'measure',
            title: '읽은 쪽수를 본다',
            tag: 'EXPLAIN (ANALYZE, BUFFERS)',
            text: '시간은 메모리에 따라 흔들린다',
          },
        ],
      ],
    },
    {
      title: '줄을 세운다',
      rows: [
        [{ id: 'q1', title: '그 순서의 명부가 있나?', ask: true }],
        [
          {
            id: 'idx',
            title: '위에서 스무 줄만',
            tag: '인덱스 순서',
            text: '칸 차례, 방향, 빈 값의 자리',
            tone: 'link',
          },
          {
            id: 'inc',
            title: '같은 값끼리만 다시',
            tag: '증분 정렬',
            text: '묶음이 크면 느리다',
          },
          {
            id: 'top',
            title: '스무 명만 데리고 다닌다',
            tag: '상위 N 정렬',
            text: '힙에 담는다. 모두 보기는 한다',
          },
        ],
      ],
    },
    {
      title: '가방을 챙긴다',
      rows: [
        [
          {
            id: 'attach',
            title: '뽑힌 줄에만 붙인다',
            tag: '지연 조인',
            text: '빼는 조건은 안쪽, 순서는 바깥에도',
          },
        ],
      ],
    },
    {
      title: '옛 답과 대조한다',
      rows: [
        [{ id: 'q2', title: '순서까지 같은가?', ask: true }],
        [
          {
            id: 'prod',
            title: '운영에서 다시 잰다',
            tag: '식은 캐시',
            text: '연습 DB의 시간은 짐작이다',
          },
        ],
      ],
    },
  ],
  edges: [
    { from: 'measure', to: 'q1' },
    { from: 'q1', to: 'idx', label: '있다' },
    { from: 'q1', to: 'inc', label: '앞 칸만' },
    { from: 'q1', to: 'top', label: '없다' },
    { from: 'idx', to: 'attach' },
    { from: 'inc', to: 'attach' },
    { from: 'top', to: 'attach' },
    { from: 'attach', to: 'q2' },
    { from: 'q2', to: 'prod', label: '같다' },
    { from: 'q2', to: 'attach', label: '다르다', back: true, side: 'left' },
    { from: 'prod', to: 'measure', label: '아직 느리면', back: true, side: 'right' },
  ],
};

const APART: IStage[] = [
  {
    title: '순서에서 놓치는 것',
    from: [2],
    rows: [
      {
        parts: [
          { title: '빈 값은 어디에', tag: 'NULLS LAST', text: 'PostgreSQL은 가장 큰 값' },
          { title: '같은 값이면 번호로', tag: '동점 규칙', text: '없으면 두 번 나온다' },
        ],
      },
    ],
  },
  {
    title: '명부에 없는 순서',
    from: [2],
    rows: [
      {
        parts: [
          { title: '계산한 결과를 세워 둔다', tag: '식 인덱스', tone: 'link' },
          { title: '미리 더해 적어 둔다', tag: '요약 표', text: '다음 계산까지 옛 값' },
        ],
      },
      {
        parts: [{ title: '다른 표에서 출발하거나 기간을 좁힌다' }],
      },
    ],
  },
  {
    title: '쪽수를 줄이는 길',
    from: [1, 4],
    rows: [
      {
        parts: [
          { title: 'DB가 쓰는 메모리', tag: '버퍼 풀' },
          { title: '운영체제가 쓰는 메모리', tag: '페이지 캐시' },
        ],
      },
      {
        parts: [
          { title: '본문을 펴지 않는다', tag: '커버링 인덱스', text: '흩어진 줄에 크게 듣는다' },
        ],
      },
    ],
  },
  {
    title: '뒤쪽 쪽과 전체 건수',
    from: [2],
    rows: [
      {
        parts: [
          { title: '본 것 다음부터', tag: '커서', text: '큰 OFFSET 대신' },
          { title: '한 줄 더 가져와 본다', tag: 'LIMIT 21', text: '끝까지 세지 않는다' },
        ],
      },
    ],
  },
  {
    title: '정렬 칸을 받을 때',
    rows: [
      {
        parts: [
          {
            title: '그대로 이어 붙인다',
            tag: 'SQL 인젝션',
            text: '줄의 순서로도 값이 샌다',
            tone: 'accent',
          },
          {
            title: '적어 둔 이름만 받는다',
            tag: '허용 목록',
            text: '칸 이름은 바인딩이 안 된다',
            tone: 'link',
          },
        ],
      },
      {
        parts: [{ title: '글자의 순서 규칙', tag: '콜레이션', text: '글자로 적은 10은 2보다 앞' }],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
