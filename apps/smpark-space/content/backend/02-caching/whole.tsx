import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '읽을 때',
      rows: [
        [{ id: 'req', title: '손님이 책을 찾는다', tag: '요청' }],
        [{ id: 'c', title: '안내대에 있나?', tag: 'Redis', text: '메모리라 빠르다', ask: true }],
        [
          { id: 'hit', title: '바로 준다', tag: '캐시 적중', tone: 'link' },
          { id: 'miss', title: '서고에서 찾는다', tag: '캐시 미스', text: 'DB까지 간다' },
        ],
        [
          { id: 'give', title: '손님에게 준다', tag: '응답' },
          {
            id: 'put',
            title: '복사본을 둔다',
            tag: 'Cache-Aside',
            text: '유통기한(TTL)을 적는다',
            tone: 'accent',
          },
        ],
      ],
    },
    {
      title: '원본이 바뀔 때',
      apart: true,
      rows: [
        [
          { id: 'w1', title: '원본을 먼저 고친다', tag: 'DB' },
          {
            id: 'w2',
            title: '복사본을 버린다',
            tag: '캐시 무효화',
            text: '고치지 말고 지운다',
            tone: 'accent',
          },
        ],
        [
          {
            id: 'w3',
            title: '놓쳐도 언젠가 버려진다',
            tag: 'TTL',
            text: '그래서 모든 복사본에 적는다',
          },
        ],
      ],
    },
    {
      title: '인기 책의 복사본이 사라진 순간',
      apart: true,
      rows: [
        [{ id: 'st', title: '모두 서고로 몰린다', tag: '캐시 스탬피드', tone: 'accent' }],
        [
          { id: 's1', title: '한 명만 다녀온다', tag: '잠금' },
          { id: 's2', title: '흩어 놓는다', tag: '유통기한' },
          { id: 's3', title: '미리 갱신', tag: '만료 전에' },
        ],
      ],
    },
  ],
  edges: [
    { from: 'req', to: 'c' },
    { from: 'c', to: 'hit', label: '있다' },
    { from: 'c', to: 'miss', label: '없다' },
    { from: 'hit', to: 'give' },
    { from: 'miss', to: 'put' },
    { from: 'put', to: 'give' },
    { from: 'put', to: 'c', label: '다음 손님은 여기서', back: true },
    { from: 'w1', to: 'w2' },
    { from: 'w2', to: 'w3', label: '지우지 못했더라도' },
    { from: 'st', to: 's1' },
    { from: 'st', to: 's2' },
    { from: 'st', to: 's3' },
  ],
};

const APART: IStage[] = [
  {
    title: '무엇을 복사해 둘까',
    rows: [
      {
        parts: [
          {
            title: '자주 읽고, 잘 안 바뀌고, 가져오기 비싼 것',
            tag: '캐시',
            text: '느리면 먼저 인덱스부터 본다',
            tone: 'link',
          },
        ],
      },
    ],
  },
  {
    title: '안내대가 꽉 차면',
    rows: [{ parts: [{ title: '오래 안 본 것부터 치운다', tag: '축출 (LRU)' }] }],
  },
  {
    title: '안내대에 두는 그릇',
    rows: [
      {
        parts: [
          { title: '칸이 여럿인 표', tag: 'Hash', text: '회원 정보, 세션' },
          { title: '겹치지 않는 모음', tag: 'Set', text: '좋아요 누른 사람' },
        ],
      },
      {
        parts: [
          {
            title: '늘 점수 순으로 서 있다',
            tag: 'Sorted Set',
            text: '순위표, 대기 순번',
            tone: 'accent',
          },
          { title: '차례로 꺼내는 줄', tag: 'List', text: '간단한 대기열' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
