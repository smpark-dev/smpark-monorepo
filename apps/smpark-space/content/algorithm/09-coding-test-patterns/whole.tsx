import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '증상을 듣는다',
      rows: [
        [{ id: 'in', title: '입력과 출력을 되묻는다', tag: '빈 값, 음수, 중복', tone: 'link' }],
        [{ id: 'n', title: 'n이 20 안팎인가?', tag: '시간 복잡도', ask: true }],
      ],
    },
    {
      title: '공구를 고른다',
      rows: [
        [
          { id: 'bt', title: '고르고 되돌린다', tag: '백트래킹', text: '안 될 길은 접는다' },
          { id: 'seg', title: '이어진 구간인가?', ask: true },
        ],
        [
          { id: 'q3', title: '정렬됐고 짝을 찾나?', ask: true },
          { id: 'mono', title: '늘리면 값도 커지나?', tag: '음수가 없다', ask: true },
        ],
        [
          { id: 'oth', title: '말투로 고른다', text: '아래 표' },
          { id: 'tp', title: '양쪽에서 좁힌다', tag: '투 포인터', text: 'O(n)' },
        ],
        [
          { id: 'sw', title: '창문을 민다', tag: '슬라이딩 윈도', text: 'O(n)' },
          {
            id: 'ps',
            title: '미리 더해 둔다',
            tag: '누적 합',
            text: '해시와 함께',
            tone: 'accent',
          },
        ],
      ],
    },
    {
      title: '어느 공구를 썼든 확인한다',
      apart: true,
      rows: [
        [
          {
            id: 'chk',
            title: '비었을 때, 하나, 모두 같을 때',
            tag: '경계값',
            text: '복잡도로 마무리',
            tone: 'link',
          },
        ],
      ],
    },
  ],
  edges: [
    { from: 'in', to: 'n' },
    { from: 'n', to: 'bt', label: '그렇다' },
    { from: 'n', to: 'seg', label: '아니다' },
    { from: 'seg', to: 'q3', label: '아니다' },
    { from: 'seg', to: 'mono', label: '그렇다' },
    { from: 'q3', to: 'oth', label: '아니다' },
    { from: 'q3', to: 'tp', label: '그렇다' },
    { from: 'mono', to: 'sw', label: '그렇다' },
    { from: 'mono', to: 'ps', label: '아니다' },
  ],
};

const APART: IStage[] = [
  {
    title: '말투로 고르는 공구',
    rows: [
      {
        parts: [
          { title: '본 적이 있나', tag: '해시 테이블' },
          { title: '짝 맞추기', tag: '스택' },
          { title: '적어도 얼마', tag: '이진 탐색' },
        ],
      },
      {
        parts: [
          { title: '상위 K개', tag: '힙' },
          { title: '최소 몇 번에', tag: 'BFS' },
          { title: '몇 가지, 최소 비용', tag: '동적 계획법' },
        ],
      },
    ],
  },
  {
    title: '막혔을 때',
    rows: [
      {
        parts: [
          { title: '가장 단순한 방법을 말한다', tag: '완전 탐색' },
          { title: '되풀이하는 일을 찾는다', tag: '그것을 없앤다', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '자주 하는 실수',
    rows: [
      {
        parts: [
          { title: '베끼지 않고 담기', tag: '[...picked]' },
          { title: '맨 앞 구간을 놓침', tag: '{0: 1}' },
          { title: '뒤로 간 왼쪽 끝', tag: 'abba', tone: 'accent' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
