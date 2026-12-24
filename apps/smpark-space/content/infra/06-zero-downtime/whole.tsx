import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '바탕',
      rows: [
        [
          {
            id: 'base',
            title: '가게를 여러 칸으로',
            tag: '로드밸런서 + 여러 대',
            text: '상태 없는 서버. 세션은 Redis에',
            tone: 'link',
          },
        ],
        [{ id: 'q', title: '무엇이 가장 중요한가?', tag: '배포 방법', ask: true }],
      ],
    },
    {
      title: '바꾸는 방법',
      rows: [
        [
          { id: 'ro', title: '테이블 하나씩', tag: '롤링', text: '두 버전이 섞인다' },
          { id: 'bg', title: '옆 가게로 한 번에', tag: '블루-그린', text: '두 배 필요' },
          { id: 'ca', title: '일부에게 먼저', tag: '카나리', text: '지켜볼 도구 필요' },
        ],
      ],
    },
    {
      title: '서버 하나를 바꿀 때마다',
      rows: [
        [
          { id: 'off', title: '식사 중인 손님은 마치고', tag: '우아한 종료', text: 'SIGTERM' },
          { id: 'on', title: '준비가 끝나면 받는다', tag: '준비 상태 확인' },
        ],
        [{ id: 'ok', title: '손님이 괜찮은가?', tag: '지표 확인', ask: true }],
        [
          { id: 'done', title: '끝까지 바꾼다', tag: '배포 완료', tone: 'link' },
          { id: 'back', title: '이전 버전으로', tag: '롤백', tone: 'accent' },
        ],
      ],
    },
    {
      title: '창고(DB) 구조 바꾸기: 확장-축소',
      apart: true,
      rows: [
        [
          { id: 'd1', title: '새 칸을 더한다', tag: '늘리기' },
          { id: 'd2', title: '양쪽에 쓴다', tag: '옮기기' },
        ],
        [
          { id: 'd4', title: '옛 칸을 지운다', tag: '줄이기', tone: 'accent' },
          { id: 'd3', title: '새 칸을 읽는다', tag: '읽기 전환' },
        ],
      ],
    },
  ],
  edges: [
    { from: 'base', to: 'q' },
    { from: 'q', to: 'ro', label: '자원 아끼기' },
    { from: 'q', to: 'bg', label: '빨리 되돌리기' },
    { from: 'q', to: 'ca', label: '피해 줄이기' },
    { from: 'ro', to: 'off' },
    { from: 'bg', to: 'off' },
    { from: 'ca', to: 'off' },
    { from: 'off', to: 'on' },
    { from: 'on', to: 'ok' },
    { from: 'ok', to: 'done', label: '그렇다' },
    { from: 'ok', to: 'back', label: '나빠졌다' },
    { from: 'd1', to: 'd2' },
    { from: 'd2', to: 'd3' },
    { from: 'd3', to: 'd4' },
  ],
};

const APART: IStage[] = [
  {
    title: '올리는 때와 여는 때 나누기',
    rows: [{ parts: [{ title: '미리 올려 두고 나중에 켠다', tag: '기능 플래그' }] }],
  },
  {
    title: '끄는 순서',
    rows: [
      {
        parts: [
          { title: '소식이 퍼지게 기다린다', tag: 'preStop', text: '5초쯤' },
          { title: '하던 일을 마친다', tag: 'SIGTERM', text: '30초 안에', tone: 'accent' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
