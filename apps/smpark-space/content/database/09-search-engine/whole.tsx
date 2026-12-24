import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '카드를 만든다',
      rows: [
        [
          {
            id: 'db',
            title: '요리책이 원본이다',
            tag: '관계형 DB',
            text: '트랜잭션은 여기서. 검색은 사본',
          },
        ],
        [
          {
            id: 'sy',
            title: '바뀐 것을 옮겨 적는다',
            tag: '아웃박스, CDC',
            text: '버전으로 새것만',
          },
        ],
        [
          {
            id: 'an',
            title: '재료 이름을 하나로 맞춘다',
            tag: '분석기',
            text: '한국어는 형태소 분석',
            tone: 'link',
          },
        ],
        [
          {
            id: 'ix',
            title: '재료마다 카드를 만든다',
            tag: '역색인',
            text: '낱말 → 문서 목록',
            tone: 'link',
          },
        ],
      ],
    },
    {
      title: '요리를 찾는다',
      apart: true,
      rows: [
        [{ id: 'qy', title: '찾는 말도 똑같이 다듬는다', tag: '같은 분석기' }],
        [{ id: 'mt', title: '카드를 겹쳐 본다', tag: '교집합', text: '카드 길이만큼만 본다' }],
        [{ id: 'fl', title: '조건에 안 맞으면 뺀다', tag: '필터', text: '점수를 매기지 않는다' }],
        [
          {
            id: 'sc',
            title: '어울리는 순서로 놓는다',
            tag: 'BM25',
            text: '드문 말, 횟수, 글 길이',
            tone: 'link',
          },
        ],
      ],
    },
  ],
  edges: [
    { from: 'db', to: 'sy' },
    { from: 'sy', to: 'an' },
    { from: 'an', to: 'ix' },
    { from: 'qy', to: 'mt' },
    { from: 'mt', to: 'fl' },
    { from: 'fl', to: 'sc' },
    { from: 'ix', to: 'mt', label: '카드를 본다' },
  ],
};

const APART: IStage[] = [
  {
    title: '왜 필요한가',
    rows: [
      {
        parts: [
          { title: '가운데 글자로 찾기', tag: 'LIKE', text: '인덱스를 못 쓴다', tone: 'accent' },
          { title: '앞글자부터 정렬', tag: 'B-Tree' },
        ],
      },
    ],
  },
  {
    title: '사전에 없는 말',
    from: [1],
    rows: [
      {
        parts: [
          { title: '글자를 겹쳐 자른다', tag: 'n-gram', text: '엉뚱한 것도 맞는다' },
          { title: '이름을 직접 더한다', tag: '사용자 사전' },
        ],
      },
    ],
  },
  {
    title: '카드를 다시 만들 때',
    from: [1],
    rows: [
      {
        parts: [
          { title: '가리키는 곳만 바꾼다', tag: '별명(alias)', text: '바로 되돌릴 수 있다' },
          { title: '옮길 때까지 늦다', tag: '약 1초 뒤 반영' },
        ],
      },
    ],
  },
  {
    title: '잘 찾나',
    rows: [
      {
        parts: [
          { title: '보여 준 것 중 맞는 비율', tag: '정밀도' },
          { title: '맞는 것 중 보여 준 비율', tag: '재현율' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
