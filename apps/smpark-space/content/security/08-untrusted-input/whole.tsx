import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '손님이 무엇을 줬나',
      rows: [
        [{ id: 'w', ask: true, title: '무엇에 쓸 값인가?' }],
        [
          { id: 'f', title: '저장할 물건', tag: '파일 올리기' },
          { id: 'p', title: '찾을 자리', tag: '경로 조작' },
          { id: 'r', title: '안내할 곳', tag: '오픈 리다이렉트' },
        ],
      ],
    },
    {
      title: '확인한다',
      rows: [
        [
          { id: 'f1', title: '크기를 막고 속을 본다', tag: '매직 넘버', tone: 'link' },
          { id: 'p1', title: '합친 뒤의 자리를 본다', tag: 'path.resolve', tone: 'link' },
          { id: 'r1', title: '읽어서 출처를 견준다', tag: 'URL.origin', tone: 'link' },
        ],
        [{ id: 'ok', ask: true, title: '되는 것에 들어 있나?', tag: '허용 목록' }],
        [
          { id: 'go', title: '쓴다', tag: '새 이름, 새 자리' },
          { id: 'no', title: '거절한다', tag: '400', text: '기록을 남긴다', tone: 'accent' },
        ],
      ],
    },
  ],
  edges: [
    { from: 'w', to: 'f' },
    { from: 'w', to: 'p' },
    { from: 'w', to: 'r' },
    { from: 'f', to: 'f1' },
    { from: 'p', to: 'p1' },
    { from: 'r', to: 'r1' },
    { from: 'f1', to: 'ok' },
    { from: 'p1', to: 'ok' },
    { from: 'r1', to: 'ok' },
    { from: 'ok', to: 'go', label: '그렇다' },
    { from: 'ok', to: 'no', label: '아니다' },
  ],
};

const APART: IStage[] = [
  {
    title: '올린 파일을 내줄 때',
    rows: [
      {
        parts: [
          { title: '종류를 넘겨짚지 않게', tag: 'nosniff' },
          { title: '열지 말고 받게', tag: 'attachment' },
          { title: '쿠키가 안 가는 곳', tag: '다른 도메인', tone: 'link' },
        ],
      },
    ],
  },
  {
    title: '믿으면 안 되는 말',
    rows: [
      {
        parts: [
          { title: '손님이 적은 것', tag: '확장자 · Content-Type', tone: 'accent' },
          {
            title: '그림이지만 속은 글자',
            tag: 'SVG',
            text: '바로 열면 스크립트가 돈다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '끝없는 신청서',
    rows: [
      {
        parts: [
          { title: '되풀이 속 되풀이', tag: '느린 정규식', text: '30글자에 13초', tone: 'accent' },
          { title: '볼 양을 정한다', tag: '길이 제한', tone: 'link' },
        ],
      },
    ],
  },
  {
    title: '같은 식구',
    rows: [{ parts: [{ title: '서버가 대신 가지러 간다', tag: 'SSRF', text: '1장' }] }],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
