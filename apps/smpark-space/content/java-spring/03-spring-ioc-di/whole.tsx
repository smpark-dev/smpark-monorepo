import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '필요한 것을 적는다',
      rows: [
        [{ id: 'how', title: '누가 만든 클래스인가?', ask: true }],
        [
          { id: 'comp', title: '내가 쓴 클래스', tag: '@Component', text: '컴포넌트 스캔' },
          { id: 'bean', title: '남이 만든 클래스', tag: '@Bean', text: '@Configuration 안에' },
        ],
      ],
    },
    {
      title: '소품팀',
      rows: [
        [
          {
            id: 'ctx',
            title: '흐름을 스프링이 쥔다',
            tag: 'IoC, 제어의 역전',
            text: '스프링 컨테이너(ApplicationContext)',
            tone: 'link',
          },
        ],
        [{ id: 'many', title: '같은 타입이 여럿인가?', ask: true }],
        [
          { id: 'pick', title: '하나를 짚는다', tag: '@Primary, @Qualifier' },
          {
            id: 'inj',
            title: '만들어 넣어 준다',
            tag: '의존성 주입(DI)',
            text: '생성자 주입',
            tone: 'link',
          },
        ],
        [{ id: 'post', title: '준비시킨다', tag: '@PostConstruct' }],
        [{ id: 'prox', title: '필요하면 감싼다', tag: '프록시', text: '다음 장' }],
      ],
    },
    {
      title: '공연하고 정리한다',
      rows: [
        [
          {
            id: 'use',
            title: '하나를 모두가 쓴다',
            tag: '싱글톤 빈',
            text: '요청 값을 필드에 두지 않는다',
            tone: 'accent',
          },
        ],
        [{ id: 'pre', title: '정리한다', tag: '@PreDestroy' }],
      ],
    },
  ],
  edges: [
    { from: 'how', to: 'comp', label: '나' },
    { from: 'how', to: 'bean', label: '라이브러리' },
    { from: 'comp', to: 'ctx' },
    { from: 'bean', to: 'ctx' },
    { from: 'ctx', to: 'many' },
    { from: 'many', to: 'pick', label: '그렇다' },
    { from: 'many', to: 'inj', label: '아니다' },
    { from: 'pick', to: 'inj' },
    { from: 'inj', to: 'post' },
    { from: 'post', to: 'prox' },
    { from: 'prox', to: 'use' },
    { from: 'use', to: 'pre' },
  ],
};

const APART: IStage[] = [
  {
    title: '생성자로 받으면 좋은 점',
    rows: [
      {
        parts: [
          { title: '빠뜨릴 수 없다', tag: '뜰 때 안다' },
          { title: '안 바뀐다', tag: 'final' },
          { title: '가짜를 넣는다', tag: 'new로 테스트' },
        ],
      },
    ],
  },
  {
    title: '빈은 몇 개인가',
    rows: [
      {
        parts: [
          { title: '하나', tag: '싱글톤 스코프', text: '기본값', tone: 'link' },
          { title: '달랄 때마다', tag: 'prototype', text: '정리는 스스로' },
          { title: '요청마다', tag: 'request' },
        ],
      },
    ],
  },
  {
    title: '서로가 서로를 필요로 하면',
    rows: [
      {
        parts: [
          { title: '뜨다가 멈춘다', tag: '순환 참조', tone: 'accent' },
          { title: '함께 쓰는 부분을 뺀다', tag: '제3의 클래스' },
        ],
      },
    ],
  },
  {
    title: '스프링 부트가 해 주는 것',
    rows: [
      {
        parts: [
          { title: '라이브러리가 있으면 켠다', tag: '자동 설정', text: '@ConditionalOnClass' },
        ],
      },
      { parts: [{ title: '내가 빈을 만들면 비킨다', tag: '@ConditionalOnMissingBean' }] },
    ],
  },
  {
    title: '첫날부터 일하게 차려 준다',
    rows: [
      {
        parts: [
          { title: '맞는 버전끼리 묶었다', tag: '스타터', text: '하나만 넣으면 된다' },
          { title: '서버까지 담았다', tag: '내장 톰캣', text: 'java -jar로 실행' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
