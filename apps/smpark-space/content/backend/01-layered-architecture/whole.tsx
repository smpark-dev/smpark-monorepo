import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '홀',
    next: '확인한 주문을 전한다',
    rows: [
      {
        parts: [
          {
            title: '주문을 받고 음식을 내간다',
            tag: '컨트롤러',
            text: '요청 확인, 응답 모양',
            tone: 'link',
          },
        ],
      },
    ],
  },
  {
    title: '주방',
    next: '재료가 필요하면',
    rows: [
      {
        parts: [
          {
            title: '정해진 요리법대로',
            tag: '서비스',
            text: '우리 서비스만의 규칙',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '창고',
    next: '실제로 꺼내 온다',
    rows: [
      {
        parts: [
          { title: '꺼내고 채우는 일만', tag: '리포지토리', text: '어떤 DB인지는 여기만 안다' },
        ],
      },
    ],
  },
  { title: '냉장고', rows: [{ parts: [{ title: '재료가 들어 있는 곳', tag: 'DB' }] }] },
];

const APART: IStage[] = [
  {
    title: '왜 나눌까',
    rows: [
      {
        parts: [
          {
            title: '홀 → 주방 → 창고로만 부른다',
            tag: '계층형 구조',
            text: '한 곳을 고쳐도 덜 흔들린다',
            tone: 'accent',
          },
          { title: '대신', text: '작은 기능에도 파일이 늘어난다' },
        ],
      },
    ],
  },
  {
    title: '재료를 밖에서 넣어 주기',
    from: [2],
    rows: [
      {
        chain: true,
        parts: [
          { title: '필요한 부품을 받는다', tag: '의존성 주입' },
          {
            title: '시험할 때는 가짜로',
            tag: '테스트',
            text: '진짜 DB가 없어도 된다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '손님에게 줄 것만 담기',
    from: [1, 3],
    rows: [
      {
        chain: true,
        parts: [
          { title: 'DB에서 꺼낸 것', tag: '엔티티', text: '비밀번호 해시도 들어 있다' },
          { title: '골라 담은 그릇', tag: 'DTO', tone: 'accent' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
