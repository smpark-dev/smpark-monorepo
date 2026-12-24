import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '바깥: 판과 말',
      rows: [
        [
          {
            id: 'ad',
            title: '규칙이 정한 모양에 맞춘다',
            tag: '어댑터',
            text: '컨트롤러, DB 저장소',
          },
        ],
      ],
    },
    {
      title: '안쪽: 규칙이 정한다',
      rows: [
        [{ id: 'po', title: '필요한 모양을 적어 둔다', tag: '포트', text: '인터페이스' }],
        [{ id: 'uc', title: '한 가지 일을 이끈다', tag: '유스케이스', text: '주문하기' }],
        [
          {
            id: 'dm',
            title: '업무 규칙',
            tag: '도메인',
            text: '바깥의 이름이 나오지 않는다',
            tone: 'link',
          },
        ],
      ],
    },
    {
      title: '규칙책에 나오는 것',
      apart: true,
      rows: [
        [{ id: 'q1', title: '값이 바뀌어도 같은 것인가?', ask: true }],
        [
          { id: 'en', title: '번호로 알아본다', tag: '엔티티', text: '플레이어, 회원' },
          { id: 'vo', title: '값이 같으면 같다', tag: '값 객체', text: '만 원권, 이메일' },
        ],
        [
          {
            id: 'ag',
            title: '함께 규칙을 지킨다',
            tag: '애그리거트',
            text: '루트에게만 말을 건다',
            tone: 'link',
          },
        ],
        [
          {
            id: 'ev',
            title: '다른 덩어리에는 알린다',
            tag: '도메인 이벤트',
            text: '조금 뒤에 맞춘다',
          },
        ],
      ],
    },
    {
      title: '도메인 주도 설계의 시작',
      apart: true,
      rows: [
        [{ id: 'ul', title: '현업과 같은 말을 쓴다', tag: '유비쿼터스 언어' }],
        [{ id: 'q2', title: '말의 뜻이 달라지나?', ask: true }],
        [
          { id: 'sm', title: '한 모델로 둔다', tag: '그대로' },
          { id: 'bc', title: '경계를 긋는다', tag: '바운디드 컨텍스트', tone: 'link' },
        ],
      ],
    },
  ],
  edges: [
    { from: 'ad', to: 'po', label: '맞춘다' },
    { from: 'po', to: 'uc' },
    { from: 'uc', to: 'dm', label: '부른다' },
    { from: 'q1', to: 'en', label: '그렇다' },
    { from: 'q1', to: 'vo', label: '아니다' },
    { from: 'en', to: 'ag' },
    { from: 'vo', to: 'ag' },
    { from: 'ag', to: 'ev' },
    { from: 'ul', to: 'q2' },
    { from: 'q2', to: 'sm', label: '아니다' },
    { from: 'q2', to: 'bc', label: '그렇다' },
  ],
};

const APART: IStage[] = [
  {
    title: '같은 생각, 다른 이름',
    rows: [
      {
        parts: [
          { title: '안쪽으로만 향한다', tag: '클린 아키텍처' },
          { title: '꽂는 자리로 그린다', tag: '헥사고날 아키텍처' },
          { title: '바탕이 되는 원칙', tag: '의존 역전' },
        ],
      },
    ],
  },
  {
    title: '과하지 않게',
    rows: [
      {
        parts: [
          { title: '저장하고 꺼내기가 전부', tag: '계층형 구조' },
          {
            title: '칸만 있고 규칙이 없다',
            tag: '빈약한 도메인 모델',
            text: '규칙이 겹칠 때 옮긴다',
            tone: 'accent',
          },
        ],
      },
      {
        parts: [
          { title: '외부의 말을 옮긴다', tag: '부패 방지 계층' },
          { title: '어디에도 어색한 규칙', tag: '도메인 서비스' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
