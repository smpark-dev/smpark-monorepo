import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '손님이 오가는 길',
      rows: [
        [
          {
            id: 'cap',
            title: '정문에서 집까지 들어간다',
            tag: '캡처링',
            text: '{ capture: true }일 때만 듣는다',
          },
        ],
        [{ id: 'tg', title: '찾아온 집에 닿는다', tag: '타깃', text: 'event.target' }],
        [
          {
            id: 'bub',
            title: '온 길을 되짚어 나간다',
            tag: '버블링',
            text: '함수는 보통 이때 불린다',
            tone: 'link',
          },
        ],
      ],
    },
    {
      title: '어디에 붙일까',
      rows: [
        [{ id: 'q1', title: '항목이 많거나 늘어나나?', ask: true }],
        [
          { id: 'one', title: '그 요소에 붙인다', tag: 'addEventListener' },
          { id: 'del', title: '현관에 한 사람만 둔다', tag: '이벤트 위임', tone: 'link' },
        ],
        [
          {
            id: 'clo',
            title: '몇 호 손님인지 찾는다',
            tag: 'closest',
            text: '아이콘을 눌러도 버튼을 찾는다',
          },
        ],
      ],
    },
    {
      title: '너무 자주 오나',
      rows: [
        [{ id: 'q2', title: '마지막 것만 중요한가?', ask: true }],
        [
          {
            id: 'deb',
            title: '그친 뒤 한 번 나간다',
            tag: '디바운스',
            text: '검색어',
            tone: 'link',
          },
          {
            id: 'thr',
            title: '정한 시간에 한 번 나간다',
            tag: '스로틀',
            text: '스크롤 위치',
            tone: 'link',
          },
        ],
        [
          {
            id: 'ab',
            title: '앞의 요청을 취소한다',
            tag: 'AbortController',
            text: '늦게 온 답이 덮지 않게',
          },
        ],
      ],
    },
  ],
  edges: [
    { from: 'cap', to: 'tg' },
    { from: 'tg', to: 'bub' },
    { from: 'bub', to: 'q1' },
    { from: 'q1', to: 'one', label: '아니다' },
    { from: 'q1', to: 'del', label: '그렇다' },
    { from: 'del', to: 'clo' },
    { from: 'one', to: 'q2' },
    { from: 'clo', to: 'q2' },
    { from: 'q2', to: 'deb', label: '그렇다' },
    { from: 'q2', to: 'thr', label: '아니다' },
    { from: 'deb', to: 'ab' },
  ],
};

const APART: IStage[] = [
  {
    title: '멈추게 하는 두 가지',
    rows: [
      {
        parts: [
          { title: '브라우저가 하려던 일', tag: 'preventDefault', text: '기본 동작' },
          {
            title: '더 퍼지는 것',
            tag: 'stopPropagation',
            text: '바깥 클릭 감지가 깨진다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '헷갈리는 이름',
    rows: [
      {
        parts: [
          { title: '눌린 가장 안쪽', tag: 'target' },
          { title: '함수를 붙인 곳', tag: 'currentTarget' },
        ],
      },
    ],
  },
  {
    title: '알아 둘 것',
    rows: [
      {
        parts: [
          { title: '안 막겠다는 약속', tag: 'passive', text: '스크롤이 부드럽다' },
          { title: '화면에 들어왔나', tag: 'IntersectionObserver' },
        ],
      },
      {
        parts: [
          { title: '뿌리에서 나눠 준다', tag: 'React', text: '직접 위임할 일이 적다' },
          {
            title: '올라오지 않는 이벤트',
            tag: 'focus',
            text: '감싼 곳에서는 못 듣는다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
