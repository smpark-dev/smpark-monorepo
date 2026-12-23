import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    { title: '무엇을 검사하나', rows: [[{ id: 'q1', title: '계산이나 규칙인가?', ask: true }]] },
    {
      title: '띄울 만큼만',
      rows: [
        [
          {
            id: 'u',
            title: '객체를 직접 만든다',
            tag: '단위 테스트',
            text: '몇 밀리초',
            tone: 'link',
          },
          { id: 'q2', title: '한 층이면 보이나?', ask: true },
        ],
        [
          { id: 'sl', title: '그 층만 띄운다', tag: '슬라이스 테스트' },
          { id: 'full', title: '모두 띄운다', tag: '통합 테스트', text: '@SpringBootTest' },
        ],
      ],
    },
    {
      title: '스프링을 띄울 때마다',
      rows: [
        [{ id: 'cq', title: '설정이 똑같은가?', tag: '컨텍스트 캐시', ask: true }],
        [
          { id: 're', title: '다시 쓴다', tag: '한 번만 뜬다', tone: 'link' },
          {
            id: 'nw',
            title: '새로 띄운다',
            tag: '@MockitoBean 조합',
            text: '@DirtiesContext',
            tone: 'accent',
          },
        ],
      ],
    },
    {
      title: '테스트에 @Transactional이 있으면',
      apart: true,
      rows: [
        [{ id: 't1', title: '서비스가 함께 들어간다', tag: '테스트의 트랜잭션' }],
        [
          {
            id: 't2',
            title: '끝나면 되돌린다',
            tag: '롤백',
            text: '치울 필요가 없다',
            tone: 'link',
          },
          {
            id: 't3',
            title: '빠진 것이 가려진다',
            tag: '서비스의 @Transactional',
            text: '운영에서 틀린다',
            tone: 'accent',
          },
        ],
      ],
    },
  ],
  edges: [
    { from: 'q1', to: 'u', label: '그렇다' },
    { from: 'q1', to: 'q2', label: '아니다' },
    { from: 'q2', to: 'sl', label: '그렇다' },
    { from: 'q2', to: 'full', label: '아니다' },
    { from: 'sl', to: 'cq' },
    { from: 'full', to: 'cq' },
    { from: 'cq', to: 're', label: '그렇다' },
    { from: 'cq', to: 'nw', label: '다르다' },
    { from: 't1', to: 't2' },
    { from: 't1', to: 't3' },
  ],
};

const APART: IStage[] = [
  {
    title: '한 층만 띄우기',
    rows: [
      {
        parts: [
          {
            title: '주소, JSON, 권한',
            tag: '@WebMvcTest',
            text: 'MockMvc. 시큐리티 설정은 @Import',
          },
          { title: '쿼리와 매핑', tag: '@DataJpaTest', text: 'flush 뒤 다시 조회' },
        ],
      },
    ],
  },
  {
    title: '진짜와 가짜',
    rows: [
      {
        parts: [
          { title: '운영과 같은 DB', tag: 'Testcontainers' },
          { title: '바깥 API', tag: 'WireMock' },
          { title: '느린 바깥 것만', tag: '가짜(mock)' },
        ],
      },
    ],
  },
  {
    title: '가끔 실패한다면',
    rows: [
      {
        parts: [
          { title: '시각을 고정한다', tag: 'Clock' },
          { title: '될 때까지 기다린다', tag: 'Awaitility' },
          { title: '시작할 때 비운다', tag: '데이터 정리' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
