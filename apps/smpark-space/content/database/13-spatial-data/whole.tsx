import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '지도책에 적기',
      rows: [
        [{ id: 'crs', ask: true, title: '우리 책의 눈금인가?', tag: 'SRID' }],
        [
          { id: 'set', title: '이름표만 붙인다', tag: 'ST_SetSRID', text: '숫자는 그대로' },
          { id: 'tr', title: '옮겨 적는다', tag: 'ST_Transform', text: '숫자를 다시 계산' },
        ],
        [
          {
            id: 'geom',
            title: '점, 선, 면으로 저장',
            tag: '지오메트리',
            text: '가로 먼저, 세로 다음',
          },
        ],
        [
          {
            id: 'idx',
            title: '찾아보기 지도를 만든다',
            tag: 'GiST',
            text: '모양을 감싸는 네모로',
            tone: 'accent',
          },
        ],
      ],
    },
    {
      title: '찾기',
      rows: [
        [{ id: 'q', ask: true, title: '무엇을 묻나?' }],
        [
          { id: 'near', title: '500m 안', tag: 'ST_DWithin' },
          { id: 'in', title: '어느 땅 안', tag: 'ST_Covers', text: '담장 위도 안' },
          { id: 'knn', title: '가까운 다섯 곳', tag: 'KNN', text: '차면 멈춘다' },
        ],
        [{ id: 'box', title: '네모로 거른다', tag: '바운딩 박스', text: '빠르지만 대충' }],
        [
          {
            id: 'exact',
            title: '남은 것만 자로 잰다',
            tag: 'geography',
            text: '둥근 지구 위의 미터',
            tone: 'link',
          },
        ],
      ],
    },
    {
      title: '보여 주기',
      rows: [
        [{ id: 'many', ask: true, title: '화면에 점이 너무 많나?' }],
        [
          { id: 'clu', title: '묶어서 숫자로', tag: '클러스터링', text: '구역마다 미리 세어' },
          { id: 'raw', title: '보이는 만큼만 그대로', tag: 'GeoJSON', tone: 'link' },
        ],
        [{ id: 'heavy', ask: true, title: '면의 모양이 무거운가?' }],
        [
          {
            id: 'thin',
            title: '꼭짓점을 솎는다',
            tag: '단순화',
            text: '자릿수도 줄인다',
            tone: 'accent',
          },
          { id: 'zip', title: '접어서 보낸다', tag: 'gzip · Brotli', text: '내용은 그대로' },
        ],
        [
          {
            id: 'draw',
            title: '꼭짓점을 이어 그린다',
            tag: '폴리곤',
            text: '예전 것은 떼고',
            tone: 'link',
          },
        ],
      ],
    },
  ],
  edges: [
    { from: 'crs', to: 'set', label: '표시만 없다' },
    { from: 'crs', to: 'tr', label: '다르다' },
    { from: 'set', to: 'geom' },
    { from: 'tr', to: 'geom' },
    { from: 'geom', to: 'idx' },
    { from: 'idx', to: 'q' },
    { from: 'q', to: 'near' },
    { from: 'q', to: 'in' },
    { from: 'q', to: 'knn' },
    { from: 'near', to: 'box' },
    { from: 'in', to: 'box' },
    { from: 'box', to: 'exact' },
    { from: 'exact', to: 'many' },
    { from: 'knn', to: 'many' },
    { from: 'many', to: 'clu', label: '그렇다' },
    { from: 'many', to: 'raw', label: '아니다' },
    { from: 'raw', to: 'heavy' },
    { from: 'heavy', to: 'thin', label: '그렇다' },
    { from: 'heavy', to: 'zip', label: '아니다' },
    { from: 'thin', to: 'zip' },
    { from: 'zip', to: 'draw' },
  ],
};

const APART: IStage[] = [
  {
    title: '자주 만나는 지도책',
    rows: [
      {
        parts: [
          { title: 'GPS와 저장', tag: '4326', text: '눈금이 도' },
          { title: '웹 지도 화면', tag: '3857', text: '거리가 늘어난다' },
        ],
      },
      { parts: [{ title: '국내 지적도', tag: '5186', text: '눈금이 미터', tone: 'link' }] },
    ],
  },
  {
    title: '찾아보기를 만드는 다른 방법',
    rows: [
      {
        parts: [
          { title: '네모 칸 번호', tag: '지오해시' },
          { title: '육각형 칸 번호', tag: 'H3', text: '칸마다 세기에 좋다' },
        ],
      },
    ],
  },
  {
    title: '도형이 많을 때',
    rows: [
      {
        parts: [
          { title: '지도를 조각내어 보낸다', tag: '벡터 타일', text: '저장해 두고 다시 쓴다' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
