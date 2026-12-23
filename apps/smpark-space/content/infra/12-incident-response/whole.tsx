import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '처음 5분',
      rows: [
        [{ id: 'al', title: '알림이 울린다', tag: '온콜' }],
        [{ id: 'im', title: '누가 얼마나 못 쓰나', tag: '영향 범위' }],
        [{ id: 'ch', ask: true, title: '방금 바꾼 것과 겹치나?' }],
      ],
    },
    {
      title: '불길부터 잡는다',
      rows: [
        [
          { id: 'rb', title: '되돌린다', tag: '롤백', text: '가장 빠르다', tone: 'link' },
          { id: 'wh', ask: true, title: '어디가 막혔나?' },
        ],
        [
          { id: 'off', title: '그 기능을 끈다', tag: '기능 플래그' },
          {
            id: 'sh',
            title: '덜 급한 것을 거절한다',
            tag: '부하 덜어 내기',
            text: '결제는 살린다',
          },
        ],
        [{ id: 'ok', ask: true, title: '멈췄나?', tag: '완화 확인' }],
      ],
    },
    {
      title: '꺼진 뒤에',
      rows: [
        [{ id: 'rc', title: '차분히 고친다', tag: '원인 해결' }],
        [
          {
            id: 'pm',
            title: '구조를 고친다',
            tag: '포스트모템',
            text: '담당자와 날짜',
            tone: 'accent',
          },
        ],
      ],
    },
  ],
  edges: [
    { from: 'al', to: 'im' },
    { from: 'im', to: 'ch' },
    { from: 'ch', to: 'rb', label: '그렇다' },
    { from: 'ch', to: 'wh', label: '아니다' },
    { from: 'wh', to: 'off', label: '한 기능' },
    { from: 'wh', to: 'sh', label: '전체' },
    { from: 'rb', to: 'ok', side: 'left' },
    { from: 'off', to: 'ok' },
    { from: 'sh', to: 'ok' },
    { from: 'ok', to: 'rc', label: '그렇다' },
    { from: 'rc', to: 'pm' },
    { from: 'ok', to: 'wh', label: '아니다', back: true, side: 'right' },
  ],
};

const APART: IStage[] = [
  {
    title: '누가 무엇을',
    rows: [
      {
        parts: [
          { title: '정하고 나눈다', tag: '지휘 담당', text: '고치지 않는다', tone: 'link' },
          { title: '한 번에 하나씩', tag: '대응 담당' },
          { title: '정한 간격으로', tag: '소통 담당' },
        ],
      },
    ],
  },
  {
    title: '미리 정한 숫자',
    rows: [
      {
        parts: [
          { title: '얼마 안에 다시 켤까', tag: 'RTO', text: '멈춘 시간' },
          { title: '얼마 치를 잃어도 되나', tag: 'RPO', text: '백업 간격', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '평소에 해 둘 것',
    rows: [
      {
        parts: [
          { title: '새벽의 나를 위한 순서표', tag: '런북' },
          { title: '백업에서 되살려 본다', tag: '복구 연습' },
        ],
      },
    ],
  },
  {
    title: '돌아보는 숫자',
    rows: [{ parts: [{ title: '회복까지 평균', tag: 'MTTR', text: '빈틈을 줄인다' }] }],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
