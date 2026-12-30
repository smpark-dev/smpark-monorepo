import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '앱에서 부탁한다',
      rows: [
        [{ id: 'q1', title: '길을 누가 정하나?', ask: true }],
        [
          {
            id: 'mybatis',
            title: '길을 적은 쪽지를 준다',
            tag: 'MyBatis',
            text: 'SQL은 내가 쓴다',
            tone: 'link',
          },
          {
            id: 'jpa',
            title: '목적지만 말한다',
            tag: 'JPA',
            text: 'SQL을 만들어 준다',
            tone: 'link',
          },
        ],
      ],
    },
    {
      title: '기사가 준비한다',
      rows: [
        [
          {
            id: 'dynamic',
            title: '채워진 조건만 붙인다',
            tag: '동적 SQL',
            text: '모두 비면 전체가 된다',
          },
          {
            id: 'trunk',
            title: '바뀐 것을 트렁크에 모은다',
            tag: '영속성 컨텍스트',
            text: '아직 보내지 않았다',
          },
        ],
        [
          {
            id: 'bind',
            title: '값은 봉투에 넣는다',
            tag: '#{}',
            text: '문장과 따로 간다',
          },
          { id: 'flush', title: '짐을 내린다', tag: '플러시', text: '커밋 직전이나 부를 때' },
        ],
      ],
    },
    {
      title: 'DB까지 달린다',
      rows: [
        [
          {
            id: 'jdbc',
            title: '연결을 빌려 문장을 보낸다',
            tag: 'JDBC',
            text: '둘 다 여기로 모인다',
          },
        ],
        [
          {
            id: 'commit',
            title: '함께 끝맺거나 함께 되돌린다',
            tag: '트랜잭션',
            text: '두 도구가 같은 연결을 쓴다',
            tone: 'link',
          },
        ],
      ],
    },
  ],
  edges: [
    { from: 'q1', to: 'mybatis', label: '내가' },
    { from: 'q1', to: 'jpa', label: '도구가' },
    { from: 'mybatis', to: 'dynamic' },
    { from: 'jpa', to: 'trunk' },
    { from: 'dynamic', to: 'bind' },
    { from: 'trunk', to: 'flush' },
    { from: 'bind', to: 'jdbc' },
    { from: 'flush', to: 'jdbc' },
    { from: 'jdbc', to: 'commit' },
  ],
};

const APART: IStage[] = [
  {
    title: '조심할 것',
    from: [2],
    rows: [
      {
        parts: [
          {
            title: '글자를 그대로 이어 붙인다',
            tag: '${}',
            text: '칸 이름만, 정해 둔 것 중에서',
            tone: 'accent',
          },
          {
            title: '손님의 글이 명령이 된다',
            tag: 'SQL 인젝션',
            text: '값에는 늘 봉투를 쓴다',
            tone: 'accent',
          },
        ],
      },
      {
        parts: [
          { title: '하나마다 또 묻는다', tag: 'N+1', text: '어느 도구에서나 생긴다' },
          { title: '옛 값으로 덮어쓴다', text: '같은 줄을 두 길로 고치면' },
        ],
      },
    ],
  },
  {
    title: '무엇을 고르나',
    from: [1],
    rows: [
      {
        parts: [
          { title: '통계와 정산이 많다', text: '길을 적어 주는 편이 쉽다' },
          { title: '저장하고 고치는 규칙이 많다', tag: 'ORM', text: '객체에 규칙을 모은다' },
        ],
      },
    ],
  },
  {
    title: '일꾼과 그릇',
    from: [1],
    rows: [
      {
        parts: [
          { title: 'DB에 다녀오는 일꾼', tag: 'DAO', text: '매퍼, 리포지토리' },
          { title: '실어 나르는 그릇', tag: 'DTO', text: '필요한 칸만 담는다' },
        ],
      },
      {
        parts: [
          { title: '값이 같으면 같다', tag: 'VO', text: '3,000원은 어디서나 3,000원' },
          { title: '번호가 같으면 같다', tag: '엔티티', text: 'DB의 한 줄과 짝' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
