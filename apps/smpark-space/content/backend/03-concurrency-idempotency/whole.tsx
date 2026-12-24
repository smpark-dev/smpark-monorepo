import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '왜 두 장이 팔리나',
      rows: [
        [
          { id: 's1', title: '손님 A: 1장 남음', tag: '읽기' },
          { id: 's2', title: '손님 B: 1장 남음', tag: '읽기' },
        ],
        [
          { id: 'w1', title: 'A에게 판다', tag: '0장으로 적기' },
          { id: 'w2', title: 'B에게도 판다', tag: '0장으로 적기', tone: 'accent' },
        ],
        [
          {
            id: 'rc',
            title: '한 장을 두 번 팔았다',
            tag: '경쟁 상태',
            text: '서버가 여러 대면 프로그램 안의 잠금으로 못 막는다',
            tone: 'accent',
          },
        ],
      ],
    },
    {
      title: 'DB에서 막는다',
      rows: [
        [{ id: 'q', title: '한 문장으로 끝나나?', ask: true }],
        [
          {
            id: 'cu',
            title: '확인하면서 바로 판다',
            tag: '조건부 UPDATE',
            text: '쪼갤 수 없는(원자적) 한 문장',
            tone: 'accent',
          },
          { id: 'q2', title: '자주 부딪히나?', ask: true },
        ],
        [
          { id: 'pl', title: '볼 때부터 잡고 있다', tag: '비관적 잠금', text: 'FOR UPDATE' },
          { id: 'ol', title: '적기 전에 바뀌었나 본다', tag: '낙관적 잠금', text: 'version 비교' },
        ],
      ],
    },
    {
      title: '같은 손님이 두 번 보냄',
      apart: true,
      rows: [
        [{ id: 'r1', title: '답을 못 받아 또 보낸다', tag: '재시도', text: '막을 수 없다' }],
        [{ id: 'rk', title: '이 접수 번호를 봤나?', tag: '멱등성 키', ask: true }],
        [
          {
            id: 'r2',
            title: '처음 결과를 준다',
            tag: '멱등성',
            text: '한 번 한 것과 같다',
            tone: 'link',
          },
          {
            id: 'r3',
            title: '번호부터 적고 처리',
            tag: '유일 제약(UNIQUE)',
            text: '마지막 방어선',
            tone: 'accent',
          },
        ],
      ],
    },
  ],
  edges: [
    { from: 's1', to: 'w1' },
    { from: 's2', to: 'w2' },
    { from: 'w1', to: 'rc' },
    { from: 'w2', to: 'rc' },
    { from: 'rc', to: 'q' },
    { from: 'q', to: 'cu', label: '그렇다' },
    { from: 'q', to: 'q2', label: '아니다' },
    { from: 'q2', to: 'pl', label: '자주' },
    { from: 'q2', to: 'ol', label: '드물게' },
    { from: 'r1', to: 'rk' },
    { from: 'rk', to: 'r2', label: '봤다' },
    { from: 'rk', to: 'r3', label: '처음이다' },
  ],
};

const APART: IStage[] = [
  {
    title: '잠글 때 조심',
    rows: [
      { parts: [{ title: '서로 기다리다 멈춤', tag: '교착 상태', text: '늘 같은 순서로 잡는다' }] },
    ],
  },
  {
    title: '한 서버만 해야 하는 일',
    rows: [
      {
        parts: [
          {
            title: '공용 게시판에 표시',
            tag: '분산 잠금',
            text: 'Redis. 만료 시간과 내 고유값이 필요하다',
            tone: 'link',
          },
        ],
      },
    ],
  },
  {
    title: '답이 없을 때',
    rows: [
      {
        parts: [
          {
            title: '성공도 실패도 아니다',
            tag: '아직 모름',
            text: '접수 번호로 물어본다',
            tone: 'accent',
          },
          { title: '여러 장부를 같은 순서로', tag: '데드락 막기', text: '번호가 작은 것부터' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
