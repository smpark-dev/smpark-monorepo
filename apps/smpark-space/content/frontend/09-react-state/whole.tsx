import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '바꿔 달라고 한다',
      rows: [
        [{ id: 'q1', title: '화면에 보이는 값인가?', ask: true }],
        [
          {
            id: 'ref',
            title: '주머니 수첩에 적는다',
            tag: 'useRef',
            text: '다시 찍지 않는다',
          },
          {
            id: 'set',
            title: '쪽지를 통에 넣는다',
            tag: 'setState',
            text: '지금 사진은 그대로',
            tone: 'accent',
          },
        ],
      ],
    },
    {
      title: '새 사진을 찍는다',
      rows: [
        [
          {
            id: 'batch',
            title: '쪽지를 모아 차례로 읽는다',
            tag: '배치, 업데이터 함수',
            text: '여러 장이어도 한 번만',
          },
        ],
        [{ id: 'q2', title: '전과 다른 값인가?', ask: true }],
        [
          { id: 'skip', title: '찍지 않는다', tag: 'Object.is', text: '같은 물건이면 건너뛴다' },
          {
            id: 'render',
            title: '새로 찍는다',
            tag: '렌더링(스냅샷)',
            text: '그때의 값이 박힌다',
            tone: 'link',
          },
        ],
        [{ id: 'q3', title: '재료가 아직 안 왔나?', ask: true }],
        [
          {
            id: 'wait',
            title: '안내판을 세운다',
            tag: 'Suspense',
            text: '재료가 오면 다시 찍는다',
          },
        ],
      ],
    },
    {
      title: '걸고 보여 준다',
      rows: [
        [{ id: 'commit', title: '액자를 바꾼다', tag: '커밋', text: '달라진 곳만' }],
        [
          {
            id: 'layout',
            title: '보이기 전에 다듬는다',
            tag: 'useLayoutEffect',
            text: '크기를 재서 자리 맞추기',
          },
        ],
        [
          {
            id: 'effect',
            title: '보인 뒤에 한다',
            tag: 'useEffect',
            text: '연결하고, 떠날 때 정리',
            tone: 'link',
          },
        ],
      ],
    },
  ],
  edges: [
    { from: 'q1', to: 'ref', label: '아니요' },
    { from: 'q1', to: 'set', label: '예' },
    { from: 'set', to: 'batch' },
    { from: 'batch', to: 'q2' },
    { from: 'q2', to: 'skip', label: '아니요' },
    { from: 'q2', to: 'render', label: '예' },
    { from: 'render', to: 'q3' },
    { from: 'q3', to: 'wait', label: '예' },
    { from: 'q3', to: 'commit', label: '아니요' },
    { from: 'commit', to: 'layout' },
    { from: 'layout', to: 'effect' },
  ],
};

const APART: IStage[] = [
  {
    title: '컴포넌트의 생명주기',
    rows: [
      {
        parts: [
          { title: '처음 건다', tag: '마운트' },
          { title: '바꿔 건다', tag: '업데이트' },
          { title: '내린다', tag: '언마운트' },
        ],
      },
    ],
  },
  {
    title: '기다리는 동안',
    rows: [
      {
        parts: [
          { title: '옛 사진을 그대로 둔다', tag: '트랜지션' },
          { title: '될 것으로 보고 먼저 건다', tag: 'useOptimistic' },
        ],
      },
    ],
  },
  {
    title: '개발할 때만',
    rows: [
      {
        parts: [
          { title: '일부러 두 번 찍어 본다', tag: 'StrictMode', text: '숨은 실수를 일찍 찾는다' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
