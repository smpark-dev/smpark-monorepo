import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '준비한다',
      rows: [
        [{ id: 'pick', title: '사진 세 장을 고른다', tag: '프로젝트 정리', text: '둘은 깊게' }],
        [{ id: 'deep3', ask: true, title: '왜요? 어긋나면요? 멈추면요?', tag: '세 번 깊이 묻기' }],
        [
          { id: 'fix', title: '더 공부하거나 뺀다', tag: '이력서 고치기', tone: 'accent' },
          { id: 'keep', title: '적어 둔다', tag: '이력서에 남기기', tone: 'link' },
        ],
      ],
    },
    {
      title: '면접장에서',
      rows: [
        [
          {
            id: 'intro',
            title: '누구, 자신 있는 것, 왜 여기',
            tag: '1분 자기소개',
            text: '다음 질문이 된다',
          },
        ],
        [{ id: 'proj', title: '누구의 어떤 불편', tag: '프로젝트 2분', text: '내 몫과 결과' }],
        [{ id: 'know', ask: true, title: '아는 것을 묻나?' }],
        [
          {
            id: 'star',
            title: '견주고 고른 과정',
            tag: 'STAR',
            text: '한 일을 가장 길게',
            tone: 'link',
          },
          {
            id: 'dont',
            title: '짐작과 확인할 방법',
            tag: '모르는 질문',
            text: '아는 척하지 않는다',
          },
        ],
        [{ id: 'rev', title: '함께 일하는 모습을 묻는다', tag: '역질문', tone: 'accent' }],
      ],
    },
  ],
  edges: [
    { from: 'pick', to: 'deep3' },
    { from: 'deep3', to: 'fix', label: '막힌다' },
    { from: 'deep3', to: 'keep', label: '견딘다' },
    { from: 'keep', to: 'intro', label: '면접 날' },
    { from: 'intro', to: 'proj' },
    { from: 'proj', to: 'know' },
    { from: 'know', to: 'star', label: '그렇다' },
    { from: 'know', to: 'dont', label: '아니다' },
    { from: 'star', to: 'rev' },
    { from: 'dont', to: 'rev' },
    { from: 'fix', to: 'deep3', label: '다시', back: true, side: 'left' },
  ],
};

const APART: IStage[] = [
  {
    title: 'STAR의 네 칸',
    rows: [
      {
        parts: [
          { title: '어떤 때였나', tag: 'Situation' },
          { title: '무엇을 맡았나', tag: 'Task' },
        ],
      },
      {
        parts: [
          { title: '내가 한 일', tag: 'Action', text: '견준 것과 고른 까닭', tone: 'link' },
          { title: '달라진 것', tag: 'Result', text: '숫자, 배운 것' },
        ],
      },
    ],
  },
  {
    title: '기술마다 한 줄씩',
    rows: [
      {
        parts: [
          { title: '고른 것과 견준 것', tag: '선택' },
          { title: '포기한 것', tag: '트레이드오프' },
          { title: '언제 바꿀까', tag: '다음 단계' },
        ],
      },
    ],
  },
  {
    title: '이어서 묻는 것',
    rows: [
      {
        parts: [
          { title: '약한 곳을 아나', tag: '다시 한다면' },
          { title: '가장 먼저 막힐 곳', tag: '열 배가 되면' },
        ],
      },
    ],
  },
  {
    title: '조심할 것',
    rows: [
      {
        parts: [
          { title: '전 회사 흉', tag: '이직 사유', text: '가려는 까닭을 말한다', tone: 'accent' },
          { title: '고객과 매출', tag: '회사 비밀', text: '줄여서 말한다', tone: 'accent' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
