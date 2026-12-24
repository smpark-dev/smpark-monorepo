import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '꺼내 온다',
      rows: [
        [{ id: 'q0', title: '책상에 이미 있나?', tag: '영속성 컨텍스트', ask: true }],
        [
          {
            id: 'same',
            title: '그것을 준다',
            tag: '같은 객체',
            text: 'DB에 안 간다',
            tone: 'link',
          },
          { id: 'db', title: '보관소에서 꺼낸다', tag: 'SELECT', text: '복사본(스냅샷)도 뜬다' },
        ],
      ],
    },
    {
      title: '이어진 것',
      rows: [
        [{ id: 'lazy', title: '쪽지를 열었나?', tag: '지연 로딩', text: '프록시', ask: true }],
        [
          { id: 'no', title: '그대로 둔다', tag: '쿼리 없음' },
          { id: 'open', title: '책상이 아직 있나?', ask: true },
        ],
        [
          { id: 'err', title: '못 가져온다', tag: '준영속', text: '예외가 난다', tone: 'accent' },
          { id: 'more', title: '그때 가져온다', tag: '쿼리 한 번 더' },
        ],
      ],
    },
    {
      title: '고치고 반영한다',
      rows: [
        [{ id: 'ed', title: '책상에서 고친다', tag: '영속 엔티티', text: 'save 없이' }],
        [{ id: 'dc', title: '복사본과 다른가?', tag: '변경 감지', ask: true }],
        [
          { id: 'none', title: '아무것도 안 한다' },
          {
            id: 'fl',
            title: 'UPDATE를 보낸다',
            tag: '플러시',
            text: '커밋 직전, JPQL 직전',
            tone: 'link',
          },
        ],
      ],
    },
    {
      title: '열한 번 뛰어가기: N+1',
      apart: true,
      rows: [
        [
          { id: 'n1', title: '목록을 한 번 가져온다', tag: '1번' },
          { id: 'n2', title: '하나마다 또 가져온다', tag: 'N번', tone: 'accent' },
        ],
        [{ id: 'n3', title: '목록(컬렉션)인가?', ask: true }],
        [
          { id: 'n4', title: '한 번에 가져온다', tag: '페치 조인' },
          { id: 'n5', title: '묶어서 가져온다', tag: '배치 크기', text: 'IN 쿼리', tone: 'link' },
        ],
      ],
    },
  ],
  edges: [
    { from: 'q0', to: 'same', label: '있다' },
    { from: 'q0', to: 'db', label: '없다' },
    { from: 'same', to: 'lazy' },
    { from: 'db', to: 'lazy' },
    { from: 'lazy', to: 'no', label: '아니다' },
    { from: 'lazy', to: 'open', label: '열었다' },
    { from: 'open', to: 'err', label: '치웠다' },
    { from: 'open', to: 'more', label: '있다' },
    { from: 'no', to: 'ed' },
    { from: 'more', to: 'ed' },
    { from: 'ed', to: 'dc' },
    { from: 'dc', to: 'none', label: '같다' },
    { from: 'dc', to: 'fl', label: '다르다' },
    { from: 'n1', to: 'n2' },
    { from: 'n2', to: 'n3' },
    { from: 'n3', to: 'n4', label: '아니다' },
    { from: 'n3', to: 'n5', label: '그렇다' },
  ],
};

const APART: IStage[] = [
  {
    title: '이름 셋',
    rows: [
      {
        parts: [
          { title: '표준 규칙', tag: 'JPA', text: 'ORM의 표준' },
          { title: '구현체', tag: '하이버네이트' },
          { title: '편의 도구', tag: '스프링 데이터 JPA' },
        ],
      },
    ],
  },
  {
    title: '책상을 치운 뒤 쪽지를 열면',
    rows: [
      {
        parts: [
          {
            title: '필요한 것은 안에서 가져온다',
            tag: 'LazyInitializationException',
            text: 'DTO로 내보낸다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '둘이 같은 원고를 고치면',
    rows: [
      { parts: [{ title: '뒤에 온 사람이 덮지 않게', tag: '낙관적 잠금', text: '@Version' }] },
    ],
  },
  {
    title: '책상을 거치지 않는 것',
    rows: [
      {
        parts: [
          { title: '한꺼번에 고친다', tag: '벌크 쿼리', text: '뒤에 비운다', tone: 'accent' },
          { title: '화면용으로 바로', tag: 'DTO 조회' },
        ],
      },
    ],
  },
  {
    title: '누가 외래 키를 정하나',
    rows: [
      {
        parts: [
          { title: '외래 키가 있는 쪽', tag: '연관관계의 주인', text: '@ManyToOne' },
          { title: '읽기만 하는 쪽', tag: 'mappedBy' },
        ],
      },
    ],
  },
  {
    title: '책상을 언제 치우나',
    rows: [
      {
        parts: [
          {
            title: '응답이 나갈 때까지 둔다',
            tag: 'OSIV',
            text: '커넥션을 오래 쥔다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '원고의 번호는 누가',
    rows: [
      {
        parts: [
          { title: '넣어 봐야 안다', tag: 'IDENTITY', text: '모아서 못 넣는다', tone: 'accent' },
          { title: '번호표를 먼저 뽑는다', tag: 'SEQUENCE', text: '모아서 넣을 수 있다' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
