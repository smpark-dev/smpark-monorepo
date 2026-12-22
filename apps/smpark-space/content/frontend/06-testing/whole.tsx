import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '테스트 하나의 모양',
      rows: [
        [
          { id: 'a1', title: '준비', tag: 'Arrange' },
          { id: 'a2', title: '실행', tag: 'Act' },
          { id: 'a3', title: '확인', tag: 'Assert', tone: 'accent' },
        ],
      ],
    },
    {
      title: '무엇으로 확인할까',
      rows: [
        [{ id: 'q', title: '어디까지 이어져야 드러나나?', ask: true }],
        [
          { id: 'u', title: '부품 하나', tag: '단위 테스트', text: '빠르고 어디인지 안다' },
          {
            id: 'i',
            title: '조립한 장치',
            tag: '통합 테스트',
            text: 'API 응답만 가짜로',
            tone: 'accent',
          },
          { id: 'e', title: '완성차 몰기', tag: 'E2E 테스트', text: '로그인, 결제만. 느리다' },
        ],
      ],
    },
    {
      title: '빨간불이 켜졌다',
      apart: true,
      rows: [
        [{ id: 'r', title: '다시 돌려도 빨간가?', text: '코드는 그대로', ask: true }],
        [
          { id: 'bug', title: '코드를 고친다', tag: '버그' },
          {
            id: 'fl',
            title: '기다림과 데이터를 본다',
            tag: '가끔 실패하는 테스트',
            tone: 'accent',
          },
        ],
        [
          { id: 'f1', title: '보일 때까지 기다리기', tag: '자동 대기', text: '3초 쉬기 대신' },
          { id: 'f2', title: '서로 섞이지 않게', tag: '데이터 격리' },
        ],
      ],
    },
  ],
  edges: [
    { from: 'a1', to: 'a2' },
    { from: 'a2', to: 'a3' },
    { from: 'q', to: 'u', label: '계산 하나' },
    { from: 'q', to: 'i', label: '화면 하나' },
    { from: 'q', to: 'e', label: '전체' },
    { from: 'r', to: 'bug', label: '늘 빨갛다' },
    { from: 'r', to: 'fl', label: '가끔만' },
    { from: 'fl', to: 'f1' },
    { from: 'fl', to: 'f2' },
  ],
};

const APART: IStage[] = [
  {
    title: '무엇을 볼까',
    rows: [
      {
        parts: [
          { title: '손님이 보는 것', tag: '역할과 label', text: 'getByRole' },
          {
            title: '속 구현',
            tag: 'state 이름',
            text: '바꾸면 깨진다. 보지 않는다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '가짜로 바꾸기',
    rows: [
      {
        parts: [
          { title: '경계에서만', tag: 'mock', text: 'MSW, 가짜 시계' },
          { title: '너무 많으면', text: '가짜와 맞는지만 확인하게 된다', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '숫자에 속지 않기',
    rows: [
      {
        parts: [
          { title: '돌려 본 줄의 비율', tag: '커버리지', text: '보조 지표' },
          {
            title: '일부러 망가뜨려 본다',
            tag: '뮤테이션 테스트',
            text: '빨개져야 진짜',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '가짜가 진짜와 달라질 때',
    rows: [
      {
        chain: true,
        parts: [
          { title: '서버의 문서에서 타입을 뽑는다', tag: 'OpenAPI' },
          { title: '양쪽이 약속을 지키나 본다', tag: '계약 테스트', tone: 'accent' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
