import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '장부를 고친다',
      rows: [
        [{ id: 'upd', title: '줄을 긋고 새로 적는다', tag: 'MVCC', text: '먼저 보던 사람을 위해' }],
        [{ id: 'hotq', ask: true, title: '찾아보기에 없는 칸이고, 같은 쪽에 자리가 있나?' }],
        [
          { id: 'hot', title: '찾아보기는 그대로', tag: 'HOT', tone: 'link' },
          { id: 'allidx', title: '찾아보기를 모두 고친다', text: '많을수록 느리다' },
        ],
        [{ id: 'dead', title: '줄 그은 칸이 쌓인다', tag: '죽은 줄' }],
      ],
    },
    {
      title: '청소한다',
      rows: [
        [{ id: 'old', ask: true, title: '아직 보는 사람이 있나?' }],
        [
          { id: 'wait', title: '못 치운다', tag: '긴 트랜잭션' },
          { id: 'vac', title: '빈칸으로 만든다', tag: 'VACUUM', tone: 'accent' },
        ],
        [
          { id: 'bloat', title: '장부가 두꺼워진다', tag: '부풀음' },
          { id: 'vm', title: '깨끗한 쪽에 표시', tag: '가시성 맵', tone: 'link' },
        ],
        [
          { id: 'rewrite', title: '새로 옮겨 적는다', tag: 'REINDEX', text: '용량이 준다' },
          { id: 'ios', title: '본문을 안 펴도 된다', tag: '커버링 인덱스', text: 'Heap Fetches 0' },
        ],
      ],
    },
  ],
  edges: [
    { from: 'upd', to: 'hotq' },
    { from: 'hotq', to: 'hot', label: '그렇다' },
    { from: 'hotq', to: 'allidx', label: '아니다' },
    { from: 'hot', to: 'dead' },
    { from: 'allidx', to: 'dead' },
    { from: 'dead', to: 'old' },
    { from: 'old', to: 'wait', label: '있다' },
    { from: 'old', to: 'vac', label: '없다' },
    { from: 'wait', to: 'bloat' },
    { from: 'vac', to: 'vm' },
    { from: 'bloat', to: 'rewrite' },
    { from: 'vm', to: 'ios' },
  ],
};

const APART: IStage[] = [
  {
    title: '표지의 메모',
    rows: [
      {
        parts: [
          { title: '몇 줄쯤인지 적어 둔다', tag: '통계', text: '이것을 보고 길을 고른다' },
          { title: '메모를 새로 쓴다', tag: 'ANALYZE', text: '많이 넣은 뒤에는 직접' },
        ],
      },
    ],
  },
  {
    title: '찾아보기의 종류',
    rows: [
      {
        parts: [
          { title: '순서대로 적은 목록', tag: 'B-트리' },
          { title: '낱말마다 나온 줄', tag: 'GIN', text: 'JSON, 글자 일부' },
        ],
      },
      {
        parts: [
          { title: '몇 쪽은 언제 것', tag: 'BRIN', text: '시간순으로 쌓인 큰 표' },
          { title: '네모로 묶은 지도', tag: 'GiST', text: '위치와 기간' },
        ],
      },
      {
        parts: [
          { title: '고른 줄만 적는다', tag: '부분 인덱스', text: '대기 중인 것만', tone: 'link' },
        ],
      },
    ],
  },
  {
    title: '청소를 부르는 사람',
    rows: [
      {
        parts: [{ title: '20%가 쌓이면 저절로', tag: '자동 청소', text: '큰 표는 비율을 낮춘다' }],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
