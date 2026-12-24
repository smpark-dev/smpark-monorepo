import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '먼저 적는다',
      rows: [
        [{ id: 'od', title: '금액을 서버가 셈해 적는다', tag: '주문 저장', text: '결제 대기' }],
        [
          {
            id: 'au',
            title: '손님이 인증한다',
            tag: '결제창(PG)',
            text: '카드 번호는 우리에게 안 온다',
          },
        ],
        [{ id: 'q1', title: '적은 금액과 같나?', tag: '금액 검증', ask: true }],
        [
          {
            id: 'bad',
            title: '멈춘다',
            tag: '승인 안 함',
            text: '누가 고친 것일 수 있다',
            tone: 'accent',
          },
        ],
      ],
    },
    {
      title: '번호를 붙여 부탁한다',
      rows: [
        [
          {
            id: 'ap',
            title: '"승인 중"을 적고 부른다',
            tag: '승인 요청',
            text: '멱등성 키를 붙인다',
            tone: 'link',
          },
        ],
        [{ id: 'q2', title: '답이 왔나?', ask: true }],
        [
          { id: 'dn', title: '적는다', tag: '결제 완료, 실패' },
          {
            id: 'un',
            title: '"확인 필요"로 둔다',
            tag: '결과 모름',
            text: '실패라고 적지 않는다',
            tone: 'accent',
          },
        ],
      ],
    },
    {
      title: '확정하고 맞춘다',
      rows: [
        [
          {
            id: 'ask',
            title: '"71번 됐습니까?"',
            tag: '결과 조회',
            text: '웹훅으로도 듣는다',
            tone: 'link',
          },
        ],
        [
          {
            id: 'rc',
            title: '저녁에 한 줄씩 맞춘다',
            tag: '대사',
            text: '코드가 틀려도 알아챈다',
            tone: 'link',
          },
        ],
      ],
    },
  ],
  edges: [
    { from: 'od', to: 'au' },
    { from: 'au', to: 'q1' },
    { from: 'q1', to: 'bad', label: '다르다' },
    { from: 'q1', to: 'ap', label: '같다' },
    { from: 'ap', to: 'q2' },
    { from: 'q2', to: 'dn', label: '왔다' },
    { from: 'q2', to: 'un', label: '안 왔다' },
    { from: 'un', to: 'ask' },
    { from: 'dn', to: 'rc' },
    { from: 'ask', to: 'rc' },
  ],
};

const APART: IStage[] = [
  {
    title: '길을 지키기',
    from: [2],
    rows: [
      {
        parts: [
          { title: '정해진 길로만 바꾼다', tag: '상태 기계' },
          { title: '지금 상태를 조건으로', tag: '조건부 UPDATE', text: '두 번 눌러도 한 번' },
        ],
      },
    ],
  },
  {
    title: '저쪽이 알려 줄 때',
    from: [3],
    rows: [
      {
        parts: [
          { title: '진짜인가', tag: '서명 확인' },
          { title: '또 왔나', tag: '중복 처리', text: '알림 번호' },
        ],
      },
    ],
  },
  {
    title: '어긋났을 때',
    rows: [
      {
        parts: [
          { title: '결제됐는데 재고가 없다', tag: '보상(사가)', text: '취소도 될 때까지' },
          { title: '움직임을 쌓아 적는다', tag: '원장', text: '한 거래의 합은 0' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
