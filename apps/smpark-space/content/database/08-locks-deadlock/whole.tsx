import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '도면을 잡는다',
      rows: [
        [{ id: 'q1', title: '고칠 것인가?', ask: true }],
        [
          { id: 'sel', title: '그냥 본다', tag: 'MVCC', text: '사본을 보니 안 기다린다' },
          { id: 'sh', title: '함께 펴 놓고 본다', tag: '공유 잠금', text: 'FOR SHARE' },
          {
            id: 'ex',
            title: '혼자 들고 고친다',
            tag: '배타 잠금',
            text: 'UPDATE, FOR UPDATE',
            tone: 'link',
          },
        ],
      ],
    },
    {
      title: '이미 누가 들고 있다면',
      rows: [
        [{ id: 'w', title: '차례를 기다린다', tag: '잠금 대기', text: '끝낼 때 풀린다' }],
        [{ id: 'q2', title: '서로 기다리나?', ask: true }],
        [
          { id: 'ok', title: '앞사람이 놓으면 받는다', tag: '커밋' },
          { id: 'dl', title: '고리가 됐다', tag: '데드락', text: '40P01, 1213', tone: 'accent' },
        ],
      ],
    },
    {
      title: '관리자가 한쪽을 돌려보낸다',
      rows: [
        [{ id: 'rb', title: '한 일을 모두 지운다', tag: '롤백' }],
        [{ id: 're', title: '간격을 두고 다시 한다', tag: '재시도', text: '처음부터 두세 번' }],
      ],
    },
  ],
  edges: [
    { from: 'q1', to: 'sel', label: '아니다' },
    { from: 'q1', to: 'sh' },
    { from: 'q1', to: 'ex', label: '그렇다' },
    { from: 'sh', to: 'w' },
    { from: 'ex', to: 'w' },
    { from: 'w', to: 'q2' },
    { from: 'q2', to: 'ok', label: '아니다' },
    { from: 'q2', to: 'dl', label: '그렇다' },
    { from: 'dl', to: 'rb' },
    { from: 'rb', to: 're' },
    { from: 're', to: 'q1', label: '처음부터', back: true, side: 'left' },
  ],
};

const APART: IStage[] = [
  {
    title: '어디까지 잠기나',
    from: [2],
    rows: [
      {
        parts: [
          {
            title: '훑은 자리가 모두',
            tag: '인덱스 없음',
            text: 'InnoDB는 넓게 잠긴다',
            tone: 'accent',
          },
          { title: '빈 칸에도 쪽지', tag: '갭 잠금', text: '사이에 못 넣는다' },
        ],
      },
      {
        parts: [
          { title: '행과 앞의 빈 칸', tag: '넥스트 키 잠금' },
          {
            title: '서랍장을 바꾼다',
            tag: 'ALTER TABLE',
            text: '뒤의 조회도 줄을 선다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '덜 생기게',
    rows: [
      {
        parts: [
          { title: '번호가 작은 것부터', tag: '같은 순서', text: 'ORDER BY id' },
          { title: '기다림에 한계', tag: 'lock_timeout' },
        ],
      },
      {
        parts: [
          { title: '바로 포기한다', tag: 'NOWAIT' },
          { title: '건너뛰고 다음 것', tag: 'SKIP LOCKED', text: '일을 나눠 집는다' },
        ],
      },
      {
        parts: [
          { title: '행 대신 이름표를 건다', tag: 'advisory lock', text: '잠글 행이 없을 때' },
        ],
      },
    ],
  },
  {
    title: '누가 막고 있나',
    rows: [
      {
        parts: [
          { title: 'PostgreSQL에서', tag: 'pg_blocking_pids' },
          {
            title: '열어 두고 논다',
            tag: 'idle in transaction',
            text: '바깥 답을 기다린다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
