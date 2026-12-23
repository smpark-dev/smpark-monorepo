import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '두 일을 하나로',
      rows: [
        [
          {
            id: 'b',
            title: '연필로 적기 시작',
            tag: '트랜잭션',
            text: '민지 −10만 원, 수아 +10만 원',
            tone: 'link',
          },
        ],
        [{ id: 'q', title: '둘 다 끝났나?', ask: true }],
        [
          { id: 'c', title: '펜으로 확정', tag: '커밋', tone: 'accent' },
          { id: 'r', title: '모두 지운다', tag: '롤백' },
        ],
        [
          { id: 'd', title: '꺼져도 남는다', tag: '지속성' },
          { id: 'z', title: '처음 그대로', tag: '원자성' },
        ],
      ],
    },
  ],
  edges: [
    { from: 'b', to: 'q' },
    { from: 'q', to: 'c', label: '둘 다 됐다' },
    { from: 'q', to: 'r', label: '하나라도 안 됐다' },
    { from: 'c', to: 'd' },
    { from: 'r', to: 'z' },
  ],
};

const APART: IStage[] = [
  {
    title: '장부가 지키는 약속 ACID',
    rows: [
      {
        parts: [
          { title: '모두 또는 전무', tag: '원자성' },
          { title: '규칙을 어기지 않음', tag: '일관성' },
        ],
      },
      {
        parts: [
          { title: '서로 방해 안 함', tag: '격리성', tone: 'accent' },
          { title: '확정은 안 사라짐', tag: '지속성' },
        ],
      },
    ],
  },
  {
    title: '동시에 보면 생기는 사고 → 막는 단계',
    rows: [
      {
        chain: true,
        parts: [
          { title: '연필 글씨를 봤다', tag: '더티 리드' },
          { title: '막는다', tag: 'READ COMMITTED', text: 'PostgreSQL 기본', tone: 'link' },
        ],
      },
      {
        chain: true,
        parts: [
          { title: '다시 보니 바뀌었다', tag: '반복 불가능한 읽기' },
          { title: '막는다', tag: 'REPEATABLE READ', text: 'MySQL InnoDB 기본', tone: 'link' },
        ],
      },
      {
        chain: true,
        parts: [
          { title: '없던 줄이 생겼다', tag: '팬텀 리드' },
          { title: '막는다', tag: 'SERIALIZABLE', text: '기다림과 재시도가 는다', tone: 'link' },
        ],
      },
      { parts: [{ title: '이 네 단계(맨 아래는 READ UNCOMMITTED)', tag: '격리 수준' }] },
    ],
  },
  {
    title: '기다리지 않고 읽는 방법',
    rows: [
      {
        parts: [
          {
            title: '옛 줄을 남겨 둔다',
            tag: 'MVCC',
            text: '읽기와 쓰기가 서로 안 기다린다',
            tone: 'accent',
          },
          { title: '내가 볼 시점의 모습', tag: '스냅샷' },
        ],
      },
    ],
  },
  {
    title: '오래 들고 있지 않기',
    rows: [
      {
        parts: [
          { title: '외부 API는 밖에서', tag: '짧은 트랜잭션' },
          { title: '서로 기다리면', tag: '교착 상태', text: '하나를 취소하고 다시' },
        ],
      },
    ],
  },
  {
    title: '서로 다른 줄을 고쳤는데',
    rows: [
      {
        parts: [
          {
            title: '당직이 0명이 됐다',
            tag: '쓰기 스큐',
            text: 'SERIALIZABLE이나 잠금으로',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '옛 내용을 두는 곳',
    rows: [
      {
        parts: [
          { title: '같은 표에 새 줄로', tag: 'PostgreSQL', text: 'VACUUM이 치운다' },
          { title: '그 자리에서 고치고 따로', tag: 'MySQL', text: 'undo 로그에 옛 값' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
