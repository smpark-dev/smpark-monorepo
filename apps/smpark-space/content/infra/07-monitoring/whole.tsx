import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '무슨 일이 생겼다',
      rows: [
        [
          {
            id: 'al',
            title: '경고음',
            tag: '알림',
            text: '손님이 겪는 증상일 때만',
            tone: 'accent',
          },
        ],
        [{ id: 'm', title: '계기판을 본다', tag: '지표', text: '지연, 트래픽, 오류, 포화' }],
        [{ id: 'q', title: '방금 바꾼 것이 있나?', ask: true }],
        [
          { id: 'rb', title: '먼저 되돌린다', tag: '롤백' },
          { id: 'tr', title: '어디서 막혔나', tag: '분산 추적', text: '추적 ID로 잇는다' },
        ],
        [
          {
            id: 'lg',
            title: '왜 그랬나',
            tag: '구조화된 로그',
            text: '요청 ID로 한 건만 뽑는다',
            tone: 'link',
          },
        ],
        [{ id: 'fix', title: '고치고 다시 본다', text: '다음을 위해 적어 둔다' }],
      ],
    },
  ],
  edges: [
    { from: 'al', to: 'm' },
    { from: 'm', to: 'q' },
    { from: 'q', to: 'rb', label: '있다' },
    { from: 'q', to: 'tr', label: '없다' },
    { from: 'tr', to: 'lg' },
    { from: 'rb', to: 'lg', label: '급한 불을 끈 뒤', side: 'left' },
    { from: 'lg', to: 'fix' },
    { from: 'fix', to: 'm', label: '나아졌나', back: true },
  ],
};

const APART: IStage[] = [
  {
    title: '숫자를 볼 때',
    rows: [
      {
        parts: [
          { title: '평균에 속지 않는다', tag: 'p95, p99', text: '백분위수', tone: 'accent' },
          { title: '적지 않는다', tag: '비밀번호, 토큰' },
          { title: '셋을 함께', tag: '관측 가능성', text: 'OpenTelemetry' },
        ],
      },
    ],
  },
  {
    title: '얼마나 안정적이어야 하나',
    rows: [
      {
        chain: true,
        parts: [
          { title: '재는 것', tag: 'SLI' },
          { title: '목표', tag: 'SLO', text: '30일 99.9%' },
          { title: '남은 실패', tag: '에러 예산', text: '한 달 약 43분', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '모두 남기면 비싸다',
    rows: [
      {
        chain: true,
        parts: [
          { title: '일부만 남긴다', tag: '샘플링' },
          { title: '실패하고 느린 것은 꼭', tag: '도착한 뒤에 고르기', tone: 'accent' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
