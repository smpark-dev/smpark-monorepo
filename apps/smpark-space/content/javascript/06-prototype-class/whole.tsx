import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '이름을 읽을 때: d.eat()',
      rows: [
        [
          {
            id: 'me',
            title: '나에게 있나?',
            tag: '객체 자신',
            text: 'constructor의 this.name',
            ask: true,
          },
        ],
        [{ id: 'p1', title: '선배에게 있나?', tag: 'Dog.prototype', text: 'bark()', ask: true }],
        [{ id: 'p2', title: '그 위에 있나?', tag: 'Animal.prototype', text: 'eat()', ask: true }],
        [
          {
            id: 'p3',
            title: '맨 위에 있나?',
            tag: 'Object.prototype',
            text: 'toString()',
            ask: true,
          },
        ],
        [
          { id: 'yes', title: '찾은 방법을 쓴다', tag: 'this는 여전히 나', tone: 'link' },
          {
            id: 'no',
            title: '아무도 모른다',
            tag: 'undefined',
            text: 'null에 닿으면 끝',
            tone: 'accent',
          },
        ],
      ],
    },
    {
      title: '이름을 적을 때: d.name = ...',
      apart: true,
      rows: [
        [
          { id: 'w', title: '위에 있어도 묻지 않는다', tag: '쓰기' },
          { id: 'w2', title: '내 수첩에 적는다', tag: '객체 자신', tone: 'accent' },
        ],
      ],
    },
  ],
  edges: [
    { from: 'me', to: 'p1', label: '없다' },
    { from: 'p1', to: 'p2', label: '없다' },
    { from: 'p2', to: 'p3', label: '없다' },
    { from: 'p3', to: 'no', label: '없다' },
    { from: 'me', to: 'yes', label: '있다', side: 'left' },
    { from: 'p1', to: 'yes', side: 'left' },
    { from: 'p2', to: 'yes', side: 'left' },
    { from: 'p3', to: 'yes', label: '있다' },
    { from: 'w', to: 'w2' },
  ],
};

const APART: IStage[] = [
  {
    title: '이 연결의 이름',
    rows: [
      {
        parts: [
          { title: '위로 이어진 길', tag: '프로토타입 체인' },
          { title: '읽기 쉽게 쓰는 문법', tag: 'class', text: 'extends가 연결한다', tone: 'link' },
        ],
      },
    ],
  },
  {
    title: '헷갈리는 두 이름',
    rows: [
      {
        parts: [
          { title: '내가 이어진 선배', tag: '__proto__', text: 'Object.getPrototypeOf' },
          { title: '앞으로 만들 후배의 선배', tag: 'Func.prototype' },
        ],
      },
    ],
  },
  {
    title: '깊어지면',
    rows: [
      {
        parts: [
          { title: '한 곳을 고치면 모두 흔들린다', tag: '상속' },
          { title: '필요한 것만 합친다', tag: '조합', tone: 'accent' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
