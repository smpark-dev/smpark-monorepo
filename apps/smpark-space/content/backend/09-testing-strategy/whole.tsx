import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    { title: '무엇을 볼까', rows: [[{ id: 'q1', title: '무엇이 틀릴 수 있나?', ask: true }]] },
    {
      title: '어디서 볼까',
      rows: [
        [
          { id: 'un', title: '혼자 대본을 읽는다', tag: '단위 테스트', text: '빠르다. 많이' },
          {
            id: 'it',
            title: '진짜 무대에서 맞춘다',
            tag: '통합 테스트',
            text: 'Testcontainers',
            tone: 'link',
          },
          { id: 'ct', title: '들어오는 때를 적는다', tag: '계약 테스트', text: '배포 전에 안다' },
        ],
        [{ id: 'e2', title: '처음부터 끝까지 한다', tag: 'E2E', text: '돈이 걸린 길 하나만' }],
      ],
    },
    {
      title: '깨졌다',
      rows: [
        [{ id: 'q2', title: '다시 돌려도 깨지나?', ask: true }],
        [
          {
            id: 'bug',
            title: '깨지는 테스트로 붙잡는다',
            tag: '재현',
            text: '그다음 고친다',
            tone: 'link',
          },
          {
            id: 'fl',
            title: '까닭을 찾는다',
            tag: '가끔 깨지는 테스트',
            text: '시간, 시각, 남은 데이터',
            tone: 'accent',
          },
        ],
      ],
    },
  ],
  edges: [
    { from: 'q1', to: 'un', label: '규칙' },
    { from: 'q1', to: 'it', label: 'DB, HTTP' },
    { from: 'q1', to: 'ct', label: '남의 서버' },
    { from: 'un', to: 'e2' },
    { from: 'it', to: 'e2' },
    { from: 'ct', to: 'e2' },
    { from: 'e2', to: 'q2' },
    { from: 'q2', to: 'bug', label: '늘' },
    { from: 'q2', to: 'fl', label: '가끔' },
  ],
};

const APART: IStage[] = [
  {
    title: '바깥 회사는 대역으로',
    from: [2],
    rows: [
      {
        parts: [
          { title: '안 된다고 한다', tag: '거절' },
          { title: '저쪽이 고장 났다', tag: '오류', text: '500' },
        ],
      },
      {
        parts: [
          { title: '답이 안 온다', tag: '지연', text: '정한 시간에 끊나' },
          { title: '됐는지 모른다', tag: '결과 불명', text: '두 번 결제 안 되나', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '대역을 어디까지',
    rows: [
      {
        parts: [
          { title: '바깥과의 경계에만', tag: '테스트 대역' },
          {
            title: '내 코드끼리 바꾸면',
            tag: '구현에 묶임',
            text: '정리만 해도 깨진다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '함께 볼 것',
    rows: [
      {
        parts: [
          { title: '한꺼번에 눌러 본다', tag: '동시성 테스트', text: '연결은 여러 개' },
          { title: '안 본 곳을 찾는다', tag: '커버리지', text: '목표가 아니다' },
        ],
      },
    ],
  },
  {
    title: '대역마다 맡는 일',
    rows: [
      {
        parts: [
          { title: '정해 둔 답을 준다', tag: '스텁', text: '결과를 본다' },
          {
            title: '부른 모습을 확인한다',
            tag: '목',
            text: '부른 것이 곧 결과일 때',
            tone: 'accent',
          },
        ],
      },
      {
        parts: [
          { title: '불린 것을 적어 둔다', tag: '스파이', text: '몇 번 보냈나' },
          { title: '간단하지만 진짜로 돈다', tag: '페이크', text: '메모리 저장소' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
