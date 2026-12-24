import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '만들기: 초당 100',
      rows: [
        [
          { id: 'post', title: '긴 주소를 맡긴다', tag: 'POST' },
          { id: 'lim', title: '너무 많이 만드나?', tag: '처리율 제한' },
        ],
        [
          { id: 'id', title: '겹치지 않는 번호', tag: '고유 id', text: '서버마다 범위' },
          { id: 'b62', title: '짧게 적는다', tag: 'Base62', text: '7글자', tone: 'accent' },
        ],
      ],
    },
    {
      title: '장부',
      rows: [
        [
          {
            id: 'db',
            title: '번호 → 긴 주소',
            tag: 'DB',
            text: '유일 제약. 커지면 키로 샤딩',
            tone: 'link',
          },
        ],
      ],
    },
    {
      title: '열기: 초당 1만',
      rows: [
        [{ id: 'get', title: '짧은 번호를 말한다', tag: 'GET', text: '로드밸런서 뒤 여러 대' }],
        [
          {
            id: 'c',
            title: '기억하고 있나?',
            tag: '캐시',
            text: '인기 링크는 대부분 여기',
            ask: true,
          },
        ],
        [
          {
            id: 'go',
            title: '저기로 가세요',
            tag: '리다이렉트',
            text: '301 또는 302',
            tone: 'accent',
          },
          { id: 'cnt', title: '클릭 세기', tag: '메시지 큐', text: '나중에 따로' },
        ],
      ],
    },
  ],
  edges: [
    { from: 'post', to: 'lim' },
    { from: 'lim', to: 'id', label: '괜찮으면' },
    { from: 'id', to: 'b62' },
    { from: 'b62', to: 'db' },
    { from: 'get', to: 'c' },
    { from: 'c', to: 'go', label: '있다' },
    { from: 'c', to: 'db', label: '없다', back: true, side: 'left' },
    { from: 'db', to: 'go', label: '찾아서 캐시에도 둔다' },
    { from: 'go', to: 'cnt' },
  ],
};

const APART: IStage[] = [
  {
    title: '어떻게 가라고 할까',
    rows: [
      {
        parts: [
          { title: '브라우저가 기억', tag: '301', text: '부하는 줄고 통계는 놓친다' },
          { title: '매번 묻는다', tag: '302', text: '정확히 센다' },
        ],
      },
    ],
  },
  {
    title: '설계를 가른 숫자',
    rows: [
      {
        parts: [
          { title: '물어보는 사람이 100배', tag: '읽기 위주', text: '그래서 캐시가 핵심' },
          { title: '다음 번호를 못 맞히게', tag: '섞기', text: '가리기일 뿐 잠금은 아니다' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
