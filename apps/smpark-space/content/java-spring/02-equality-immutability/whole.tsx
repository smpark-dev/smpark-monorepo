import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '두 책이 같은가',
      rows: [
        [{ id: 'id', title: '바로 그 한 권인가?', tag: '==', ask: true }],
        [
          { id: 'same', title: '같다', tag: '문자열 풀', text: '함께 본다' },
          { id: 'eq', title: '내용이 같은가?', tag: 'equals', ask: true },
        ],
        [
          { id: 'diff', title: '다르다', text: '다른 책' },
          {
            id: 'ok',
            title: '같다',
            tag: '값이 같은 객체',
            text: '레코드가 만들어 준다',
            tone: 'link',
          },
        ],
      ],
    },
    {
      title: '서가에서 찾기: HashMap',
      apart: true,
      rows: [
        [{ id: 'h1', title: '번호를 뽑는다', tag: 'hashCode' }],
        [{ id: 'h2', title: '그 칸에 책이 있나?', tag: '버킷', ask: true }],
        [
          { id: 'h4', title: '없다고 한다', text: '다른 칸에 있어도', tone: 'accent' },
          { id: 'h3', title: '칸 안에서 견준다', tag: 'equals', text: '해시 충돌을 가린다' },
        ],
        [{ id: 'h5', title: '찾았다', tone: 'link' }],
      ],
    },
    {
      title: '바꾸고 싶을 때: 불변 객체',
      apart: true,
      rows: [
        [
          { id: 'i1', title: '원래 것은 그대로', tag: 'private final' },
          {
            id: 'i2',
            title: '새 객체를 준다',
            tag: '레코드',
            text: '여러 스레드도 안전',
            tone: 'link',
          },
        ],
      ],
    },
  ],
  edges: [
    { from: 'id', to: 'same', label: '그렇다' },
    { from: 'id', to: 'eq', label: '아니다' },
    { from: 'eq', to: 'diff', label: '아니다' },
    { from: 'eq', to: 'ok', label: '그렇다' },
    { from: 'h1', to: 'h2' },
    { from: 'h2', to: 'h4', label: '없다' },
    { from: 'h2', to: 'h3', label: '있다' },
    { from: 'h3', to: 'h5', label: '같다' },
    { from: 'i1', to: 'i2' },
  ],
};

const APART: IStage[] = [
  {
    title: '꼭 지킬 약속',
    rows: [
      {
        parts: [
          { title: 'equals가 같으면', tag: 'hashCode도 같게', tone: 'link' },
          { title: 'hashCode가 같아도', tag: '다를 수 있다', text: '해시 충돌' },
        ],
      },
    ],
  },
  {
    title: '새는 곳',
    rows: [
      {
        parts: [
          { title: '속은 막지 않는다', tag: 'final', text: 'List.copyOf로 사본' },
          { title: '넣은 뒤 고치면', tag: '못 찾는다', text: 'HashMap의 열쇠', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '문자열: String',
    rows: [
      {
        parts: [
          { title: '바뀌지 않는다', tag: '불변', text: '풀에서 함께 쓴다' },
          { title: '이어 붙일 때는', tag: 'StringBuilder', text: '+는 매번 새것' },
        ],
      },
    ],
  },
  {
    title: '자주 틀리는 비교',
    rows: [
      {
        parts: [
          { title: '127까지만 같다', tag: 'Integer와 ==' },
          { title: '1.0과 1.00', tag: 'BigDecimal', text: 'compareTo로' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
