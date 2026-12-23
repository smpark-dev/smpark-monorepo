import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '먼저 묻는다',
      rows: [
        [{ id: 'r', title: '누가, 몇 건, 어디서', tag: '요구 묻기' }],
        [{ id: 's', title: '누가 무엇을 쥐나', tag: '부품과 상태' }],
        [{ id: 'k', ask: true, title: '무엇이 어려운가?' }],
      ],
    },
    {
      title: '자주 묻는 셋',
      rows: [
        [
          { id: 'a', title: '쉴 새 없이 묻는다', tag: '자동 완성' },
          { id: 'l', title: '끝이 없다', tag: '끝없는 목록' },
          { id: 'u', title: '무겁다', tag: '사진 올리기' },
        ],
        [
          { id: 'a1', title: '기다렸다 부른다', tag: '디바운스' },
          { id: 'l1', title: '이 글 다음부터', tag: '커서 방식' },
          { id: 'u1', title: '창고로 바로', tag: '미리 서명한 URL' },
        ],
        [
          { id: 'a2', title: '늦은 답을 버린다', tag: '요청 취소', tone: 'accent' },
          { id: 'l2', title: '보이는 줄만', tag: '가상 스크롤', tone: 'accent' },
          { id: 'u2', title: '한 장씩 다시', tag: '장별 상태', tone: 'accent' },
        ],
      ],
    },
    {
      title: '마무리',
      rows: [
        [{ id: 'e', title: '기다림, 빔, 실패', tag: '네 가지 모습', tone: 'link' }],
        [{ id: 'm', title: '얼마나 빨라졌나', tag: 'INP · CLS', text: '재어서 말한다' }],
      ],
    },
  ],
  edges: [
    { from: 'r', to: 's' },
    { from: 's', to: 'k' },
    { from: 'k', to: 'a' },
    { from: 'k', to: 'l' },
    { from: 'k', to: 'u' },
    { from: 'a', to: 'a1' },
    { from: 'l', to: 'l1' },
    { from: 'u', to: 'u1' },
    { from: 'a1', to: 'a2' },
    { from: 'l1', to: 'l2' },
    { from: 'u1', to: 'u2' },
    { from: 'a2', to: 'e' },
    { from: 'l2', to: 'e' },
    { from: 'u2', to: 'e' },
    { from: 'e', to: 'm' },
  ],
};

const APART: IStage[] = [
  {
    title: '자동 완성에서 더',
    rows: [
      {
        parts: [
          { title: '글자를 만드는 중', tag: 'isComposing', text: '한글의 Enter' },
          { title: '위아래와 Esc', tag: 'combobox', text: '화면 읽기까지' },
        ],
      },
    ],
  },
  {
    title: '목록에서 더',
    rows: [
      {
        parts: [
          { title: '끝에 닿기 전에', tag: 'IntersectionObserver' },
          { title: '뒤로 오면 그 자리', tag: '스크롤 복원', tone: 'link' },
        ],
      },
    ],
  },
  {
    title: '사진에서 더',
    rows: [
      {
        parts: [
          { title: '올리기 전에 본다', tag: 'createObjectURL', text: '쓰고 놓아 준다' },
          { title: '먼저 줄인다', tag: '크기 줄이기' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
