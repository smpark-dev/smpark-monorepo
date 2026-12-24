import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '이름을 말한다',
      rows: [
        [{ id: 'key', title: '이름표를 받는다', tag: '키', text: '바뀌지 않는 값', tone: 'link' }],
      ],
    },
    {
      title: '칸을 계산한다: 해시 테이블',
      rows: [
        [{ id: 'fn', title: '숫자로 바꾼다', tag: '해시 함수', text: '같은 키면 늘 같은 답' }],
        [{ id: 'mod', title: '칸 수로 나눈 나머지', tag: '버킷', text: '칸 번호' }],
        [{ id: 'emp', title: '칸이 비었나?', ask: true }],
      ],
    },
    {
      title: '이름표를 확인한다',
      rows: [
        [
          { id: 'none', title: '없다고 답하거나 새로 넣는다', tag: '평균 O(1)', tone: 'link' },
          {
            id: 'same',
            title: '이름표가 같은가?',
            tag: 'equals',
            text: '키도 함께 저장한다',
            ask: true,
          },
        ],
        [
          {
            id: 'col',
            title: '다음 것을 본다',
            tag: '충돌',
            text: '더 없으면 끝, 몰리면 O(n)',
            tone: 'accent',
          },
          { id: 'hit', title: '찾았다', tag: '평균 O(1)', tone: 'link' },
        ],
      ],
    },
    {
      title: '붐비면 칸을 늘린다',
      apart: true,
      rows: [
        [
          { id: 'lf', title: '얼마나 찼나', tag: '적재율', text: '0.75' },
          { id: 're', title: '칸을 두 배로', tag: '재해싱' },
          { id: 'al', title: '모두 다시 넣기', tag: 'O(n)', text: '드물다', tone: 'accent' },
        ],
      ],
    },
  ],
  edges: [
    { from: 'key', to: 'fn' },
    { from: 'fn', to: 'mod' },
    { from: 'mod', to: 'emp' },
    { from: 'emp', to: 'none', label: '비었다' },
    { from: 'emp', to: 'same', label: '있다' },
    { from: 'same', to: 'col', label: '다르다' },
    { from: 'same', to: 'hit', label: '같다' },
    { from: 'col', to: 'same', label: '이름표를 다시', back: true, side: 'left' },
    { from: 'lf', to: 're' },
    { from: 're', to: 'al' },
  ],
};

const APART: IStage[] = [
  {
    title: '충돌을 처리하는 두 방법',
    rows: [
      {
        parts: [
          { title: '한 칸에 이어 둔다', tag: '체이닝', text: '길면 트리로' },
          {
            title: '다음 빈 칸에 넣는다',
            tag: '개방 주소법',
            text: '붐비면 느려진다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '키로 쓸 때',
    rows: [
      {
        parts: [
          { title: '함께 정의한다', tag: 'equals, hashCode' },
          {
            title: '내용이 같아도 다른 객체',
            tag: 'Map의 객체 키',
            text: '글자로 바꿔 쓴다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '못하는 일',
    rows: [
      {
        parts: [
          { title: '범위와 순서', tag: 'B-트리', text: 'DB 인덱스가 트리인 까닭' },
          { title: '지우지 않는 캐시', tag: '메모리 누수', text: '한도를 둔다', tone: 'accent' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
