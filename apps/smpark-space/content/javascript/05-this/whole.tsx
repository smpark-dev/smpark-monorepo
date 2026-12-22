import { Whole } from '@content/whole';

import type { IMap } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '이 함수의 this는?',
      rows: [
        [{ id: 'arrow', title: '화살표 함수인가?', ask: true }],
        [
          {
            id: 'out',
            title: '쓴 자리의 this',
            tag: '바깥 스코프',
            text: '편지에 적힌 “우리 집”',
            tone: 'link',
          },
          { id: 'nw', title: 'new로 불렀나?', ask: true },
        ],
        [
          { id: 'obj', title: '새로 만든 객체', tag: 'new' },
          { id: 'bd', title: '직접 정했나?', ask: true },
        ],
        [
          { id: 'given', title: '넘겨준 값', tag: 'call, apply, bind' },
          { id: 'dot', title: '점 앞에 객체가 있나?', ask: true },
        ],
        [
          { id: 'own', title: '점 앞의 객체', tag: 'obj.f()' },
          {
            id: 'none',
            title: '주인이 없다',
            tag: 'undefined',
            text: '엄격 모드가 아니면 전역 객체',
            tone: 'accent',
          },
        ],
      ],
    },
    {
      title: '콜백으로 넘기면 잃어버린다',
      apart: true,
      rows: [
        [
          { id: 'm', title: 'obj.f를 넘긴다', tag: '함수만 간다' },
          { id: 'call', title: '나중에 그냥 부른다', tag: 'f()' },
        ],
        [
          { id: 'fix1', title: 'bind로 묶어 넘긴다', tag: 'bind' },
          { id: 'fix2', title: '화살표로 감싼다', tag: '() => obj.f()' },
        ],
      ],
    },
  ],
  edges: [
    { from: 'arrow', to: 'out', label: '그렇다' },
    { from: 'arrow', to: 'nw', label: '아니다' },
    { from: 'nw', to: 'obj', label: '그렇다' },
    { from: 'nw', to: 'bd', label: '아니다' },
    { from: 'bd', to: 'given', label: '그렇다' },
    { from: 'bd', to: 'dot', label: '아니다' },
    { from: 'dot', to: 'own', label: '그렇다' },
    { from: 'dot', to: 'none', label: '아니다' },
    { from: 'm', to: 'call' },
    { from: 'call', to: 'fix1', label: '고치려면' },
    { from: 'call', to: 'fix2' },
  ],
};

export const WholePicture = () => <Whole map={MAP} />;
