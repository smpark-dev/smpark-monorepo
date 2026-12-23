import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '손님이 "오늘의 국"을 주문한다',
      rows: [
        [{ id: 'k', ask: true, title: '다시 쓴 것인가, 재료가 다른 것인가?' }],
        [
          { id: 'ov', title: '받는 값이 다르다', tag: '오버로딩', text: '한 책에 나란히' },
          {
            id: 'or',
            title: '물려받아 다시 쓴다',
            tag: '오버라이딩',
            text: '@Override',
            tone: 'link',
          },
        ],
        [
          { id: 'ct', title: '변수의 타입을 본다', tag: '컴파일할 때' },
          {
            id: 'rt',
            title: '진짜 가게를 본다',
            tag: '동적 디스패치',
            text: '실행할 때',
            tone: 'accent',
          },
        ],
      ],
    },
    {
      title: '무엇을 물려받나',
      rows: [
        [{ id: 'h', ask: true, title: '함께 쓸 값과 순서가 있나?' }],
        [
          { id: 'ab', title: '반쯤 적힌 요리책', tag: '추상 클래스', text: '하나만 extends' },
          {
            id: 'it',
            title: '할 수 있다는 자격증',
            tag: '인터페이스',
            text: '여러 개 implements',
            tone: 'link',
          },
        ],
      ],
    },
  ],
  edges: [
    { from: 'k', to: 'ov', label: '재료' },
    { from: 'k', to: 'or', label: '다시 씀' },
    { from: 'ov', to: 'ct' },
    { from: 'or', to: 'rt' },
    { from: 'h', to: 'ab', label: '있다' },
    { from: 'h', to: 'it', label: '없다' },
  ],
};

const APART: IStage[] = [
  {
    title: '누가 들어오나',
    rows: [
      {
        parts: [
          { title: '나만', tag: 'private' },
          { title: '같은 패키지', tag: '(안 적음)' },
        ],
      },
      {
        parts: [
          { title: '자식까지', tag: 'protected' },
          { title: '아무나', tag: 'public' },
        ],
      },
    ],
  },
  {
    title: '본사에 하나, 바꾸지 못함',
    rows: [
      {
        parts: [
          { title: '클래스에 하나', tag: 'static', text: '다시 쓸 수 없다', tone: 'accent' },
          { title: '다시 못 넣는다', tag: 'final', text: '속은 바뀔 수 있다' },
        ],
      },
    ],
  },
  {
    title: '스티커와 점검원',
    rows: [
      {
        parts: [
          { title: '표시만 한다', tag: '애너테이션' },
          { title: '읽고 움직인다', tag: '리플렉션', text: 'private도 연다', tone: 'link' },
        ],
      },
    ],
  },
  {
    title: '냉동 포장',
    rows: [
      {
        parts: [
          { title: '바이트로 바꾼다', tag: '직렬화', text: '요즘은 JSON' },
          { title: '판 번호', tag: 'serialVersionUID', text: '안 적으면 못 연다', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '정해진 메뉴판',
    rows: [
      {
        parts: [
          { title: '값만 담는다', tag: 'record' },
          {
            title: '이어받을 수 있는 목록',
            tag: 'sealed',
            text: '빠뜨리면 컴파일 오류',
            tone: 'link',
          },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
