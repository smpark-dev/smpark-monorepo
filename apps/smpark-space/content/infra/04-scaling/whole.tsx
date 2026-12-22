import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '줄이 길어졌다',
      rows: [
        [{ id: 'b', title: '어디가 막혔나?', tag: '병목 찾기', text: '먼저 잰다', ask: true }],
      ],
    },
    {
      title: '계산대가 모자라다',
      rows: [
        [
          {
            id: 'up',
            title: '더 빠른 한 대',
            tag: '스케일 업',
            text: '쉽다. 한계가 있고 꺼지면 모두 멈춘다',
          },
          {
            id: 'out',
            title: '여러 대',
            tag: '스케일 아웃',
            text: '고장에 강하다',
            tone: 'accent',
          },
        ],
        [
          {
            id: 'sl',
            title: '손님을 기억하지 않는다',
            tag: '무상태',
            text: '세션은 Redis, 사진은 객체 저장소에',
            tone: 'accent',
          },
        ],
        [{ id: 'lb', title: '손님을 나눈다', tag: '로드 밸런서', tone: 'link' }],
        [
          {
            id: 'as',
            title: '알아서 늘고 준다',
            tag: '오토스케일링',
            text: '최소·최대·기준. CPU만 보지 말고 요청 수, 밀린 작업도',
          },
        ],
      ],
    },
    {
      title: '하나뿐인 창고 DB: 차례로 푼다',
      rows: [
        [
          { id: 'd1', title: '묻는 법', tag: '인덱스' },
          { id: 'd2', title: '덜 묻기', tag: '캐시' },
          { id: 'd3', title: '문 관리', tag: '연결 풀러' },
        ],
        [
          { id: 'd4', title: '읽기 나누기', tag: '읽기 복제본', text: '조금 늦을 수 있다' },
          { id: 'd5', title: '마지막에', tag: '샤딩', text: '되돌리기 어렵다' },
        ],
      ],
    },
  ],
  edges: [
    { from: 'b', to: 'up', label: '서버' },
    { from: 'b', to: 'out', label: '서버' },
    { from: 'b', to: 'd1', label: 'DB', side: 'left' },
    { from: 'out', to: 'sl' },
    { from: 'sl', to: 'lb' },
    { from: 'lb', to: 'as' },
    { from: 'as', to: 'b', label: '늘렸더니 다음 줄이 생긴다', back: true },
    { from: 'd1', to: 'd2' },
    { from: 'd2', to: 'd3' },
    { from: 'd3', to: 'd4', label: '그래도 모자라면' },
    { from: 'd4', to: 'd5' },
  ],
};

const APART: IStage[] = [
  {
    title: '갑자기 10배가 몰리면',
    rows: [
      {
        parts: [
          { title: '받을 만큼만 받는다', tag: '요청 제한 · 대기열' },
          { title: '켜지는 데 시간이 든다', tag: '콜드 스타트', text: '행사 전에는 미리' },
        ],
      },
      {
        parts: [
          { title: '화면 파일은 가까운 데서', tag: 'CDN' },
          { title: '안 급한 일은 나중에', tag: '메시지 큐' },
        ],
      },
    ],
  },
  {
    title: '몇 대가 필요할까',
    rows: [
      {
        parts: [
          { title: '오는 수 × 머무는 시간', tag: '리틀의 법칙', text: '느려져도 모자라진다' },
          { title: '미리 가짜 손님을 보낸다', tag: '부하 테스트', text: '어디서 무너지나' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
