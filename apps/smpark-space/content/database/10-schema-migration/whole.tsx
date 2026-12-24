import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '옆에 새 다리를 놓는다',
      rows: [
        [
          {
            id: 'f',
            title: '바꾼 일을 번호 붙여 남긴다',
            tag: '스키마 마이그레이션',
            text: '실행한 파일은 안 고친다',
          },
        ],
        [
          {
            id: 'ad',
            title: '새 컬럼을 더한다',
            tag: '확장(expand)',
            text: '옛 코드는 모르고 지나간다',
            tone: 'link',
          },
        ],
        [
          {
            id: 'q1',
            title: '앞에 긴 작업이 있나?',
            tag: '잠금',
            text: 'ALTER는 표 전체를 잡는다',
            ask: true,
          },
        ],
        [
          {
            id: 'wt',
            title: '비켜났다가 다시 한다',
            tag: 'lock_timeout',
            text: '안 그러면 뒤가 모두 선다',
            tone: 'accent',
          },
        ],
      ],
    },
    {
      title: '두 다리를 함께 쓴다',
      rows: [
        [
          {
            id: 'dw',
            title: '새 짐은 두 곳에 싣는다',
            tag: '이중 쓰기',
            text: '옮기기보다 먼저',
            tone: 'link',
          },
        ],
        [{ id: 'bf', title: '쌓인 짐을 조금씩 옮긴다', tag: '백필', text: '천 개씩, 빈 것만' }],
        [{ id: 'q2', title: '두 곳이 같나?', tag: '검증', ask: true }],
      ],
    },
    {
      title: '옛 다리를 헌다',
      rows: [
        [{ id: 'rd', title: '읽는 곳을 옮긴다', tag: '읽기 전환', text: '아직 되돌릴 수 있다' }],
        [
          {
            id: 'dr',
            title: '아무도 안 쓰면 지운다',
            tag: '축소(contract)',
            text: '내용은 안 돌아온다',
            tone: 'accent',
          },
        ],
      ],
    },
  ],
  edges: [
    { from: 'f', to: 'ad' },
    { from: 'ad', to: 'q1' },
    { from: 'q1', to: 'wt', label: '있다' },
    { from: 'wt', to: 'ad', label: '다시', back: true, side: 'left' },
    { from: 'q1', to: 'dw', label: '없다' },
    { from: 'dw', to: 'bf' },
    { from: 'bf', to: 'q2' },
    { from: 'q2', to: 'bf', label: '다르다', back: true },
    { from: 'q2', to: 'rd', label: '같다' },
    { from: 'rd', to: 'dr' },
  ],
};

const APART: IStage[] = [
  {
    title: '왜 나눠서 하나',
    rows: [
      {
        parts: [
          { title: '두 버전이 함께 산다', tag: '롤링 배포' },
          { title: '앞 코드도 돌아가야 한다', tag: '하위 호환' },
        ],
      },
    ],
  },
  {
    title: '멈추지 않고 더하기',
    from: [1],
    rows: [
      {
        parts: [
          { title: '새 행부터 지킨다', tag: 'NOT VALID', text: '옛 행은 나중에 확인' },
          { title: '쓰기를 안 막는 인덱스', tag: 'CONCURRENTLY', text: '트랜잭션 밖에서' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
