import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '뒷방',
      rows: [
        [
          {
            id: 'load',
            title: '상자째 부린다',
            tag: 'COPY',
            text: '칸은 모두 글자로 받는다',
            tone: 'link',
          },
        ],
        [{ id: 'q1', title: '형식이 맞나?', ask: true }],
        [
          { id: 'bad', title: '틀린 줄을 모아 알린다', text: '매대는 그대로다', tone: 'accent' },
          {
            id: 'compare',
            title: '지금 값과 다른 것만 고른다',
            tag: 'IS DISTINCT FROM',
            text: '빈칸도 값으로 친다',
          },
        ],
      ],
    },
    {
      title: '점장의 책상',
      rows: [
        [
          {
            id: 'preview',
            title: '몇 줄이 바뀌는지 보인다',
            tag: '미리 보기',
            text: '옛 값과 새 값을 적은 차이 표',
          },
        ],
        [{ id: 'q2', title: '평소만큼 바뀌나?', ask: true }],
        [
          { id: 'stop', title: '멈추고 버린다', text: '다른 파일이거나 잘렸다', tone: 'accent' },
          { id: 'ok', title: '넣으라고 한다', text: '보여 준 차이 그대로' },
        ],
      ],
    },
    {
      title: '매대',
      rows: [
        [{ id: 'q3', title: '아직 옛 값 그대로인가?', ask: true }],
        [
          { id: 'skip', title: '건너뛰고 알린다', tag: '낙관적 잠금', text: '그사이 누가 고쳤다' },
          { id: 'change', title: '새 값으로 간다', tag: 'UPDATE' },
        ],
        [
          {
            id: 'commit',
            title: '통로 하나를 끝맺는다',
            tag: '트랜잭션',
            text: '이때 손님에게 한꺼번에 보인다',
            tone: 'link',
          },
        ],
      ],
    },
    {
      title: '다 갈고 나서',
      rows: [
        [
          {
            id: 'keep',
            title: '뗀 가격표를 모아 둔다',
            tag: '되돌리기',
            text: '새 값 그대로인 것만 도로 붙인다',
          },
          { id: 'stats', title: '표본을 다시 뽑는다', tag: 'ANALYZE', text: '엉뚱한 길을 막는다' },
        ],
      ],
    },
  ],
  edges: [
    { from: 'load', to: 'q1' },
    { from: 'q1', to: 'bad', label: '아니요' },
    { from: 'q1', to: 'compare', label: '예' },
    { from: 'compare', to: 'preview' },
    { from: 'preview', to: 'q2' },
    { from: 'q2', to: 'stop', label: '아니요' },
    { from: 'q2', to: 'ok', label: '예' },
    { from: 'ok', to: 'q3' },
    { from: 'q3', to: 'skip', label: '아니요' },
    { from: 'q3', to: 'change', label: '예' },
    { from: 'skip', to: 'commit' },
    { from: 'change', to: 'commit' },
    { from: 'commit', to: 'q3', label: '다음 통로', back: true, side: 'left' },
    { from: 'commit', to: 'keep' },
    { from: 'commit', to: 'stats' },
  ],
};

const APART: IStage[] = [
  {
    title: '뒷방을 어떻게 꾸미나',
    from: [1],
    rows: [
      {
        parts: [
          {
            title: '잠깐 쓰는 표',
            tag: '스테이징 표',
            text: '걸리면 버리고 다시 받는다',
            tone: 'link',
          },
          { title: '일지를 안 적는다', tag: 'UNLOGGED', text: '꺼지면 비워진다' },
        ],
      },
      {
        parts: [
          { title: '파일은 흘려 읽는다', tag: '스트리밍', text: '커져도 메모리는 그대로' },
          { title: '한 줄씩은 왕복이 는다', text: '못 쓰면 1,000줄씩 묶는다' },
        ],
      },
    ],
  },
  {
    title: '빈칸과 빠진 물건',
    from: [1],
    rows: [
      {
        parts: [
          { title: '비어 있다', tag: 'NULL', text: '모름이면 지금 값을 지킨다' },
          { title: '목록에 없다', text: '바로 지우지 않고 센다' },
        ],
      },
    ],
  },
  {
    title: '모두 덮어쓰면',
    from: [1],
    rows: [
      {
        parts: [
          { title: '옛 줄이 남는다', tag: '죽은 줄', text: '표가 두 배가 된다' },
          { title: '일지가 는다', tag: 'WAL', text: '복제도 그만큼 받는다' },
        ],
      },
      {
        parts: [
          { title: '번호만 앞서 간다', tag: 'UPSERT', text: '새 줄이 없어도 뽑는다' },
          { title: '언제 바뀌었는지 모른다', text: '고친 시각이 모두 오늘' },
        ],
      },
    ],
  },
  {
    title: '누가 돌리나',
    from: [3],
    rows: [
      {
        parts: [
          { title: '접수만 하고 답한다', tag: '메시지 큐', text: '일은 뒤에서 일꾼이' },
          { title: '두 번 돌려도 같다', tag: '멱등성', text: '"올려라"가 아니라 "얼마로"' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
