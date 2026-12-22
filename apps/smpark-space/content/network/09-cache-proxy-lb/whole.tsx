import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '미리 만들어 둔 것이 있나',
      rows: [
        [{ id: 'bc', title: '저장해 둔 것이 있나?', tag: '브라우저 캐시', ask: true }],
        [
          { id: 'fresh', title: '기한 안이면 그대로', tag: 'max-age', text: '묻지도 않는다' },
          {
            id: 'ask',
            title: '기한이 지났으면 묻는다',
            tag: 'If-None-Match',
            text: 'ETag를 함께',
            tone: 'link',
          },
        ],
      ],
    },
    {
      title: '동네 분점',
      rows: [
        [
          {
            id: 'cdn',
            title: '분점에 복사본이 있나?',
            tag: 'CDN',
            text: '요리는 하지 않는다',
            ask: true,
          },
        ],
      ],
    },
    {
      title: '본점',
      rows: [
        [
          {
            id: 'rp',
            title: '안내 데스크가 받는다',
            tag: '리버스 프록시',
            text: 'TLS 종료, 정적 파일',
            tone: 'accent',
          },
        ],
        [
          {
            id: 'lb',
            title: '한가하고 멀쩡한 주방으로',
            tag: '로드밸런서',
            text: '헬스 체크로 쓰러진 곳은 뺀다',
            tone: 'link',
          },
        ],
        [
          { id: 's1', title: '주방 1', tag: '서버' },
          { id: 's2', title: '주방 2', tag: '서버' },
          { id: 's3', title: '주방 3', tag: '서버' },
        ],
        [{ id: 'chk', title: '그 사이 바뀌었나?', tag: 'ETag 비교', ask: true }],
      ],
    },
    {
      title: '손님에게',
      rows: [
        [
          { id: 'keep', title: '그대로예요', tag: '304', text: '본문 없이. 있던 것을 쓴다' },
          { id: 'new', title: '새 음식', tag: '200', text: '받아서 저장해 둔다', tone: 'accent' },
        ],
      ],
    },
  ],
  edges: [
    { from: 'bc', to: 'fresh', label: '있다' },
    { from: 'bc', to: 'ask', label: '기한 지남' },
    { from: 'bc', to: 'cdn', label: '없다', side: 'left' },
    { from: 'ask', to: 'cdn' },
    { from: 'cdn', to: 'rp', label: '없으면 본점으로' },
    { from: 'cdn', to: 'new', label: '있으면 바로' },
    { from: 'rp', to: 'lb' },
    { from: 'lb', to: 's1' },
    { from: 'lb', to: 's2' },
    { from: 'lb', to: 's3' },
    { from: 's1', to: 'chk' },
    { from: 's2', to: 'chk' },
    { from: 's3', to: 'chk' },
    { from: 'chk', to: 'keep', label: '그대로다' },
    { from: 'chk', to: 'new', label: '바뀌었거나 처음' },
  ],
};

const APART: IStage[] = [
  {
    title: '주방을 고르는 법',
    rows: [
      {
        parts: [
          { title: '차례대로', tag: '라운드 로빈' },
          { title: '일이 적은 곳', tag: '최소 연결' },
          { title: '늘 같은 곳', tag: 'IP 해시' },
        ],
      },
      {
        parts: [
          { title: '봉투 겉면만 보고', tag: 'L4', text: 'IP와 포트' },
          { title: '열어서 내용까지', tag: 'L7', text: '경로, 헤더, 쿠키' },
        ],
      },
    ],
  },
  {
    title: '헷갈리는 이름',
    rows: [
      {
        parts: [
          { title: '쓰기 전에 확인', tag: 'no-cache' },
          { title: '저장 금지', tag: 'no-store', tone: 'accent' },
          { title: '내 브라우저만', tag: 'private' },
        ],
      },
    ],
  },
  {
    title: '누구 편 대리인인가',
    rows: [
      {
        parts: [
          { title: '손님 쪽 심부름꾼', tag: '프록시', text: '서버는 손님을 모른다' },
          { title: '식당 쪽 안내 데스크', tag: '리버스 프록시', text: '손님은 주방을 모른다' },
        ],
      },
    ],
  },
  {
    title: '복사본과 주방 수',
    rows: [
      {
        parts: [
          { title: '옛 복사본 치우기', tag: '버전 붙인 파일 이름', text: '또는 퍼지' },
          { title: '주방을 늘린다', tag: '스케일 아웃' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
