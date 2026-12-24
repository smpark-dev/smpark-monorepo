import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '새 조리법 내기',
      rows: [[{ id: 'pr', title: '바꾼 코드를 올린다', tag: 'PR', text: '작게, 자주' }]],
    },
    {
      title: '자동 검사대: CI(지속적 통합)',
      rows: [
        [
          { id: 'c1', title: '빨리 끝나는 것부터', tag: '린트 · 타입 검사' },
          { id: 'c2', title: '맛 확인', tag: '테스트' },
          { id: 'c3', title: '조리 확인', tag: '빌드', tone: 'accent' },
        ],
        [
          {
            id: 'q',
            title: '모두 통과했나?',
            tag: '검사 결과',
            text: '방금 합친 것이 범인이라 찾기 쉽다',
            ask: true,
          },
        ],
      ],
    },
    {
      title: '한 번만 포장해서 옮긴다',
      rows: [
        [
          {
            id: 'art',
            title: '커밋 번호를 붙인다',
            tag: '빌드 결과물',
            text: '환경마다 다른 값은 환경 변수로 나중에',
            tone: 'accent',
          },
        ],
        [{ id: 'stg', title: '직원 시식', tag: '스테이징' }],
        [{ id: 'cd', title: '누가 내보내나?', tag: 'CD', ask: true }],
        [
          { id: 'man', title: '사람이 단추를 누른다', tag: '지속적 전달' },
          { id: 'auto', title: '통과하면 저절로', tag: '지속적 배포' },
        ],
        [{ id: 'prod', title: '손님상', tag: '운영', tone: 'link' }],
      ],
    },
  ],
  edges: [
    { from: 'pr', to: 'c1' },
    { from: 'c1', to: 'c2' },
    { from: 'c2', to: 'c3' },
    { from: 'c3', to: 'q' },
    { from: 'q', to: 'pr', label: '하나라도 실패', back: true, side: 'left' },
    { from: 'q', to: 'art', label: '통과하면 합친다' },
    { from: 'art', to: 'stg' },
    { from: 'stg', to: 'cd' },
    { from: 'cd', to: 'man' },
    { from: 'cd', to: 'auto' },
    { from: 'man', to: 'prod' },
    { from: 'auto', to: 'prod' },
  ],
};

const APART: IStage[] = [
  { title: '이 길 전체', rows: [{ parts: [{ title: '코드가 지나가는 길', tag: '파이프라인' }] }] },
  {
    title: '비밀 양념 지키기',
    rows: [
      {
        parts: [
          { title: '코드 밖에 따로', tag: '비밀값 관리', text: '짧게 쓰는 열쇠(OIDC)가 더 낫다' },
          { title: '확인 안 된 코드에는 열쇠가 없게', tag: 'PR 검사와 배포 분리', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '가져다 쓰는 기계',
    rows: [
      {
        parts: [
          {
            title: '꼬리표 대신 내용의 번호로',
            tag: '커밋 해시로 고정',
            text: '바꿔치기를 막는다',
          },
        ],
      },
    ],
  },
  {
    title: '파일에서는 이 줄',
    rows: [
      {
        parts: [
          { title: '한 번에 하나만 내보낸다', tag: 'concurrency', text: '옛 버전이 덮지 않게' },
          {
            title: '잠깐 쓰는 열쇠를 받는다',
            tag: 'OIDC',
            text: '저장해 두지 않는다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
