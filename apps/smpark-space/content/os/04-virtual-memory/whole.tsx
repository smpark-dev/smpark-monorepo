import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '팀이 자기 방 번호를 말한다',
      rows: [
        [
          {
            id: 'p',
            title: '1호, 2호…',
            tag: '가상 메모리',
            text: '팀(프로세스)마다 따로. 남의 방은 열 수 없다',
            tone: 'link',
          },
        ],
      ],
    },
    {
      title: '프런트에서 찾는다',
      rows: [
        [{ id: 't', title: '최근 메모에 있나?', tag: 'TLB', ask: true }],
        [{ id: 'pt', title: '장부에 방이 있나?', tag: '페이지 테이블', ask: true }],
        [
          { id: 'ram', title: '실제 객실', tag: '물리 메모리', tone: 'link' },
          {
            id: 'pf',
            title: '방에 없다',
            tag: '페이지 폴트',
            text: 'CPU가 멈춘다',
            tone: 'accent',
          },
        ],
      ],
    },
    {
      title: '짐을 올려 온다: 운영체제',
      rows: [
        [{ id: 'free', title: '빈방이 있나?', tag: '프레임', ask: true }],
        [
          {
            id: 'out',
            title: '가장 오래 안 쓴 짐을 내린다',
            tag: 'LRU',
            text: '지하 창고(스왑)로',
          },
        ],
        [{ id: 'load', title: '짐을 가져와 장부를 고친다', tag: '디스크에서 읽기' }],
      ],
    },
    {
      title: '메모리가 너무 모자라면',
      apart: true,
      rows: [
        [
          {
            id: 'th',
            title: '짐만 나르다 끝난다',
            tag: '스래싱',
            text: '프로그램을 줄이거나 메모리를 늘린다',
            tone: 'accent',
          },
          { id: 'oom', title: '바닥나면 하나를 끝낸다', tag: 'OOM' },
        ],
      ],
    },
  ],
  edges: [
    { from: 'p', to: 't' },
    { from: 't', to: 'ram', label: '있다', side: 'left' },
    { from: 't', to: 'pt', label: '없다' },
    { from: 'pt', to: 'ram', label: '있다' },
    { from: 'pt', to: 'pf', label: '없다' },
    { from: 'pf', to: 'free' },
    { from: 'free', to: 'out', label: '없다' },
    { from: 'out', to: 'load' },
    { from: 'free', to: 'load', label: '있다', side: 'left' },
    { from: 'load', to: 't', label: '멈춘 데서 다시', back: true },
    { from: 'th', to: 'oom', label: '더 모자라면' },
  ],
};

const APART: IStage[] = [
  {
    title: '자리를 나누는 두 방법',
    rows: [
      {
        parts: [
          {
            title: '같은 크기',
            tag: '페이징',
            text: '페이지(목록) ↔ 프레임(실제). 칸 안이 조금 남는다(내부 단편화)',
            tone: 'link',
          },
          { title: '쓰임새대로', tag: '세그멘테이션', text: '빈자리가 흩어진다(외부 단편화)' },
        ],
      },
    ],
  },
  {
    title: '계속 늘기만 한다면',
    rows: [{ parts: [{ title: '놓아주지 않는 것을 찾는다', tag: '메모리 누수' }] }],
  },
  {
    title: '방을 아껴 쓰는 법',
    rows: [
      {
        parts: [
          { title: '고칠 때만 새 방으로', tag: '쓸 때 복사', text: '자식 프로세스가 빠른 까닭' },
          {
            title: '노는 방에 파일을 올려 둔다',
            tag: '페이지 캐시',
            text: '남은 메모리가 적어 보인다',
          },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
