import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '게시판을 붙인다',
      rows: [
        [
          {
            id: 'srv',
            title: '건물 주인이 규칙을 적는다',
            tag: '서버의 응답 헤더',
            text: '한곳에서 한 번만',
            tone: 'link',
          },
        ],
        [
          {
            id: 'br',
            title: '경비원이 읽고 지킨다',
            tag: '브라우저',
            text: '브라우저 없는 공격에는 힘이 없다',
          },
        ],
      ],
    },
    {
      title: '정문으로만',
      rows: [
        [{ id: 'h', title: 'http로 들어오려 하나?', tag: 'HSTS', ask: true }],
        [
          {
            id: 'hs',
            title: '처음부터 정문으로',
            tag: 'HTTPS',
            text: '도청을 막는다',
            tone: 'accent',
          },
        ],
      ],
    },
    {
      title: '스크립트가 일하려 한다',
      rows: [
        [
          {
            id: 'n',
            title: '명찰 번호가 맞나?',
            tag: 'CSP의 nonce',
            text: '요청마다 새 번호',
            ask: true,
          },
        ],
        [
          { id: 'run', title: '실행한다', tag: '우리 스크립트', tone: 'link' },
          { id: 'blk', title: '막고 알린다', tag: 'XSS 차단', text: 'report-to', tone: 'accent' },
        ],
      ],
    },
  ],
  edges: [
    { from: 'srv', to: 'br' },
    { from: 'br', to: 'h' },
    { from: 'h', to: 'hs', label: '그렇다' },
    { from: 'hs', to: 'n' },
    { from: 'h', to: 'n', label: '이미 https' },
    { from: 'n', to: 'run', label: '맞다' },
    { from: 'n', to: 'blk', label: '없거나 다르다' },
  ],
};

const APART: IStage[] = [
  {
    title: '우리 문을 남의 벽에 붙이면',
    rows: [
      {
        chain: true,
        parts: [
          { title: '투명하게 겹친다', tag: '클릭재킹' },
          {
            title: '다른 벽에 못 붙인다',
            tag: 'frame-ancestors',
            text: '옛 방식은 X-Frame-Options',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '친절을 줄이기',
    rows: [
      {
        parts: [
          { title: '종류를 짐작하지 마라', tag: 'nosniff' },
          { title: '온 곳을 다 알리지 마라', tag: 'Referrer-Policy' },
        ],
      },
      {
        parts: [
          { title: '카메라, 위치를 쓰지 마라', tag: 'Permissions-Policy' },
          { title: '파일이 바뀌면 쓰지 마라', tag: 'SRI', text: 'CDN의 스크립트' },
        ],
      },
    ],
  },
  {
    title: 'CSP를 안전하게 켜기',
    rows: [
      {
        chain: true,
        parts: [
          { title: '막지 않고 보고만', tag: 'Report-Only' },
          { title: '걸린 것을 고친다', tag: '인라인 핸들러' },
          { title: '실제로 막는다', tag: 'CSP', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '페이지에 맞게',
    rows: [
      {
        parts: [
          { title: '요청마다 만드는 페이지', tag: 'nonce' },
          { title: '캐시하는 정적 페이지', tag: '해시(sha256)' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
