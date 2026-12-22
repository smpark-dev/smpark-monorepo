import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '무엇이 모자라나',
      rows: [
        [
          {
            id: 'q',
            title: '어디가 힘든가?',
            tag: '부하',
            text: '느린 쿼리는 이미 고쳤다',
            ask: true,
          },
        ],
        [
          { id: 'rd', title: '보는 손님이 많다', tag: '읽기' },
          { id: 'big', title: '장부 하나가 두껍다', tag: '큰 테이블' },
          { id: 'wr', title: '고치는 손님이 많다', tag: '쓰기, 용량', tone: 'accent' },
        ],
      ],
    },
    {
      title: '알맞은 방법',
      rows: [
        [
          { id: 'rep', title: '사본을 둔다', tag: '복제', text: '주 서버 → 복제본', tone: 'link' },
          { id: 'part', title: '서랍을 나눈다', tag: '파티셔닝', text: '한 서버 안에서' },
          { id: 'sh', title: '지역 등기소로', tag: '샤딩', text: '여러 서버로', tone: 'accent' },
        ],
        [
          { id: 'lag', title: '방금 고친 것은 본소에서', tag: '복제 지연' },
          { id: 'drop', title: '오래된 서랍은 통째로', tag: '삭제, 보관' },
          { id: 'key', title: '무엇으로 나눌까', tag: '샤드 키', text: '고르게' },
        ],
      ],
    },
    {
      title: '본소가 답이 없다',
      apart: true,
      rows: [
        [
          {
            id: 'dead',
            title: '정말 죽었나?',
            tag: '장애 조치',
            text: '밖에서는 모른다',
            ask: true,
          },
        ],
        [
          { id: 'vote', title: '절반 넘게 동의하면 사본을 본소로', tag: '과반 투표' },
          {
            id: 'fence',
            title: '옛 본소는 손을 떼게',
            tag: '펜싱',
            text: '본소가 둘이 되지 않게',
            tone: 'accent',
          },
        ],
      ],
    },
  ],
  edges: [
    { from: 'q', to: 'rd' },
    { from: 'q', to: 'big' },
    { from: 'q', to: 'wr' },
    { from: 'rd', to: 'rep' },
    { from: 'big', to: 'part' },
    { from: 'wr', to: 'sh' },
    { from: 'rep', to: 'lag' },
    { from: 'part', to: 'drop' },
    { from: 'sh', to: 'key' },
    { from: 'dead', to: 'vote' },
    { from: 'dead', to: 'fence' },
  ],
};

const APART: IStage[] = [
  {
    title: '나누기 전에 먼저',
    rows: [
      {
        parts: [
          { title: '느린 쿼리', tag: '인덱스' },
          { title: '읽기 줄이기', tag: '캐시' },
          { title: '큰 건물로', tag: '스케일 업' },
        ],
      },
    ],
  },
  {
    title: '언제 됐다고 할까',
    rows: [
      {
        parts: [
          { title: '적자마자', tag: '비동기 복제', text: '마지막 몇 줄을 잃을 수 있다' },
          { title: '사본도 받으면', tag: '동기 복제', text: '쓰기가 느리다' },
        ],
      },
    ],
  },
  {
    title: '지역으로 나누면 잃는 것',
    rows: [
      {
        parts: [
          { title: '여러 곳에 물어 합친다', tag: '샤드를 넘는 조인' },
          { title: '번호가 겹친다', tag: '전역 고유 id' },
          { title: '다시 나누기', tag: '리샤딩' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
