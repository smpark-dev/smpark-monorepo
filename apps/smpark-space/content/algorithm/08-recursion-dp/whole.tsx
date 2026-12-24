import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '큰 문제를 받는다',
      rows: [[{ id: 'big', title: '40번째 계단까지 몇 가지?', tag: '문제', tone: 'link' }]],
    },
    {
      title: '더 작은 같은 문제로: 재귀',
      rows: [
        [{ id: 'stop', title: '바로 아는 답인가?', tag: '멈추는 조건', ask: true }],
        [
          { id: 'ans', title: '답을 준다', text: '1칸은 1가지' },
          { id: 'ask', title: '아래 두 사람에게 묻는다', tag: '재귀', text: '콜 스택에 쌓인다' },
        ],
        [{ id: 'ov', title: '같은 질문이 겹치나?', tag: '겹치는 부분 문제', ask: true }],
      ],
    },
    {
      title: '적어 둔다: 동적 계획법',
      rows: [
        [
          { id: 'dc', title: '그대로 합친다', tag: '분할 정복', text: '병합 정렬' },
          { id: 'deep', title: '깊이가 걱정되나?', ask: true },
        ],
        [
          {
            id: 'memo',
            title: '묻기 전에 칠판을 본다',
            tag: '메모이제이션',
            text: '필요한 것만 푼다',
            tone: 'link',
          },
          {
            id: 'tab',
            title: '아래부터 채운다',
            tag: '타뷸레이션',
            text: '두 칸만 남겨도 된다',
            tone: 'link',
          },
        ],
      ],
    },
    {
      title: '식을 세우는 순서',
      apart: true,
      rows: [
        [
          { id: 's1', title: '칸의 뜻을 문장으로', tag: 'dp[i]' },
          { id: 's2', title: '마지막 한 걸음', tag: '점화식' },
          { id: 's3', title: '바로 아는 칸', tag: 'dp[0]' },
        ],
        [{ id: 's4', title: '채우는 순서', text: '작은 것부터', tone: 'accent' }],
      ],
    },
    {
      title: '그때그때 고르기: 그리디',
      apart: true,
      rows: [
        [{ id: 'r1', title: '반례가 있나?', text: '작은 예로 확인', ask: true }],
        [
          { id: 'r2', title: '동적 계획법으로', tag: '동전 1, 3, 4원' },
          { id: 'r3', title: '그리디로', tag: '회의실 배정', tone: 'link' },
        ],
      ],
    },
  ],
  edges: [
    { from: 'big', to: 'stop' },
    { from: 'stop', to: 'ans', label: '그렇다' },
    { from: 'stop', to: 'ask', label: '아니다' },
    { from: 'ask', to: 'ov' },
    { from: 'ask', to: 'stop', label: '더 작게', back: true },
    { from: 'ov', to: 'dc', label: '아니다' },
    { from: 'ov', to: 'deep', label: '겹친다' },
    { from: 'deep', to: 'memo', label: '아니다' },
    { from: 'deep', to: 'tab', label: '그렇다' },
    { from: 's1', to: 's2' },
    { from: 's2', to: 's3' },
    { from: 's3', to: 's4' },
    { from: 'r1', to: 'r2', label: '있다' },
    { from: 'r1', to: 'r3', label: '없다' },
  ],
};

const APART: IStage[] = [
  {
    title: '날마다 쓰는 메모이제이션',
    rows: [
      {
        parts: [
          { title: '화면 계산', tag: 'useMemo' },
          { title: '응답 저장', tag: '캐시' },
          { title: '열쇠를 빠뜨리면', tag: '남의 답이 나온다', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '두 방향으로 늘어나는 표',
    rows: [
      { parts: [{ title: '글자 두 개 견주기', tag: '편집 거리', text: '넣기, 빼기, 바꾸기' }] },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
