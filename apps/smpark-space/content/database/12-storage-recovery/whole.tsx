import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '커밋하기까지',
      rows: [
        [{ id: 'pg', ask: true, title: '쪽이 작업대에 있나?', tag: '버퍼 풀' }],
        [
          { id: 'hit', title: '바로 쓴다', tag: 'shared hit' },
          { id: 'rd', title: '창고에서 가져온다', tag: '디스크 읽기', text: '8KB씩' },
        ],
        [{ id: 'dt', title: '작업대에서 고친다', tag: '더티 페이지' }],
        [
          {
            id: 'wal',
            title: '일지에 먼저 적는다',
            tag: 'WAL',
            text: '디스크에 닿아야 한다',
            tone: 'accent',
          },
        ],
        [{ id: 'ok', title: '"됐습니다"', tag: '커밋', tone: 'link' }],
      ],
    },
    {
      title: '그다음',
      rows: [
        [
          {
            id: 'cp',
            title: '모아서 창고로 옮긴다',
            tag: '체크포인트',
            text: '일지에 금을 긋는다',
          },
        ],
        [{ id: 'w', ask: true, title: '무슨 일이 났나?' }],
        [
          {
            id: 'cr',
            title: '금부터 일지를 읽는다',
            tag: '크래시 복구',
            text: '꺼졌을 때',
            tone: 'link',
          },
          {
            id: 'pt',
            title: '백업에 일지를 잇는다',
            tag: '시점 복구',
            text: '실수로 지웠을 때',
            tone: 'accent',
          },
        ],
      ],
    },
  ],
  edges: [
    { from: 'pg', to: 'hit', label: '있다' },
    { from: 'pg', to: 'rd', label: '없다' },
    { from: 'hit', to: 'dt' },
    { from: 'rd', to: 'dt' },
    { from: 'dt', to: 'wal' },
    { from: 'wal', to: 'ok' },
    { from: 'ok', to: 'cp', label: '한가할 때' },
    { from: 'cp', to: 'w' },
    { from: 'w', to: 'cr', label: '정전' },
    { from: 'w', to: 'pt', label: '실수' },
  ],
};

const APART: IStage[] = [
  {
    title: '쌓아 두는 방식',
    rows: [
      {
        parts: [
          { title: '자리가 정해진 선반', tag: 'B-트리', text: '읽기에 강하다' },
          { title: '모아서 봉한 상자', tag: 'LSM 트리', text: '쓰기에 강하다', tone: 'link' },
        ],
      },
    ],
  },
  {
    title: '무엇끼리 묶나',
    rows: [
      {
        parts: [
          { title: '한 주문을 꺼낸다', tag: 'OLTP', text: '줄 저장' },
          { title: '한 달 치를 더한다', tag: 'OLAP', text: '칸 저장', tone: 'link' },
        ],
      },
    ],
  },
  {
    title: '백업 두 가지',
    rows: [
      {
        parts: [
          { title: '내용을 글로', tag: '논리 백업', text: 'pg_dump' },
          { title: '파일을 그대로', tag: '물리 백업', text: 'pg_basebackup' },
        ],
      },
    ],
  },
  {
    title: '헷갈리지 말 것',
    rows: [
      {
        parts: [
          { title: '지운 것도 따라 지운다', tag: '복제', text: '백업이 아니다', tone: 'accent' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
