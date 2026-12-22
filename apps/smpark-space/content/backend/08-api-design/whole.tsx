import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '신청서가 온다',
      rows: [
        [{ id: 'q1', title: '틀린 칸이 있나?', ask: true }],
        [
          {
            id: 'er',
            title: '어느 칸이 왜 틀렸는지',
            tag: 'Problem Details',
            text: '부호와 칸 목록, 4xx',
          },
          { id: 'ok', title: '받아들인다', tag: '2xx' },
        ],
      ],
    },
    {
      title: '무슨 일인가',
      rows: [
        [{ id: 'q2', title: '어떤 일인가?', ask: true }],
        [
          { id: 'ls', title: '목록을 준다', tag: '커서', text: '처음부터 한도를 둔다' },
          { id: 'pt', title: '고칠 칸만 받는다', tag: 'PATCH', text: '통째로는 PUT' },
          {
            id: 'lg',
            title: '오래 걸린다',
            tag: '202 Accepted',
            text: '접수증을 주고 메시지 큐로',
            tone: 'link',
          },
        ],
      ],
    },
    {
      title: '그다음',
      rows: [
        [
          {
            id: 'q3',
            title: '그사이 바뀌었나?',
            tag: 'If-Match',
            text: '받아 간 표시와 견준다',
            ask: true,
          },
          { id: 'st', title: '번호로 다시 물어본다', tag: '상태 주소', text: '다 되면 웹훅' },
        ],
        [
          {
            id: 'no',
            title: '다시 읽고 오게 한다',
            tag: '412',
            text: '낙관적 잠금',
            tone: 'accent',
          },
          { id: 'sv', title: '새 표시를 준다', tag: 'ETag' },
        ],
      ],
    },
    {
      title: '양식을 바꿀 때',
      apart: true,
      rows: [
        [{ id: 'c1', title: '옛 양식도 되나?', ask: true }],
        [
          { id: 'c2', title: '그냥 내보낸다', tag: '하위 호환', text: '칸을 더하기' },
          {
            id: 'c3',
            title: '새 창구를 연다',
            tag: 'v2',
            text: '끝낼 날을 알린다: Sunset',
            tone: 'accent',
          },
        ],
      ],
    },
  ],
  edges: [
    { from: 'q1', to: 'er', label: '있다' },
    { from: 'q1', to: 'ok', label: '없다' },
    { from: 'ok', to: 'q2' },
    { from: 'q2', to: 'ls' },
    { from: 'q2', to: 'pt' },
    { from: 'q2', to: 'lg' },
    { from: 'pt', to: 'q3' },
    { from: 'lg', to: 'st' },
    { from: 'q3', to: 'no', label: '바뀌었다' },
    { from: 'q3', to: 'sv', label: '그대로다' },
    { from: 'c1', to: 'c2', label: '된다' },
    { from: 'c1', to: 'c3', label: '안 된다' },
  ],
};

const APART: IStage[] = [
  {
    title: '설명서',
    rows: [
      {
        parts: [
          { title: '약속을 적는 표준', tag: 'OpenAPI' },
          { title: '표를 그대로 내지 않는다', tag: 'DTO' },
        ],
      },
    ],
  },
  {
    title: '담는 모양',
    rows: [
      {
        parts: [
          {
            title: '2의 53제곱을 넘으면',
            tag: '글자로 보낸다',
            text: '끝자리가 바뀐다',
            tone: 'accent',
          },
          { title: '돈', tag: '정수와 통화' },
        ],
      },
      {
        parts: [
          { title: '시각', tag: '시간대와 함께' },
          { title: '같은 신청이 두 번', tag: '멱등성 키' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
